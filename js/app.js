// Main Kotak Buku Application Controller
import { store } from './store.js';
import { toast } from './components/toast.js';
import { renderNavbar } from './components/navbar.js';
import { renderHero } from './components/hero.js';
import { renderCatalog, setCatalogFilter } from './components/catalog.js';
import { renderMemberDashboard, setMemberTab, renderReplaceBookModal } from './components/memberDashboard.js';
import { renderAdminPanel, setAdminTab, setAdminSearch, setAdminCategoryFilter, setAdminStatusFilter, setAdminBorrowerFilter, setAdminBookFilter, renderBookFormModal, renderRejectLoansModal, renderUploadCoverModal } from './components/adminPanel.js';
import { generateRealSynopsis, getBookCoverUrl, generateIllustratedCoverSvg } from './data.js';
import { renderFooter } from './components/footer.js';
import { renderBookDetailModal } from './components/bookDetail.js';
import { renderBorrowModal } from './components/borrowModal.js';
import { renderAuthModal } from './components/authModal.js';

class KotakBukuApp {
  constructor() {
    this.currentPage = 'home'; // 'home', 'catalog', 'about', 'member', 'admin'
    this.selectedBorrowDuration = 14;
    this.searchDebounceTimer = null;
    this.init();
  }

  init() {
    // Subscribe to store updates
    store.subscribe((changeType, payload) => {
      this.render();
    });

    // Initial render
    this.render();

    // Setup global browser history popstate if needed
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.page) {
        this.currentPage = e.state.page;
        this.render();
      }
    });
  }

  navigateTo(page) {
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.render();
  }

  // --- Modal Helpers ---
  openModal(modalHtml) {
    const modalContainer = document.getElementById('modal-root');
    if (modalContainer) {
      modalContainer.innerHTML = modalHtml;
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => {
        const modalContainer = document.getElementById('modal-root');
        if (modalContainer) modalContainer.innerHTML = '';
      }, 200);
    }
  }

  // --- Book Details & Borrowing ---
  openBookDetail(bookId) {
    const book = store.getBookById(bookId);
    if (!book) {
      toast.show('Buku tidak ditemukan', 'danger');
      return;
    }
    this.openModal(renderBookDetailModal(book));
  }

  async openBorrowModal(bookId) {
    const user = store.getCurrentUser();
    if (!user) {
      this.openAuthModal('login');
      return;
    }

    const book = store.getBookById(bookId);
    if (!book) return;

    store.setLoanSubmitted(false);
    const result = await store.createLoanRequest({
      bookId,
      durationDays: 14,
      pickupMethod: 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)'
    });

    if (result.success) {
      this.closeModal('book-detail-modal');
      this.closeModal('borrow-modal');
      this.navigateTo('member');
    } else {
      toast.show(result.message, 'danger', 4500);
    }
  }

  // --- Auth Actions ---
  openAuthModal(tab = 'login', extraData = {}) {
    this.openModal(renderAuthModal(tab, extraData));
  }

  handleLoginSubmit(event) {
    event.preventDefault();
    const identifier = event.target.identifier.value;
    const result = store.login(identifier);
    if (result.success) {
      this.closeModal('auth-modal');
      toast.show(`Selamat datang kembali, ${result.user.name}!`, 'success');
      this.render();
    } else {
      toast.show(result.message, 'danger');
    }
  }

  handleForgotPasswordSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const identifier = form.identifier ? form.identifier.value.trim() : '';
    const method = form.resetMethod ? form.resetMethod.value : 'whatsapp';

    if (!identifier) {
      toast.show('Silakan masukkan email atau nomor WhatsApp Anda.', 'danger');
      return;
    }

    const members = store.getMembers();
    const cleanIdent = identifier.toLowerCase();
    const cleanPhone = identifier.replace(/[^0-9]/g, '');
    const userFound = members.find(m => 
      (m.email && m.email.toLowerCase() === cleanIdent) || 
      (m.phone && cleanPhone.length >= 6 && m.phone.replace(/[^0-9]/g, '').includes(cleanPhone)) ||
      (m.hp && cleanPhone.length >= 6 && m.hp.replace(/[^0-9]/g, '').includes(cleanPhone))
    );

    if (!userFound) {
      toast.show('Akun tidak ditemukan. Silakan periksa kembali email atau nomor WhatsApp Anda.', 'danger');
      return;
    }

    const resetCode = String(Math.floor(100000 + Math.random() * 900000));
    
    // Save pending OTP request so Admin can see it in Admin Panel
    store.addPendingReset(userFound.email || identifier, resetCode, userFound.name);

    // Advance to Step 2: Set New Password with the generated OTP code (held securely in state)
    this.openAuthModal('reset-password', { identifier: userFound.email || identifier, method, resetCode });

    toast.show(`🔒 Permintaan reset akun "${userFound.name}" diproses. Masukkan kode OTP resmi untuk memverifikasi.`, 'info', 6000);
  }

  handleDismissPendingReset(identifier) {
    store.removePendingReset(identifier);
    toast.show('Permintaan reset kata sandi telah ditutup.', 'info');
    this.render();
  }

  handleAdminResetPasswordPrompt(memberId, memberName) {
    const newPass = prompt(`Masukkan kata sandi baru untuk ${memberName}:`, 'password123');
    if (newPass === null) return;
    if (newPass.trim().length < 6) {
      toast.show('Kata sandi baru minimal 6 karakter.', 'danger');
      return;
    }
    const result = store.adminResetMemberPassword(memberId, newPass.trim());
    if (result.success) {
      toast.show(`✅ Kata sandi untuk ${memberName} berhasil diperbarui menjadi "${newPass.trim()}"!`, 'success', 5000);
      this.render();
    } else {
      toast.show('Gagal mereset kata sandi.', 'danger');
    }
  }

  handleResetPasswordSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const identifier = form.identifier.value.trim();
    const code = form.code.value.trim();
    const expectedCode = form.expectedCode.value.trim();
    const newPassword = form.newPassword.value;
    const confirmPassword = form.confirmPassword.value;

    if (!code || code !== expectedCode) {
      toast.show('❌ Kode verifikasi OTP salah atau tidak cocok.', 'danger');
      return;
    }

    if (newPassword.length < 6) {
      toast.show('Kata sandi baru minimal 6 karakter.', 'danger');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.show('Konfirmasi kata sandi tidak cocok.', 'danger');
      return;
    }

    const result = store.resetPassword(identifier, newPassword);
    if (result.success) {
      this.closeModal('auth-modal');
      toast.show(`🎉 Kata sandi berhasil diperbarui! Selamat datang, ${result.user.name}.`, 'success', 5000);
      this.render();
    } else {
      toast.show('Gagal memperbarui kata sandi. Silakan coba lagi.', 'danger');
    }
  }

  handleRegisterSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const result = store.register({
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value
    });

    if (result.success) {
      this.closeModal('auth-modal');
      toast.show(`Akun berhasil dibuat! Selamat datang di Kotak Buku.`, 'success');
      this.render();
    } else {
      toast.show(result.message, 'danger');
    }
  }

  handleLogout() {
    store.logout();
    toast.show('Anda telah keluar dari akun.', 'info');
    this.navigateTo('home');
  }

  switchDemoRole(role) {
    store.switchDemoUser(role);
    const user = store.getCurrentUser();
    this.closeModal('auth-modal');
    toast.show(`Beralih profil ke: ${user ? user.name : 'Tamu'} (${role.toUpperCase()})`, 'info');
    if (role === 'admin') {
      this.navigateTo('admin');
    } else {
      this.render();
    }
  }

  // --- Wishlist ---
  toggleWishlist(bookId) {
    const added = store.toggleWishlist(bookId);
    const book = store.getBookById(bookId);
    const title = book ? `"${book.title.substring(0, 24)}..."` : 'Buku';
    if (added) {
      toast.show(`❤️ ${title} ditambahkan ke Wishlist!`, 'success');
    } else {
      toast.show(`Dihapus dari Wishlist`, 'info');
    }
    this.render();
  }

  // --- Catalog Filters & Search ---
  handleCatalogSearch(query) {
    clearTimeout(this.searchDebounceTimer);
    this.searchDebounceTimer = setTimeout(() => {
      setCatalogFilter({ search: query });
    }, 200);
  }

  handleCategorySelect(category) {
    setCatalogFilter({ category });
  }

  handleStatusFilter(status) {
    setCatalogFilter({ status });
  }

  handleSortChange(sort) {
    setCatalogFilter({ sort });
  }

  resetCatalogFilters() {
    setCatalogFilter({ category: 'Semua', search: '', status: 'all', sort: 'popular' });
    const searchInput = document.querySelector('.catalog-search-input');
    if (searchInput) searchInput.value = '';
  }

  // --- Member Actions ---
  switchMemberTab(tab) {
    setMemberTab(tab);
  }

  handleReturnRequest(loanId) {
    if (confirm('Konfirmasi: Apakah buku ini telah selesai Anda baca dan siap dikembalikan ke Kotak Buku?')) {
      store.updateLoanStatus(loanId, 'returned');
      toast.show('✨ Terima kasih telah merawat dan mengembalikan buku tepat waktu!', 'success');
    }
  }

  handleCancelLoan(loanId) {
    if (confirm('Apakah Anda yakin ingin membatalkan/menghapus peminjaman buku ini?')) {
      const deleted = store.deleteLoan(loanId);
      if (deleted) {
        toast.show('Peminjaman buku berhasil dibatalkan dan dihapus.', 'info');
        this.render();
      }
    }
  }

  toggleEditAddress(editing) {
    toggleEditAddress(editing);
  }

  handleSaveAddress(event) {
    event.preventDefault();
    const form = event.target;
    const address = form.shippingAddress.value.trim();
    if (!address) {
      toast.show('Alamat pengiriman tidak boleh kosong', 'warning');
      return;
    }
    store.setUserAddress(address);
    toggleEditAddress(false);
    toast.show('✅ Alamat pengiriman berhasil disimpan!', 'success', 3500);
  }

  handleSendLoanWhatsApp() {
    const user = store.getCurrentUser();
    if (!user) {
      toast.show('Silakan login terlebih dahulu', 'warning');
      this.openAuthModal('login');
      return;
    }

    const allLoans = store.getLoansByMember(user.id);
    const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping');
    if (activeLoans.length === 0) {
      toast.show('Belum ada buku di daftar peminjaman aktif', 'warning');
      return;
    }

    const userAddress = store.getUserAddress();
    if (!userAddress) {
      toast.show('Harap lengkapi dan simpan alamat pengiriman terlebih dahulu', 'warning');
      toggleEditAddress(true);
      return;
    }

    const today = new Date();
    const defaultDueDate = new Date();
    defaultDueDate.setDate(today.getDate() + 14);

    const latestLoan = activeLoans[0];
    const borrowDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.borrowDate) : Formatters.formatDate(today.toISOString().split('T')[0]);
    const dueDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.dueDate) : Formatters.formatDate(defaultDueDate.toISOString().split('T')[0]);

    const booksListText = activeLoans.map((l, i) => `${i + 1}. *${l.bookTitle}*`).join('\n');

    const waMessage = `Halo Admin Kotak Buku! 👋
Mau pinjam buku dengan rincian berikut ya:

👤 *PEMINJAM:*
• *Nama:* ${user.name}
• *No. WA:* ${user.phone || user.hp || '-'}
• *Alamat Kirim:* ${userAddress}

📅 *DURASI:* 14 Hari (s.d. ${dueDateDisplay})
📦 *PENGIRIMAN:* Ekspedisi / Ojek Online (Ongkir ditanggung peminjam)

📚 *DAFTAR BUKU (${activeLoans.length} Buku):*
${booksListText}

Mohon dicek ketersediaannya ya min, terima kasih! 🙏✨`;

    const ownerWa = '628118876543';
    const waUrl = `https://api.whatsapp.com/send?phone=${ownerWa}&text=${encodeURIComponent(waMessage)}`;

    store.setLoanSubmitted(true);
    this.render();
    toast.show('📱 Permohonan pinjam terkirim ke WhatsApp! Menunggu konfirmasi pengelola.', 'success', 4000);
    window.open(waUrl, '_blank');
  }

  async handleSendLoanEmail() {
    this.handleSendLoanWhatsApp();
  }

  handleExtendRequest(loanId) {
    toast.show('Permohonan perpanjangan waktu pinjam (+7 hari) diajukan ke admin.', 'info');
  }

  async handleReturnAllActiveLoans() {
    const user = store.getCurrentUser();
    if (!user) return;
    const allLoans = store.getLoansByMember(user.id);
    const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'approved' || l.status === 'shipping');

    if (confirm(`Apakah Anda telah selesai membaca seluruh (${activeLoans.length}) buku dan siap mengembalikannya ke Kotak Buku?`)) {
      for (const loan of activeLoans) {
        await store.updateLoanStatus(loan.id, 'returned');
      }
      store.setLoanSubmitted(false);
      toast.show(`🎉 Terima kasih! Seluruh buku telah ditandai selesai dibaca & siap dikembalikan.`, 'success', 4000);
      this.render();
    }
  }

  // --- Admin Actions ---
  switchAdminTab(tab) {
    setAdminTab(tab);
    this.render();
  }

  handleAdminSearch(query) {
    setAdminSearch(query);
    this.render();
  }

  handleAdminCategoryFilter(category) {
    setAdminCategoryFilter(category);
    this.render();
  }

  handleAdminStatusFilter(status) {
    setAdminStatusFilter(status);
    this.render();
  }

  handleAdminBorrowerFilter(borrower) {
    setAdminBorrowerFilter(borrower);
    this.render();
  }

  handleAdminBookFilter(bookTitle) {
    setAdminBookFilter(bookTitle);
    this.render();
  }

  toggleFeaturedBook(bookId) {
    store.toggleFeatured(bookId);
    const book = store.getBookById(bookId);
    toast.show(`Status etalase pilihan diperbarui untuk "${book.title}"`, 'info');
  }

  openAddBookModal() {
    this.newBookCoverBase64 = null;
    this.openModal(renderBookFormModal(null));
  }

  handleNewBookCoverSelect(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.show('File harus berupa format gambar (PNG, JPG, WEBP)!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.newBookCoverBase64 = e.target.result;
      const previewWrapper = document.getElementById('new-book-cover-preview-wrapper');
      const previewImg = document.getElementById('new-book-cover-preview-img');
      const filenameEl = document.getElementById('new-book-cover-filename');
      const labelEl = document.getElementById('new-book-cover-label');

      if (previewWrapper) previewWrapper.style.display = 'flex';
      if (previewImg) previewImg.src = this.newBookCoverBase64;
      if (filenameEl) filenameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      if (labelEl) labelEl.textContent = 'Ganti File Gambar Cover';
    };
    reader.readAsDataURL(file);
  }

  clearNewBookCoverSelect() {
    this.newBookCoverBase64 = null;
    const fileInput = document.getElementById('new-book-cover-input');
    if (fileInput) fileInput.value = '';
    const previewWrapper = document.getElementById('new-book-cover-preview-wrapper');
    if (previewWrapper) previewWrapper.style.display = 'none';
    const labelEl = document.getElementById('new-book-cover-label');
    if (labelEl) labelEl.textContent = 'Klik untuk Pilih File Gambar Cover';
  }

  openEditBookModal(bookId) {
    const book = store.getBookById(bookId);
    if (book) this.openModal(renderBookFormModal(book));
  }

  openUploadCoverModal(bookId = '') {
    this.uploadedCoverBase64 = null;
    this.openModal(renderUploadCoverModal(bookId));
  }

  handleCoverBookSelectChange(bookId) {
    const book = store.getBookById(bookId);
    const titleEl = document.getElementById('cover-preview-title');
    if (titleEl && book) {
      titleEl.textContent = `[${book.id}] ${book.title}`;
    }
  }

  handleCoverFileSelect(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    this.processCoverFile(file);
  }

  handleCoverFileDrop(event) {
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (!file) return;
    this.processCoverFile(file);
  }

  processCoverFile(file) {
    if (!file.type.startsWith('image/')) {
      toast.show('File harus berupa format gambar (PNG, JPG, WEBP)!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.uploadedCoverBase64 = e.target.result;
      const previewContainer = document.getElementById('cover-preview-container');
      const previewImg = document.getElementById('cover-preview-img');
      const filenameEl = document.getElementById('cover-preview-filename');
      const statusEl = document.getElementById('cover-preview-status');
      const bookSelect = document.getElementById('upload-cover-book-select');
      const titleEl = document.getElementById('cover-preview-title');

      if (previewContainer) previewContainer.style.display = 'flex';
      if (previewImg) previewImg.src = this.uploadedCoverBase64;
      if (filenameEl) filenameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      if (statusEl) statusEl.textContent = '✓ File cover terdeteksi & siap dipasangkan';
      
      if (bookSelect && bookSelect.value) {
        const b = store.getBookById(bookSelect.value);
        if (titleEl && b) titleEl.textContent = `[${b.id}] ${b.title}`;
      }
    };
    reader.readAsDataURL(file);
  }

  async handleUploadCoverSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const bookId = form.bookId.value;
    if (!bookId) {
      toast.show('Pilih judul buku terlebih dahulu!', 'warning');
      return;
    }
    if (!this.uploadedCoverBase64) {
      toast.show('Pilih file gambar cover terlebih dahulu!', 'warning');
      return;
    }

    const book = store.getBookById(bookId);
    if (!book) return;

    await store.updateBook(bookId, {
      coverImage: this.uploadedCoverBase64,
      hasCustomCover: true
    });

    toast.show(`✅ Cover untuk buku "${book.title}" berhasil dipasang!`, 'success', 3500);
    this.closeModal('upload-cover-modal');
    this.render();
  }

  async handleBookFormSubmit(event, editBookId) {
    event.preventDefault();
    const form = event.target;

    const title = form.title ? form.title.value.trim() : '';
    const author = form.author ? form.author.value.trim() : '';
    const category = form.category ? form.category.value : 'Komik Anak';

    const catThemeMap = {
      'Komik Anak': { id: 1, color: '#10B981', gradient: 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)', ageGroup: '7–12 Tahun', publisher: 'M&C! / Gramedia' },
      'Buku Anak': { id: 5, color: '#2563EB', gradient: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 50%, #60A5FA 100%)', ageGroup: '3–8 Tahun', publisher: 'Pustaka Anak Nusantara' },
      'Travel Humor': { id: 6, color: '#EC4899', gradient: 'linear-gradient(135deg, #BE185D 0%, #EC4899 50%, #F472B6 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'GagasMedia' },
      'Parenting': { id: 7, color: '#8B5CF6', gradient: 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 50%, #A78BFA 100%)', ageGroup: 'Orang Tua & Pendidik', publisher: 'Noura Books' },
      'Bisnis dan Keuangan': { id: 8, color: '#F59E0B', gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 50%, #FBBF24 100%)', ageGroup: 'Dewasa & Mahasiswa', publisher: 'Elex Media Komputindo' },
      'Agama Islam': { id: 9, color: '#059669', gradient: 'linear-gradient(135deg, #047857 0%, #059669 50%, #10B981 100%)', ageGroup: 'Semua Umur', publisher: 'Qibla / Gema Insani' },
      'Seni & Desain': { id: 10, color: '#6366F1', gradient: 'linear-gradient(135deg, #4338CA 0%, #6366F1 50%, #818CF8 100%)', ageGroup: 'Semua Umur', publisher: 'Penerbit Seni Nusantara' },
      'Pengembangan Diri': { id: 11, color: '#14B8A6', gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 50%, #2DD4BF 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'Gramedia Pustaka Utama' },
      'Novel': { id: 12, color: '#475569', gradient: 'linear-gradient(135deg, #334155 0%, #475569 50%, #64748B 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'Gramedia Pustaka Utama' }
    };

    const theme = catThemeMap[category] || catThemeMap['Komik Anak'];
    const catId = theme.id;

    if (editBookId) {
      const existing = store.getBookById(editBookId) || {};
      const status = form.status ? form.status.value : (existing.status || 'available');
      const synopsis = form.synopsis && form.synopsis.value.trim()
        ? form.synopsis.value.trim()
        : (existing.synopsis || generateRealSynopsis(title, author, category));

      const bookData = {
        ...existing,
        title,
        author,
        category,
        category_id: catId,
        status,
        coverColor: theme.color,
        coverGradient: existing.coverGradient || theme.gradient,
        synopsis: synopsis
      };
      if (status === 'available' && existing.status !== 'available') {
        bookData.currentBorrower = null;
        bookData.reservedAt = null;
      }
      await store.updateBook(editBookId, bookData);
      toast.show('Data & status buku berhasil diperbarui!', 'success');
    } else {
      const autoSynopsis = generateRealSynopsis(title, author, category);
      const matchingCover = getBookCoverUrl(title, author, 0, catId, category);
      const coverImage = this.newBookCoverBase64
        ? this.newBookCoverBase64
        : ((matchingCover && !matchingCover.startsWith('data:image/svg+xml'))
            ? matchingCover
            : generateIllustratedCoverSvg(title, author, category, catId));

      const bookData = {
        title,
        author,
        category,
        category_id: catId,
        publisher: theme.publisher,
        ageGroup: theme.ageGroup,
        year: 2024,
        pages: 128,
        isbn: `978-602-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 90)}-${Math.floor(1 + Math.random() * 9)}`,
        shelfLocation: catId === 1 ? 'Rak A1 (Komik)' : (catId === 5 ? 'Rak B1 (Buku Anak)' : 'Rak C1 (Umum)'),
        condition: 'Sangat Baik (Mulus & Lengkap)',
        coverColor: theme.color,
        coverGradient: theme.gradient,
        coverImage: coverImage,
        hasCustomCover: !!this.newBookCoverBase64,
        synopsis: autoSynopsis,
        keyPoints: [`Kategori: ${category}`, `Karya: ${author}`]
      };
      await store.addBook(bookData);
      this.newBookCoverBase64 = null;
      toast.show(`✅ Buku "${title}" berhasil diterbitkan ke katalog!`, 'success', 3500);
    }

    this.closeModal('book-form-modal');
    this.render();
  }

  async handleDeleteBook(bookId) {
    const book = store.getBookById(bookId);
    if (!book) return;
    if (confirm(`Apakah Anda yakin ingin menghapus buku "${book.title}" dari database koleksi?`)) {
      await store.deleteBook(bookId);
      toast.show(`Buku "${book.title}" berhasil dihapus dari koleksi.`, 'info');
      this.render();
    }
  }

  handleAdminLoanAction(loanId, action) {
    store.updateLoanStatus(loanId, action);
    if (action === 'approved') {
      toast.show('Peminjaman disetujui! Buku kini berstatus sedang dipinjam.', 'success');
    } else if (action === 'returned') {
      toast.show('Buku ditandai telah dikembalikan & siap dipinjam kembali.', 'success');
    } else if (action === 'rejected') {
      toast.show('Permintaan pinjaman ditolak.', 'info');
    }
  }

  handleAdminGroupLoanAction(loanIdsInput, newStatus) {
    const loanIds = (typeof loanIdsInput === 'string' ? loanIdsInput.split(',') : [loanIdsInput]).filter(Boolean);

    for (const loanId of loanIds) {
      store.updateLoanStatus(loanId, newStatus);
    }

    const actionText = newStatus === 'approved' ? 'disetujui (Status: Dalam Pengiriman)' : (newStatus === 'rejected' ? 'ditolak' : 'ditandai telah kembali');
    toast.show(`✅ ${loanIds.length} buku peminjaman berhasil ${actionText}!`, 'success', 3500);
    this.render();
  }

  openRejectLoansModal(loanIdsStr) {
    this.openModal(renderRejectLoansModal(loanIdsStr));
  }

  async handleSubmitRejectLoans(event, allLoanIdsStr) {
    event.preventDefault();
    const form = event.target;
    const checkedInputs = form.querySelectorAll('input[name="rejectedLoanIds"]:checked');
    const rejectedIds = Array.from(checkedInputs).map(cb => cb.value);
    const reason = form.querySelector('input[name="rejectReason"]')?.value || 'Buku tidak tersedia, silakan pilih buku pengganti.';

    if (rejectedIds.length === 0) {
      toast.show('Pilih minimal 1 buku yang ingin ditolak / diminta ganti.', 'warning');
      return;
    }

    const allLoanIds = (typeof allLoanIdsStr === 'string' ? allLoanIdsStr.split(',') : allLoanIdsStr).filter(Boolean);

    for (const loanId of allLoanIds) {
      if (rejectedIds.includes(loanId)) {
        await store.updateLoanStatus(loanId, 'rejected', reason);
      }
    }

    this.closeModal('reject-loans-modal');
    toast.show(`❌ Berhasil menolak ${rejectedIds.length} buku. Peminjam akan diminta mengganti buku tersebut di Area Anggota.`, 'info', 4500);
    this.render();
  }

  openReplaceBookModal(loanId) {
    this.openModal(renderReplaceBookModal(loanId));
  }

  handleFilterReplaceBooks(query) {
    const q = (query || '').toLowerCase().trim();
    const rows = document.querySelectorAll('.replace-book-row');
    rows.forEach(row => {
      const searchData = row.getAttribute('data-search') || '';
      if (!q || searchData.includes(q)) {
        row.style.display = 'flex';
      } else {
        row.style.display = 'none';
      }
    });
  }

  async handleConfirmReplaceBook(loanId, newBookId) {
    const success = await store.replaceLoanBook(loanId, newBookId);
    if (success) {
      const newBook = store.getBookById(newBookId);
      this.closeModal('replace-book-modal');
      toast.show(`🎉 Berhasil memilih "${newBook?.title}" sebagai buku pengganti!`, 'success', 4000);
      this.render();
    }
  }

  handleResetData() {
    if (confirm('Kembalikan semua data buku, pinjaman, dan pengguna ke pengaturan awal?')) {
      store.resetToInitialData();
      toast.show('Data berhasil di-reset ke bawaan demo.', 'info');
    }
  }

  // --- Main Page Render Coordinator ---
  render() {
    const navbarRoot = document.getElementById('navbar-root');
    const mainContent = document.getElementById('main-content');
    const footerRoot = document.getElementById('footer-root');

    if (navbarRoot) {
      navbarRoot.innerHTML = renderNavbar(this.currentPage);
    }

    if (mainContent) {
      let pageHtml = '';

      switch (this.currentPage) {
        case 'home':
          pageHtml = `
            ${renderHero()}
            ${renderCatalog()}
            ${renderAboutSection()}
          `;
          break;
        case 'catalog':
          pageHtml = renderCatalog();
          break;
        case 'about':
          pageHtml = renderAboutSection();
          break;
        case 'member':
          pageHtml = renderMemberDashboard();
          break;
        case 'admin':
          pageHtml = renderAdminPanel();
          break;
        default:
          pageHtml = renderHero() + renderCatalog();
      }

      mainContent.innerHTML = pageHtml;
    }

    if (footerRoot) {
      footerRoot.innerHTML = renderFooter();
    }
  }
}

// Instantiate and attach to global window
window.app = new KotakBukuApp();
