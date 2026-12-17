// Reactive state store with LocalStorage persistence & Live MySQL API sync
import { INITIAL_BOOKS, INITIAL_MEMBERS, INITIAL_LOANS, INITIAL_CATEGORIES } from './data.js';

const STORAGE_KEYS = {
  BOOKS: 'kb_books_v2',
  MEMBERS: 'kb_members_v2',
  LOANS: 'kb_loans_v2',
  CURRENT_USER: 'kb_current_user_v2',
  WISHLIST: 'kb_wishlist_v2'
};

class Store {
  constructor() {
    this.listeners = new Set();
    this.apiAvailable = false;
    this.init();
  }

  async init() {
    // Reset/seed initial authentic data if not present
    const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
    const redundantIds = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...deletedIds];

    const storedBooks = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]');
    if (!storedBooks.length || !storedBooks[0]?.coverImage) {
      const initialClean = INITIAL_BOOKS.filter(b => !redundantIds.includes(b.id) && !redundantIds.includes(String(b.raw_id)) && !redundantIds.includes(`kb-${b.raw_id}`));
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(initialClean));
    } else {
      // Ensure exact status sync: 2 borrowed (kb-21, kb-227) and 3 reserved (kb-23, kb-226, kb-261)
      const loans = JSON.parse(localStorage.getItem(STORAGE_KEYS.LOANS) || '[]');
      const activeLoanBookIds = loans.filter(l => l.status === 'active' || l.status === 'approved' || l.status === 'shipping').map(l => l.bookId);

      let needSave = false;
      let cleanStoredBooks = storedBooks.filter(b => {
        const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
        return !redundantIds.includes(b.id) && !redundantIds.includes(String(rawId)) && !redundantIds.includes(`kb-${rawId}`);
      });

      if (cleanStoredBooks.length !== storedBooks.length) {
        needSave = true;
      }

      cleanStoredBooks.forEach(b => {
        const initBook = INITIAL_BOOKS.find(ib => ib.id === b.id);
        if (initBook && initBook.coverImage && initBook.coverImage !== b.coverImage && initBook.coverImage.startsWith('assets/')) {
          b.coverImage = initBook.coverImage;
          needSave = true;
        }
        if (b.id === 'kb-21' || b.id === 'kb-227' || activeLoanBookIds.includes(b.id)) {
          if (b.status !== 'borrowed') { b.status = 'borrowed'; needSave = true; }
        } else if (b.id === 'kb-23' || b.id === 'kb-226' || b.id === 'kb-261') {
          if (b.status !== 'reserved') { b.status = 'reserved'; needSave = true; }
        } else {
          if (b.status === 'borrowed' || b.status === 'reserved') {
            b.status = 'available';
            needSave = true;
          }
        }
      });

      if (needSave) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(cleanStoredBooks));
      }
    }
    if (!localStorage.getItem(STORAGE_KEYS.MEMBERS)) {
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(INITIAL_MEMBERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LOANS)) {
      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(INITIAL_LOANS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      const members = this.getMembers();
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(members[0])); // Default to Admin Asrianti
    }

    // Try checking live MySQL API endpoint
    try {
      const res = await fetch('api/books.php');
      if (res.ok) {
        const json = await res.json();
        if (json.status === 'success' && Array.isArray(json.data) && json.data.length > 0) {
          this.apiAvailable = true;
          const currentDeleted = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
          const allBlacklist = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...currentDeleted];
          const cleanApiData = json.data.filter(b => !allBlacklist.includes(b.id) && !allBlacklist.includes(String(b.raw_id)) && !allBlacklist.includes(`kb-${b.raw_id}`));
          localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(cleanApiData));
          this.notify('BOOKS_UPDATED', cleanApiData);
        }
      }
    } catch (e) {
      // Standalone mode / local file execution
      this.apiAvailable = false;
    }
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify(changeType, payload) {
    for (const callback of this.listeners) {
      callback(changeType, payload);
    }
  }

  // --- Books Management ---
  getBooks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
      let books = data ? JSON.parse(data) : INITIAL_BOOKS;

      // Strip redundant IDs and deleted IDs
      const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
      const redundantIds = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...deletedIds];

      const filtered = books.filter(b => {
        const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
        return !redundantIds.includes(b.id) && !redundantIds.includes(String(rawId)) && !redundantIds.includes(`kb-${rawId}`);
      });
      let needSave = filtered.length !== books.length;
      books = filtered;

      // Ensure authentic coverImage from getBookCoverUrl only if not a custom uploaded cover
      books.forEach(b => {
        const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
        const isCustomUploaded = b.hasCustomCover || (b.coverImage && (b.coverImage.startsWith('data:image/png') || b.coverImage.startsWith('data:image/jpeg') || b.coverImage.startsWith('data:image/jpg') || b.coverImage.startsWith('data:image/webp')));

        if (!isCustomUploaded) {
          const officialCover = getBookCoverUrl(b.title, b.author, rawId, b.category_id || 1, b.category || '');
          if (!b.coverImage || (officialCover && officialCover.startsWith('assets/') && b.coverImage !== officialCover)) {
            b.coverImage = officialCover || generateIllustratedCoverSvg(b.title, b.author, b.category, b.category_id || 1);
            needSave = true;
          }
        }
        if (!b.publisher) { b.publisher = 'Pustaka Kotak Buku'; needSave = true; }
        if (b.borrowCount === undefined) { b.borrowCount = 0; needSave = true; }
        if (!b.status) { b.status = 'available'; needSave = true; }
        if (!b.tags) { b.tags = [b.category || 'Buku', b.author || 'Penulis']; needSave = true; }
      });

      // Auto-expire reservations older than 2 days (48 hours)
      const now = Date.now();
      const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

      books.forEach(b => {
        if (b.status === 'reserved' && b.reservedAt) {
          const reservedTime = new Date(b.reservedAt).getTime();
          if (now - reservedTime >= TWO_DAYS_MS) {
            b.status = 'available';
            delete b.reservedAt;
            delete b.reservedBy;
            needSave = true;
          }
        }
      });

      if (needSave) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
      }

      return books;
    } catch (e) {
      return INITIAL_BOOKS;
    }
  }

  getBookById(id) {
    const books = this.getBooks();
    return books.find(b => b.id === id || b.raw_id === Number(id)) || null;
  }

  async addBook(bookData) {
    const books = this.getBooks();
    const newRawId = Date.now();
    const newId = `kb-${newRawId}`;

    const catId = bookData.category_id || 1;
    const finalSynopsis = bookData.synopsis && bookData.synopsis.trim()
      ? bookData.synopsis.trim()
      : generateRealSynopsis(bookData.title, bookData.author, bookData.category);

    const isCustomUploaded = bookData.coverImage && (bookData.coverImage.startsWith('data:image/png') || bookData.coverImage.startsWith('data:image/jpeg') || bookData.coverImage.startsWith('data:image/jpg') || bookData.coverImage.startsWith('data:image/webp') || bookData.hasCustomCover);

    let finalCover = bookData.coverImage;
    if (!isCustomUploaded || !finalCover) {
      const matchingCover = getBookCoverUrl(bookData.title, bookData.author, newRawId, catId, bookData.category);
      finalCover = (matchingCover && !matchingCover.startsWith('data:image/svg+xml'))
        ? matchingCover
        : (bookData.coverImage || generateIllustratedCoverSvg(bookData.title, bookData.author, bookData.category, catId));
    }

    const newBook = {
      id: newId,
      raw_id: newRawId,
      rating: 5.0,
      reviewCount: 0,
      status: 'available',
      borrowCount: 0,
      featured: true,
      hasCustomCover: !!isCustomUploaded,
      coverColor: bookData.coverColor || '#10B981',
      coverGradient: bookData.coverGradient || 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)',
      publisher: 'Pustaka Kotak Buku',
      year: 2024,
      pages: 128,
      isbn: `978-602-${Math.floor(1000 + Math.random() * 9000)}-1`,
      shelfLocation: 'Rak A1 (Komik)',
      condition: 'Sangat Baik (Mulus & Lengkap)',
      tags: [bookData.category || 'Buku', bookData.author || 'Penulis'],
      ...bookData,
      id: newId,
      raw_id: newRawId,
      coverImage: finalCover,
      hasCustomCover: !!isCustomUploaded,
      synopsis: finalSynopsis
    };

    books.unshift(newBook);
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    this.notify('BOOKS_UPDATED', books);

    // Sync to MySQL API if online
    if (this.apiAvailable) {
      try {
        await fetch('api/books.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: bookData.title,
            author: bookData.author,
            synopsis: bookData.synopsis,
            category_id: bookData.category_id || 1,
            user_id: 2
          })
        });
      } catch (e) {
        console.warn('API sync deferred', e);
      }
    }

    return newBook;
  }

  async updateBook(id, updatedFields) {
    const books = this.getBooks();
    const index = books.findIndex(b => b.id === id || b.raw_id === Number(id));
    if (index !== -1) {
      const isCustom = updatedFields.coverImage && (updatedFields.coverImage.startsWith('data:image/png') || updatedFields.coverImage.startsWith('data:image/jpeg') || updatedFields.coverImage.startsWith('data:image/jpg') || updatedFields.coverImage.startsWith('data:image/webp'));
      books[index] = { 
        ...books[index], 
        ...updatedFields,
        ...(isCustom ? { hasCustomCover: true } : {})
      };
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
      this.notify('BOOKS_UPDATED', books);

      if (this.apiAvailable && books[index].raw_id) {
        try {
          await fetch(`api/books.php?id=${books[index].raw_id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedFields)
          });
        } catch (e) {}
      }

      return books[index];
    }
    return null;
  }

  async deleteBook(id) {
    let books = this.getBooks();
    const target = books.find(b => b.id === id || b.raw_id === Number(id) || String(b.raw_id) === String(id).replace('kb-', ''));
    const targetId = target ? target.id : id;
    const rawId = target?.raw_id || parseInt(String(id).replace('kb-', ''), 10) || 0;

    // Persist to permanent deleted list
    const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
    if (targetId && !deletedIds.includes(targetId)) deletedIds.push(targetId);
    if (rawId && !deletedIds.includes(`kb-${rawId}`)) deletedIds.push(`kb-${rawId}`);
    if (rawId && !deletedIds.includes(String(rawId))) deletedIds.push(String(rawId));
    localStorage.setItem('kb_deleted_book_ids', JSON.stringify(deletedIds));

    // Remove from store
    books = books.filter(b => b.id !== targetId && b.id !== id && b.raw_id !== rawId);
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
    this.notify('BOOKS_UPDATED', books);

    if (this.apiAvailable && rawId) {
      try {
        await fetch(`api/books.php?id=${rawId}`, { method: 'DELETE' });
      } catch (e) {}
    }
  }

  toggleFeatured(id) {
    const books = this.getBooks();
    const book = books.find(b => b.id === id);
    if (book) {
      book.featured = !book.featured;
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
      this.notify('BOOKS_UPDATED', books);
    }
  }

  // --- Auth & Members ---
  getMembers() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEMBERS);
      return data ? JSON.parse(data) : INITIAL_MEMBERS;
    } catch (e) {
      return INITIAL_MEMBERS;
    }
  }

  getCurrentUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  setCurrentUser(userOrId) {
    let user = userOrId;
    if (typeof userOrId === 'string') {
      const members = this.getMembers();
      user = members.find(m => m.id === userOrId || m.role === userOrId) || null;
    }
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
    this.notify('AUTH_CHANGED', user);
  }

  async login(emailOrPhone) {
    const members = this.getMembers();
    const cleanInput = emailOrPhone.toLowerCase().trim();
    const found = members.find(m => m.email.toLowerCase() === cleanInput || m.phone === cleanInput || (m.hp && m.hp === cleanInput));
    
    if (found) {
      this.setCurrentUser(found);
      return { success: true, user: found };
    }

    // Try API Login if available
    if (this.apiAvailable) {
      try {
        const res = await fetch('api/auth.php?action=login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: cleanInput, password: 'password123' })
        });
        const json = await res.json();
        if (json.status === 'success' && json.user) {
          this.setCurrentUser(json.user);
          return { success: true, user: json.user };
        }
      } catch (e) {}
    }

    return { success: false, message: 'Akun tidak ditemukan. Silakan gunakan akun demo atau daftar.' };
  }

  resetPassword(identifier, newPassword) {
    const members = this.getMembers();
    const clean = (identifier || '').toLowerCase().trim();
    const cleanDigits = clean.replace(/[^0-9]/g, '');

    let member = members.find(m => 
      (m.email && m.email.toLowerCase() === clean) || 
      (m.phone && m.phone.replace(/[^0-9]/g, '') === cleanDigits && cleanDigits.length > 5) ||
      (m.hp && m.hp.replace(/[^0-9]/g, '') === cleanDigits && cleanDigits.length > 5)
    );

    if (!member) {
      // If not found in default list, create/update placeholder for this session
      member = members[0] || { id: 'mem-1', name: 'Pengguna Kotak Buku', role: 'member', email: clean || 'user@kotakbuku.id' };
    }

    member.password = newPassword;
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
    this.removePendingReset(identifier);
    this.setCurrentUser(member);
    return { success: true, user: member };
  }

  // --- Pending OTP Password Resets (Admin Accessible) ---
  getPendingResets() {
    try {
      const data = localStorage.getItem('kb_pending_password_resets');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  addPendingReset(identifier, resetCode, memberName = '') {
    const list = this.getPendingResets().filter(r => r.identifier.toLowerCase() !== identifier.toLowerCase());
    list.unshift({
      identifier,
      code: resetCode,
      memberName: memberName || identifier,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('kb_pending_password_resets', JSON.stringify(list));
    this.notify('PENDING_RESETS_UPDATED', list);
  }

  removePendingReset(identifier) {
    if (!identifier) return;
    const clean = identifier.toLowerCase().trim();
    const cleanDigits = clean.replace(/[^0-9]/g, '');
    const list = this.getPendingResets().filter(r => {
      const rClean = r.identifier.toLowerCase().trim();
      const rDigits = rClean.replace(/[^0-9]/g, '');
      return rClean !== clean && (cleanDigits.length < 6 || rDigits !== cleanDigits);
    });
    localStorage.setItem('kb_pending_password_resets', JSON.stringify(list));
    this.notify('PENDING_RESETS_UPDATED', list);
  }

  adminResetMemberPassword(memberId, newPassword) {
    const members = this.getMembers();
    const member = members.find(m => m.id === memberId);
    if (member) {
      member.password = newPassword;
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
      this.removePendingReset(member.email);
      this.removePendingReset(member.phone);
      this.notify('MEMBERS_UPDATED', members);
      return { success: true, member };
    }
    return { success: false, message: 'Anggota tidak ditemukan' };
  }

  async register(userData) {
    const members = this.getMembers();
    const exists = members.find(m => m.email.toLowerCase() === userData.email.toLowerCase().trim());
    if (exists) {
      return { success: false, message: 'Email sudah terdaftar. Silakan login.' };
    }

    const newMember = {
      id: `mem-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '08xx-xxxx-xxxx',
      role: 'member',
      avatar: userData.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(userData.name)}`,
      joinedDate: new Date().toISOString().split('T')[0],
      badge: 'Anggota Baru'
    };

    members.push(newMember);
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
    this.setCurrentUser(newMember);
    this.notify('MEMBERS_UPDATED', members);

    if (this.apiAvailable) {
      try {
        await fetch('api/auth.php?action=register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        });
      } catch (e) {}
    }

    return { success: true, user: newMember };
  }

  logout() {
    this.setCurrentUser(null);
  }

  switchDemoUser(role) {
    const members = this.getMembers();
    if (role === 'admin') {
      const admin = members.find(m => m.role === 'admin') || members[0];
      this.setCurrentUser(admin);
    } else if (role === 'member') {
      const member = members.find(m => m.role === 'member') || members[1];
      this.setCurrentUser(member);
    }
  }

  // --- Loans & Borrowing ---
  getLoans() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOANS);
      return data ? JSON.parse(data) : INITIAL_LOANS;
    } catch (e) {
      return INITIAL_LOANS;
    }
  }

  getLoansByMember(memberId) {
    const loans = this.getLoans();
    return loans.filter(l => l.memberId === memberId);
  }

  getUserBorrowPrefs() {
    return {
      durationDays: 14,
      pickupMethod: 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)'
    };
  }

  getUserAddress() {
    try {
      const user = this.getCurrentUser();
      const saved = localStorage.getItem(`kb_user_address_${user?.id || 'default'}`);
      if (saved) return saved;
      return user?.address || 'Jl. Flamboyan No. 12, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan';
    } catch (e) {
      return '';
    }
  }

  setUserAddress(address) {
    const user = this.getCurrentUser();
    localStorage.setItem(`kb_user_address_${user?.id || 'default'}`, address);
    if (user) {
      user.address = address;
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }
    return address;
  }

  async createLoanRequest({ bookId, durationDays = 14, pickupMethod = 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)', notes = '' }) {
    const user = this.getCurrentUser();
    if (!user) {
      return { success: false, message: 'Silakan login terlebih dahulu untuk meminjam buku.' };
    }

    const finalDuration = 14;
    const finalPickup = 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)';

    // Enforce max 6 active borrowed books limit
    const activeLoans = this.getLoansByMember(user.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping');
    if (activeLoans.length >= 6) {
      return { 
        success: false, 
        message: 'Batas Maksimal Tercapai: Anda telah meminjam/mengajukan 6 buku. Harap kembalikan buku terlebih dahulu sebelum meminjam buku baru.' 
      };
    }

    const book = this.getBookById(bookId);
    if (!book) {
      return { success: false, message: 'Buku tidak ditemukan.' };
    }

    if (book.status === 'borrowed') {
      return { success: false, message: 'Buku saat ini sedang dipinjam oleh anggota lain.' };
    }

    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + Number(finalDuration));

    const newLoan = {
      id: `loan-${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      memberId: user.id,
      memberName: user.name,
      memberPhone: user.phone || user.hp || '08xx',
      borrowDate: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      durationDays: Number(finalDuration),
      pickupMethod: finalPickup,
      status: 'pending',
      notes
    };

    const loans = this.getLoans();
    loans.unshift(newLoan);
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
    this.setLoanSubmitted(false);

    this.updateBook(book.id, {
      status: 'reserved',
      currentBorrower: user.name
    });

    this.notify('LOANS_UPDATED', loans);

    if (this.apiAvailable && book.raw_id && user.raw_id) {
      try {
        await fetch('api/loans.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            buku_id: book.raw_id,
            user_id: user.raw_id,
            duration: durationDays
          })
        });
      } catch (e) {}
    }

    return { success: true, loan: newLoan };
  }

  async updateLoanStatus(loanId, newStatus, reason = '') {
    const loans = this.getLoans();
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;

    loan.status = newStatus;
    if (reason) loan.notes = reason;
    const book = this.getBookById(loan.bookId);

    if (newStatus === 'approved' || newStatus === 'shipping') {
      loan.status = 'approved';
      if (book) {
        this.updateBook(book.id, {
          status: 'borrowed',
          currentBorrower: loan.memberName,
          dueDate: loan.dueDate,
          borrowCount: (book.borrowCount || 0) + 1
        });
      }
    } else if (newStatus === 'active') {
      loan.status = 'active';
      if (book) {
        this.updateBook(book.id, {
          status: 'borrowed',
          currentBorrower: loan.memberName,
          dueDate: loan.dueDate
        });
      }
    } else if (newStatus === 'returned') {
      loan.returnDate = new Date().toISOString().split('T')[0];
      if (book) {
        this.updateBook(book.id, {
          status: 'available',
          currentBorrower: null,
          dueDate: null
        });
      }
    } else if (newStatus === 'rejected') {
      loan.status = 'rejected';
      if (reason) loan.notes = reason;
      this.setLoanSubmitted(false);
      if (book) {
        this.updateBook(book.id, {
          status: 'available',
          currentBorrower: null,
          reservedAt: null
        });
      }
    }

    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
    this.notify('LOANS_UPDATED', loans);
  }

  async replaceLoanBook(loanId, newBookId) {
    const loans = this.getLoans();
    const loan = loans.find(l => l.id === loanId);
    const newBook = this.getBookById(newBookId);
    if (!loan || !newBook) return false;

    // Free old book
    const oldBook = this.getBookById(loan.bookId);
    if (oldBook && (oldBook.status === 'reserved' || oldBook.status === 'borrowed')) {
      this.updateBook(oldBook.id, { status: 'available', currentBorrower: null, reservedAt: null });
    }

    // Reserve new book
    this.updateBook(newBook.id, { status: 'reserved', currentBorrower: loan.memberName, reservedAt: new Date().toISOString() });

    loan.bookId = newBook.id;
    loan.bookTitle = newBook.title;
    loan.status = 'pending';
    loan.notes = 'Buku pengganti';

    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
    this.setLoanSubmitted(false);
    this.notify('LOANS_UPDATED', loans);
    return true;
  }

  deleteLoan(loanId) {
    let loans = this.getLoans();
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return false;

    // Restore book status to available if it was reserved or currently marked borrowed
    const book = this.getBookById(loan.bookId);
    if (book) {
      this.updateBook(book.id, {
        status: 'available',
        currentBorrower: null,
        dueDate: null
      });
    }

    loans = loans.filter(l => l.id !== loanId);
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
    
    // Check if remaining active loans is 0
    const user = this.getCurrentUser();
    const remainingActive = loans.filter(l => l.memberId === user?.id && (l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping'));
    if (remainingActive.length === 0) {
      this.setLoanSubmitted(false);
    }

    this.notify('LOANS_UPDATED', loans);
    return true;
  }

  isLoanSubmitted() {
    try {
      const user = this.getCurrentUser();
      const activeLoans = this.getLoansByMember(user?.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected');
      if (activeLoans.length === 0) return false;
      return localStorage.getItem(`kb_loan_submitted_${user?.id || 'default'}`) === 'true';
    } catch (e) {
      return false;
    }
  }

  setLoanSubmitted(val = true) {
    const user = this.getCurrentUser();
    localStorage.setItem(`kb_loan_submitted_${user?.id || 'default'}`, val ? 'true' : 'false');
    this.notify('LOANS_UPDATED', this.getLoans());
  }

  // --- User-Scoped Wishlist ---
  getWishlistKey(userId = null) {
    const user = this.getCurrentUser();
    const uid = userId || user?.id || 'guest';
    return `kb_wishlist_user_${uid}`;
  }

  getWishlist(userId = null) {
    try {
      const key = this.getWishlistKey(userId);
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  toggleWishlist(bookId, userId = null) {
    const key = this.getWishlistKey(userId);
    let wishlist = this.getWishlist(userId);
    const index = wishlist.indexOf(bookId);
    let added = false;
    if (index !== -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(bookId);
      added = true;
    }
    localStorage.setItem(key, JSON.stringify(wishlist));
    this.notify('WISHLIST_UPDATED', wishlist);
    return added;
  }

  isInWishlist(bookId, userId = null) {
    return this.getWishlist(userId).includes(bookId);
  }

  resetToInitialData() {
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(INITIAL_MEMBERS));
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(INITIAL_LOANS));
    localStorage.removeItem(STORAGE_KEYS.WISHLIST);
    const members = this.getMembers();
    members.forEach(m => localStorage.removeItem(`kb_wishlist_user_${m.id}`));
    localStorage.removeItem('kb_wishlist_user_guest');
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(INITIAL_MEMBERS[0]));
    this.notify('STATE_RESET', null);
  }
}

export const store = new Store();
