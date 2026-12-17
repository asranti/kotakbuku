// Member Dashboard Component (With Top Pinjam & Batas Kembali Dates, Simplified Book Cards)
import { Icons } from '../utils/svgIcons.js';
import { Formatters } from '../utils/formatters.js';
import { store } from '../store.js';
import { renderBookCard } from './bookCard.js';

let activeMemberTab = 'active-loans'; // 'active-loans', 'history', 'wishlist'
let isEditingAddress = false;

export function setMemberTab(tabName) {
  activeMemberTab = tabName;
  const container = document.getElementById('member-content-container');
  if (container) {
    container.innerHTML = renderMemberTabContent();
  }
  // update active tab headers
  document.querySelectorAll('.member-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
}

export function toggleEditAddress(editing) {
  isEditingAddress = editing;
  const container = document.getElementById('member-content-container');
  if (container && activeMemberTab === 'active-loans') {
    container.innerHTML = renderMemberTabContent();
  }
}

export function renderMemberTabContent() {
  const user = store.getCurrentUser();
  if (!user) {
    return `
      <div class="empty-loans-state">
        <div class="empty-state-icon">${Icons.user(28)}</div>
        <h3>Silakan Masuk Terlebih Dahulu</h3>
        <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
          Masuk ke akun Anda untuk melihat koleksi buku yang sedang dipinjam dan riwayat membaca.
        </p>
        <button class="btn btn-primary" onclick="window.app.openAuthModal('login')">
          Login / Masuk Akun
        </button>
      </div>
    `;
  }

  const allLoans = store.getLoansByMember(user.id);
  const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected');
  const historyLoans = allLoans.filter(l => l.status === 'returned');
  const hasShippingLoans = activeLoans.some(l => l.status === 'approved' || l.status === 'shipping');
  const hasRejectedLoans = activeLoans.some(l => l.status === 'rejected');
  const rejectedLoans = activeLoans.filter(l => l.status === 'rejected');
  const isLoanSubmitted = store.isLoanSubmitted();
  const isWaitingConfirmation = isLoanSubmitted && !hasRejectedLoans && !hasShippingLoans;
  const isAddressLocked = hasShippingLoans || isWaitingConfirmation;
  const wishlistIds = store.getWishlist();
  const allBooks = store.getBooks();
  const wishlistBooks = allBooks.filter(b => wishlistIds.includes(b.id));
  const userAddress = store.getUserAddress();

  const latestLoan = activeLoans.length > 0 ? activeLoans[0] : null;
  const today = new Date();
  const defaultDueDate = new Date();
  defaultDueDate.setDate(today.getDate() + 14);

  const borrowDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.borrowDate) : Formatters.formatDate(today.toISOString().split('T')[0]);
  const dueDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.dueDate) : Formatters.formatDate(defaultDueDate.toISOString().split('T')[0]);

  const policyBannerHtml = `
    <!-- Top Info Banner: Pinjam, Batas Pengembalian 14 Hari & Kirim Ekspedisi / Ojek Online -->
    <div class="member-loan-policy-banner animate-fade-in">
      <div class="policy-item">
        <div class="policy-icon-badge">📅</div>
        <div>
          <span class="policy-label">Tanggal Pinjam</span>
          <span class="policy-value">${borrowDateDisplay}</span>
        </div>
      </div>
      <div class="policy-divider"></div>
      <div class="policy-item">
        <div class="policy-icon-badge">⏱️</div>
        <div>
          <span class="policy-label">Batas Waktu Pengembalian</span>
          <span class="policy-value">${dueDateDisplay} (14 Hari)</span>
        </div>
      </div>
      <div class="policy-divider"></div>
      <div class="policy-item">
        <div class="policy-icon-badge">📦</div>
        <div>
          <span class="policy-label">Metode Pengiriman</span>
          <span class="policy-value">Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)</span>
        </div>
      </div>
    </div>
  `;

  const addressCardHtml = `
    <!-- Form Isian / Tampilan Alamat Pengiriman -->
    <div class="member-address-card animate-fade-in">
      <div class="address-card-header">
        <h4 class="address-card-title">
          <span>📍</span>
          Alamat Pengiriman Buku
        </h4>
        <div class="flex items-center gap-2">
          ${userAddress && !isEditingAddress ? `
            <span class="badge badge-success">✓ Alamat Tersimpan</span>
            ${!isAddressLocked ? `
              <button type="button" class="btn btn-outline btn-sm flex items-center gap-1" onclick="window.app.toggleEditAddress(true)">
                ✏️ Ubah Alamat
              </button>
            ` : ''}
          ` : `
            <span class="badge badge-primary">Tujuan Ekspedisi / Ojek Online</span>
          `}
        </div>
      </div>

      ${userAddress && !isEditingAddress ? `
        <div class="address-display-box">
          <p class="address-display-text">${userAddress}</p>
          <span class="address-helper-text" style="margin-top: 0.5rem;">
            ${hasShippingLoans 
              ? '📦 Pengiriman paket buku pinjaman sedang diproses ke alamat di atas.' 
              : (isWaitingConfirmation
                  ? '⏳ Permohonan peminjaman telah dikirim ke WhatsApp pengelola dengan alamat di atas.'
                  : 'ℹ️ Pengiriman paket buku pinjaman akan ditujukan ke alamat di atas. Klik <strong>Ubah Alamat</strong> jika ingin memperbarui lokasi pengiriman.')}
          </span>
        </div>
      ` : `
        <form id="member-address-form" onsubmit="window.app.handleSaveAddress(event)" class="address-form-layout">
          <div>
            <textarea 
              name="shippingAddress" 
              class="address-textarea" 
              placeholder="Masukkan alamat lengkap pengiriman (Nama Penerima, No. HP, Jalan, No. Rumah, RT/RW, Kelurahan, Kecamatan, Kota, & Patokan)..."
              required
            >${userAddress || ''}</textarea>
          </div>
          <div class="address-actions-bar">
            <span class="address-helper-text">
              ℹ️ Alamat ini digunakan oleh pengelola Kotak Buku untuk mengirimkan buku ke lokasi Anda.
            </span>
            <div class="flex items-center gap-2">
              ${userAddress ? `
                <button type="button" class="btn btn-outline btn-sm" onclick="window.app.toggleEditAddress(false)">
                  Batal
                </button>
              ` : ''}
              <button type="submit" class="btn btn-primary btn-sm flex items-center gap-1">
                ${Icons.check(16)}
                Simpan Alamat
              </button>
            </div>
          </div>
        </form>
      `}
    </div>
  `;

  if (activeMemberTab === 'active-loans') {
    const shouldShowBanner = (isWaitingConfirmation || hasShippingLoans || hasRejectedLoans) && activeLoans.length > 0;

    return `
      ${policyBannerHtml}

      ${addressCardHtml}

      ${shouldShowBanner ? (
        hasRejectedLoans ? `
          <div class="member-waiting-confirmation-banner animate-fade-in" style="background: linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%); border: 1.5px solid #FECDD3; margin-bottom: 1.25rem;">
            <div class="waiting-icon-badge" style="background: #FFFFFF; color: #E11D48; box-shadow: 0 2px 8px rgba(225, 29, 72, 0.15);">⚠️</div>
            <div class="waiting-banner-content">
              <h4 style="color: #9F1239; font-size: 1.05rem;">Buku Tidak Tersedia</h4>
              <p style="color: #BE123C; font-size: 0.9rem;">
                ${rejectedLoans.length === 1 
                  ? `Judul buku <strong>"${rejectedLoans[0].bookTitle}"</strong> tidak tersedia. Silakan memilih buku lainnya.` 
                  : `Judul buku <strong>${rejectedLoans.map(l => `"${l.bookTitle}"`).join(', ')}</strong> tidak tersedia. Silakan memilih buku lainnya.`}
              </p>
            </div>
          </div>
        ` : (hasShippingLoans ? `
          <div class="member-waiting-confirmation-banner banner-shipping animate-fade-in">
            <div class="waiting-icon-badge shipping-icon-badge">🚚</div>
            <div class="waiting-banner-content">
              <h4>Dalam Pengiriman</h4>
              <p>Permohonan peminjaman telah disetujui oleh Pemilik Kotak Buku. Buku Anda sedang dalam proses pengiriman via ekspedisi / kurir menuju alamat Anda.</p>
            </div>
          </div>
        ` : `
          <div class="member-waiting-confirmation-banner animate-fade-in">
            <div class="waiting-icon-badge">⏳</div>
            <div class="waiting-banner-content">
              <h4>Menunggu Konfirmasi</h4>
              <p>Permohonan peminjaman buku Anda telah terkirim ke WhatsApp Owner Kotak Buku. Mohon menunggu konfirmasi dan proses pengiriman buku ke alamat Anda.</p>
            </div>
          </div>
        `)
      ) : ''}

      ${(activeLoans.length >= 6 && !hasShippingLoans) ? `
        <div style="background: #FEF2F2; border: 1px solid #FECACA; padding: 0.85rem 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; color: #991B1B; font-size: 0.875rem; display: flex; align-items: center; justify-content: space-between;">
          <span>⚠️ Kuota peminjaman Anda telah mencapai batas maksimal (<strong>${activeLoans.length} dari 6 buku</strong>). Harap kembalikan buku yang telah selesai dibaca sebelum meminjam judul baru.</span>
        </div>
      ` : ''}

      ${activeLoans.length === 0 ? `
        <div class="empty-loans-state animate-fade-in">
          <div class="empty-state-icon">${Icons.bookOpen(28)}</div>
          <h3>Belum Ada Peminjaman Aktif</h3>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Jelajahi koleksi buku kami dan klik <strong>Pinjam Buku</strong> (Durasi otomatis 14 hari, maksimal 6 buku).
          </p>
          <button class="btn btn-primary" onclick="window.app.navigateTo('catalog')">
            ${Icons.search(18)}
            Jelajahi Koleksi Buku
          </button>
        </div>
      ` : `
        <div class="loans-list animate-fade-in">
          ${activeLoans.map(loan => {
            const book = store.getBookById(loan.bookId);
            const isRejected = loan.status === 'rejected';

            return `
              <div class="loan-card" style="${isRejected ? 'border: 1.5px solid #FECACA; background: #FFF5F5;' : ''}">
                <div class="loan-card-main">
                  <div class="loan-book-thumb" style="overflow: hidden; background: #F1F5F9; border-radius: var(--radius-sm);">
                    <img 
                      src="${book ? (book.coverImage || book.coverFallback) : ''}" 
                      alt="${loan.bookTitle}" 
                      style="width: 100%; height: 100%; object-fit: cover; display: block;"
                      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                    />
                    <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 0.65rem; color: #64748B; text-align: center; padding: 2px;">
                      ${book ? book.category : 'Buku'}
                    </div>
                  </div>

                  <div class="loan-info">
                    ${isRejected ? `
                      <span class="badge badge-danger" style="background: #FEE2E2; color: #991B1B; border: 1px solid #FECACA; font-size: 0.725rem; font-weight: 700; margin-bottom: 3px;">
                        ⚠️ Tidak Tersedia
                      </span>
                    ` : ''}
                    <h4 class="loan-title" title="${loan.bookTitle}">${loan.bookTitle}</h4>
                    ${isRejected ? `
                      <div style="font-size: 0.8rem; color: #DC2626; margin-top: 3px; font-weight: 500;">
                        Judul buku tidak tersedia, silakan memilih buku lainnya.
                      </div>
                    ` : (loan.notes ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">Catatan: "${loan.notes}"</p>` : '')}
                  </div>
                </div>

                ${isRejected ? `
                  <div class="loan-actions-col" style="display: flex; align-items: center; gap: 0.5rem;">
                    <button 
                      class="btn btn-primary btn-sm flex items-center gap-1"
                      style="background: #2874C5; font-size: 0.825rem; font-weight: 700; padding: 0.45rem 0.85rem;"
                      onclick="window.app.openReplaceBookModal('${loan.id}')"
                      title="Pilih buku pengganti dari katalog"
                    >
                      🔄 Pilih Buku Lain
                    </button>
                    <button 
                      class="btn-cancel-loan" 
                      onclick="window.app.handleCancelLoan('${loan.id}')" 
                      title="Hapus buku ini dari daftar pinjam"
                      aria-label="Hapus Buku"
                    >
                      ${Icons.x(18)}
                    </button>
                  </div>
                ` : ((!hasShippingLoans && !isLoanSubmitted) ? `
                  <div class="loan-actions-col">
                    <button 
                      class="btn-cancel-loan" 
                      onclick="window.app.handleCancelLoan('${loan.id}')" 
                      title="Batalkan & Hapus Buku"
                      aria-label="Batalkan Peminjaman"
                    >
                      ${Icons.x(18)}
                    </button>
                  </div>
                ` : '')}
              </div>
            `;
          }).join('')}
        </div>

        ${(!isLoanSubmitted && !hasShippingLoans && !hasRejectedLoans) ? `
          <div class="member-submit-loan-action animate-fade-in">
            <button class="btn-pinjam-buku-submit" onclick="window.app.handleSendLoanWhatsApp()">
              Pinjam Buku
            </button>
          </div>
        ` : (hasRejectedLoans ? `
          <div class="member-submit-loan-action animate-fade-in" style="text-align: center; margin-top: 1.5rem;">
            <button class="btn-pinjam-buku-submit" onclick="window.app.handleSendLoanWhatsApp()">
              Kirim Ulang Permohonan Pinjam (WhatsApp)
            </button>
          </div>
        ` : '')}
      `}
    `;
  }

  if (activeMemberTab === 'history') {
    if (historyLoans.length === 0) {
      return `
        <div class="empty-loans-state animate-fade-in">
          <div class="empty-state-icon">${Icons.clock(28)}</div>
          <h3>Belum Ada Riwayat Peminjaman Selesai</h3>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Buku-buku yang telah selesai Anda baca dan kembalikan akan tercatat otomatis di sini.
          </p>
        </div>
      `;
    }

    const latestHistory = historyLoans[0];
    const borrowDateDisplay = Formatters.formatDate(latestHistory.borrowDate);
    const returnDateDisplay = Formatters.formatDate(latestHistory.returnDate || latestHistory.dueDate);

    return `
      <!-- Top Info Banner for History: Status Selesai, Tanggal Dipinjam & Tanggal Dikembalikan -->
      <div class="member-loan-policy-banner animate-fade-in" style="background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%); border-color: #BBF7D0; margin-bottom: 1.5rem;">
        <div class="policy-item">
          <div class="policy-icon-badge" style="background: #FFFFFF; color: #16A34A; box-shadow: 0 2px 6px rgba(22, 163, 74, 0.15);">✅</div>
          <div>
            <span class="policy-label">Status Peminjaman</span>
            <span class="policy-value" style="color: #15803D;">Selesai / Kembali</span>
          </div>
        </div>
        <div class="policy-divider" style="background-color: #86EFAC;"></div>
        <div class="policy-item">
          <div class="policy-icon-badge" style="background: #FFFFFF;">📅</div>
          <div>
            <span class="policy-label">Tanggal Dipinjam</span>
            <span class="policy-value">${borrowDateDisplay}</span>
          </div>
        </div>
        <div class="policy-divider" style="background-color: #86EFAC;"></div>
        <div class="policy-item">
          <div class="policy-icon-badge" style="background: #FFFFFF;">✨</div>
          <div>
            <span class="policy-label">Tanggal Dikembalikan</span>
            <span class="policy-value">${returnDateDisplay}</span>
          </div>
        </div>
      </div>

      <div class="loans-list animate-fade-in">
        ${historyLoans.map(loan => {
          const book = store.getBookById(loan.bookId);

          return `
            <div class="loan-card">
              <div class="loan-card-main">
                <div class="loan-book-thumb" style="overflow: hidden; background: #F1F5F9; border-radius: var(--radius-sm);">
                  <img 
                    src="${book ? (book.coverImage || book.coverFallback) : ''}" 
                    alt="${loan.bookTitle}" 
                    style="width: 100%; height: 100%; object-fit: cover; display: block;"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                  />
                  <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 0.65rem; color: #64748B; text-align: center; padding: 2px;">
                    ${book ? book.category : 'Buku'}
                  </div>
                </div>

                <div class="loan-info">
                  <h4 class="loan-title" title="${loan.bookTitle}">${loan.bookTitle}</h4>
                </div>
              </div>

              <div class="loan-actions-col">
                <button class="btn btn-outline-primary btn-sm" onclick="window.app.openBookDetail('${loan.bookId}')">
                  Pinjam Lagi
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (activeMemberTab === 'wishlist') {
    if (wishlistBooks.length === 0) {
      return `
        <div class="empty-loans-state animate-fade-in">
          <div class="empty-state-icon">${Icons.heart(28)}</div>
          <h3>Wishlist Masih Kosong</h3>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Klik ikon hati pada buku yang ingin Anda baca nanti untuk menyimpannya di sini.
          </p>
          <button class="btn btn-primary" onclick="window.app.navigateTo('catalog')">
            Cari Buku Menarik
          </button>
        </div>
      `;
    }

    return `
      <div class="books-grid animate-fade-in">
        ${wishlistBooks.map(b => renderBookCard(b)).join('')}
      </div>
    `;
  }

  return '';
}

export function renderMemberDashboard() {
  const user = store.getCurrentUser();
  if (!user) {
    return `
      <section class="member-section container">
        <div class="empty-loans-state">
          <div class="empty-state-icon">${Icons.user(28)}</div>
          <h2>Area Anggota Kotak Buku</h2>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Silakan login untuk mengakses kartu anggota, memantau buku yang dipinjam, dan menyimpan wishlist.
          </p>
          <div class="flex justify-center gap-3">
            <button class="btn btn-primary" onclick="window.app.openAuthModal('login')">
              Masuk (Login)
            </button>
            <button class="btn btn-outline" onclick="window.app.openAuthModal('register')">
              Daftar Anggota Baru
            </button>
          </div>
        </div>
      </section>
    `;
  }

  const allLoans = store.getLoansByMember(user.id);
  const activeLoansCount = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected').length;
  const returnedCount = allLoans.filter(l => l.status === 'returned').length;
  const wishlistCount = store.getWishlist().length;

  return `
    <section class="member-section container animate-fade-in">
      <!-- Member Header Banner -->
      <div class="member-profile-banner">
        <div class="member-info-group">
          <div>
            <h2 class="member-name-heading">${user.name}</h2>
            <div class="flex items-center gap-2">
              <span class="member-badge-pill">★ ${user.badge || 'Pembaca Aktif'}</span>
              <span style="font-size: 0.8rem; opacity: 0.85;">• Anggota sejak ${user.joinedDate || '2024'}</span>
            </div>
            <p style="font-size: 0.85rem; opacity: 0.95; margin-top: 0.25rem;">
              📱 ${user.phone} &nbsp;|&nbsp; ✉️ ${user.email}
            </p>
          </div>
        </div>

        <div class="member-stats-row">
          <div class="member-stat-box">
            <span class="member-stat-number">${activeLoansCount} <small style="font-size: 0.875rem; font-weight: 500; opacity: 0.8;">/ 6</small></span>
            <span class="member-stat-title">Buku Aktif (Maks 6)</span>
          </div>
          <div style="width: 1px; height: 32px; background: rgba(255,255,255,0.25);"></div>
          <div class="member-stat-box">
            <span class="member-stat-number">${returnedCount}</span>
            <span class="member-stat-title">Selesai Dibaca</span>
          </div>
          <div style="width: 1px; height: 32px; background: rgba(255,255,255,0.25);"></div>
          <div class="member-stat-box">
            <span class="member-stat-number">${wishlistCount}</span>
            <span class="member-stat-title">Wishlist</span>
          </div>
        </div>
      </div>

      <!-- Member Tabs -->
      <div class="member-tabs-nav">
        <button class="member-tab-btn ${activeMemberTab === 'active-loans' ? 'active' : ''}" data-tab="active-loans" onclick="window.app.switchMemberTab('active-loans')">
          📖 Buku Sedang Dipinjam (${activeLoansCount} / 6)
        </button>
        <button class="member-tab-btn ${activeMemberTab === 'history' ? 'active' : ''}" data-tab="history" onclick="window.app.switchMemberTab('history')">
          🕒 Riwayat Peminjaman (${returnedCount})
        </button>
        <button class="member-tab-btn ${activeMemberTab === 'wishlist' ? 'active' : ''}" data-tab="wishlist" onclick="window.app.switchMemberTab('wishlist')">
          ❤️ Wishlist Buku (${wishlistCount})
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="member-content-container">
        ${renderMemberTabContent()}
      </div>
    </section>
  `;
}

// Modal for replacing rejected book with available book from catalog
export function renderReplaceBookModal(loanId) {
  const loan = store.getLoans().find(l => l.id === loanId);
  if (!loan) return '';

  const allBooks = store.getBooks();
  const availableBooks = allBooks.filter(b => b.status === 'available');

  return `
    <div id="replace-book-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('replace-book-modal')">
      <div class="modal-window animate-fade-in" style="max-width: 640px; max-height: 85vh; display: flex; flex-direction: column;">
        <div class="modal-header">
          <div class="flex items-center gap-2">
            <span style="background: #EFF6FF; color: var(--primary); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">
              🔄
            </span>
            <div>
              <h3 class="modal-title" style="font-size: 1.15rem;">Pilih Buku Pengganti</h3>
              <p style="font-size: 0.775rem; color: var(--text-muted); margin: 0;">Mengganti: <strong>${loan.bookTitle}</strong></p>
            </div>
          </div>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('replace-book-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <div style="padding: 0.85rem 1.5rem; background: #F8FAFC; border-bottom: 1px solid var(--border-subtle);">
          <input 
            type="text" 
            id="replace-book-search-input"
            class="form-input" 
            placeholder="Cari judul buku atau penulis..." 
            oninput="window.app.handleFilterReplaceBooks(this.value)"
            style="width: 100%; font-size: 0.85rem; padding: 0.5rem 0.85rem;"
          />
        </div>

        <div class="modal-body" id="replace-books-list-container" style="flex: 1; overflow-y: auto; padding: 1rem 1.5rem; max-height: 380px;">
          <div style="display: flex; flex-direction: column; gap: 0.65rem;">
            ${availableBooks.map(b => `
              <div class="replace-book-row" data-search="${(b.title + ' ' + b.author + ' ' + b.category).toLowerCase()}" style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.75rem 1rem; border: 1px solid #E2E8F0; border-radius: var(--radius-md); background: #FFFFFF; transition: all 0.2s ease;">
                <div style="display: flex; align-items: center; gap: 0.85rem; flex: 1;">
                  <div style="width: 38px; height: 50px; border-radius: var(--radius-sm); overflow: hidden; background: #F1F5F9; flex-shrink: 0; box-shadow: var(--shadow-sm);">
                    <img src="${b.coverImage || b.coverFallback}" alt="${b.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none';" />
                  </div>
                  <div>
                    <span class="badge badge-neutral" style="font-size: 0.7rem; padding: 0.1rem 0.4rem; margin-bottom: 2px;">${b.category}</span>
                    <h5 style="font-size: 0.875rem; font-weight: 700; color: var(--text-main); margin: 0; line-height: 1.3;">${b.title}</h5>
                    <span style="font-size: 0.75rem; color: var(--text-secondary);">oleh ${b.author}</span>
                  </div>
                </div>

                <button 
                  class="btn btn-outline-primary btn-sm flex items-center gap-1"
                  style="font-weight: 700; white-space: nowrap; padding: 0.4rem 0.85rem;"
                  onclick="window.app.handleConfirmReplaceBook('${loan.id}', '${b.id}')"
                >
                  ${Icons.check(14)}
                  Pilih Ini
                </button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="modal-footer" style="background: #F8FAFC; border-top: 1px solid var(--border-subtle); padding: 0.85rem 1.5rem; display: flex; justify-content: flex-end;">
          <button type="button" class="btn btn-outline btn-sm" onclick="window.app.closeModal('replace-book-modal')">
            Batal
          </button>
        </div>
      </div>
    </div>
  `;
}
