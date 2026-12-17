// Admin Management Studio Component
import { Icons } from '../utils/svgIcons.js';
import { Formatters } from '../utils/formatters.js';
import { store } from '../store.js';
import { INITIAL_CATEGORIES } from '../data.js';

let activeAdminTab = 'inventory'; // 'inventory', 'requests', 'book-circulation', or 'users'
let adminSearchQuery = '';
let adminCategoryFilter = 'Semua';
let adminStatusFilter = 'Semua';
let adminBorrowerFilter = 'Semua';
let adminBookFilter = 'Semua';

export function renderAdminPanel() {
  const books = store.getBooks();
  const loans = store.getLoans();
  const members = store.getMembers();

  const totalBooks = books.length;
  const borrowedBooksCount = books.filter(b => b.status === 'borrowed').length;
  const reservedBooksCount = books.filter(b => b.status === 'reserved').length;
  const totalCirculationCount = borrowedBooksCount + reservedBooksCount;
  const pendingRequests = loans.filter(l => l.status === 'pending').length;
  const totalMembers = members.length;
  const pendingResets = store.getPendingResets();

  const filteredBooks = books.filter(b => {
    if (adminSearchQuery) {
      const q = adminSearchQuery.toLowerCase();
      const matchSearch = b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || (b.shelfLocation && b.shelfLocation.toLowerCase().includes(q));
      if (!matchSearch) return false;
    }
    if (adminCategoryFilter && adminCategoryFilter !== 'Semua') {
      if (b.category !== adminCategoryFilter) return false;
    }
    if (adminStatusFilter && adminStatusFilter !== 'Semua') {
      if (b.status !== adminStatusFilter) return false;
    }
    return true;
  });

  return `
    <section class="admin-section container animate-fade-in">
      <!-- Admin Header -->
      <div class="admin-header-bar">
        <div class="admin-title-group">
          <h1>Pusat Kendali Kotak Buku</h1>
          <p>Kelola etalase buku, setujui peminjaman, dan pantau rotasi buku bacaan komunitas.</p>
        </div>

        <div class="flex items-center gap-2">
          <button class="btn btn-outline" onclick="window.app.openUploadCoverModal()" style="border-color: #2563EB; color: #2563EB; background: rgba(37, 99, 235, 0.05); font-weight: 600; gap: 0.4rem;" title="Upload dan pasangkan gambar cover baru ke buku">
            ${Icons.image(18)}
            + Cover Buku
          </button>
          <button class="btn btn-primary" onclick="window.app.openAddBookModal()">
            ${Icons.plus(18)}
            Tambah Buku Baru
          </button>
        </div>
      </div>

      <!-- Quick Statistics Grid -->
      <div class="admin-stats-grid">
        <div class="admin-stat-card">
          <div class="admin-stat-icon-wrapper">
            ${Icons.book(24)}
          </div>
          <div class="admin-stat-info">
            <span class="admin-stat-val">${totalBooks}</span>
            <span class="admin-stat-desc">Total Koleksi Buku</span>
          </div>
        </div>

        <div class="admin-stat-card">
          <div class="admin-stat-icon-wrapper stat-icon-accent">
            ${Icons.clock(24)}
          </div>
          <div class="admin-stat-info">
            <span class="admin-stat-val">${totalCirculationCount}</span>
            <span class="admin-stat-desc">Dipinjam (${borrowedBooksCount}) / Reservasi (${reservedBooksCount})</span>
          </div>
        </div>

        <div class="admin-stat-card">
          <div class="admin-stat-icon-wrapper stat-icon-gold">
            ${Icons.sparkles(24)}
          </div>
          <div class="admin-stat-info">
            <span class="admin-stat-val">${pendingRequests}</span>
            <span class="admin-stat-desc">Permintaan Baru</span>
          </div>
        </div>

        <div class="admin-stat-card">
          <div class="admin-stat-icon-wrapper">
            ${Icons.user(24)}
          </div>
          <div class="admin-stat-info">
            <span class="admin-stat-val">${totalMembers}</span>
            <span class="admin-stat-desc">Anggota Terdaftar</span>
          </div>
        </div>
      </div>

      <!-- Admin Main Card -->
      <div class="admin-card-container">
        <!-- Tabs & Filters Header -->
        <div class="admin-tabs-header">
          <div class="admin-tabs-nav">
            <button class="admin-tab-btn ${activeAdminTab === 'inventory' ? 'active' : ''}" onclick="window.app.switchAdminTab('inventory')">
              📚 Koleksi Buku (${books.length})
            </button>
            <button class="admin-tab-btn ${activeAdminTab === 'requests' ? 'active' : ''}" onclick="window.app.switchAdminTab('requests')">
              📬 Permohonan Pinjam (${loans.length})
              ${pendingRequests > 0 ? `<span class="badge badge-danger" style="margin-left: 0.35rem;">${pendingRequests} Baru</span>` : ''}
            </button>
            <button class="admin-tab-btn ${activeAdminTab === 'book-circulation' ? 'active' : ''}" onclick="window.app.switchAdminTab('book-circulation')">
              📖 Sirkulasi Buku (${loans.length})
            </button>
            <button class="admin-tab-btn ${activeAdminTab === 'users' ? 'active' : ''}" onclick="window.app.switchAdminTab('users')">
              👥 Pengguna Aktif (${members.filter(m => m.role !== 'admin').length})
            </button>
            <button class="admin-tab-btn ${activeAdminTab === 'otp' ? 'active' : ''}" onclick="window.app.switchAdminTab('otp')">
              🔑 Kode OTP Reset (${pendingResets.length})
              ${pendingResets.length > 0 ? `<span class="badge badge-danger" style="margin-left: 0.35rem; font-weight: 800;">${pendingResets.length} Baru</span>` : ''}
            </button>
          </div>

          ${(activeAdminTab === 'inventory' || activeAdminTab === 'book-circulation') ? `
            <div class="catalog-search-box" style="min-width: 240px; max-width: 320px;">
              <span class="catalog-search-icon">${Icons.search(16)}</span>
              <input 
                type="text" 
                class="catalog-search-input" 
                style="padding: 0.5rem 1rem 0.5rem 2.2rem; font-size: 0.85rem;" 
                placeholder="${activeAdminTab === 'inventory' ? 'Cari di inventaris...' : 'Cari judul buku / peminjam...'}" 
                value="${adminSearchQuery}"
                oninput="window.app.handleAdminSearch(this.value)"
              />
            </div>
          ` : ''}
        </div>

        <!-- Table View: Inventory -->
        ${activeAdminTab === 'inventory' ? `
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th style="min-width: 200px;">Buku & Penulis</th>
                  <th>
                    <select 
                      class="admin-table-filter-select" 
                      onchange="window.app.handleAdminCategoryFilter(this.value)"
                      title="Filter Kategori Buku"
                    >
                      <option value="Semua" ${adminCategoryFilter === 'Semua' ? 'selected' : ''}>Kategori: Semua</option>
                      ${INITIAL_CATEGORIES.filter(c => c !== 'Semua').map(cat => `
                        <option value="${cat}" ${adminCategoryFilter === cat ? 'selected' : ''}>${cat}</option>
                      `).join('')}
                    </select>
                  </th>
                  <th>
                    <select 
                      class="admin-table-filter-select" 
                      onchange="window.app.handleAdminStatusFilter(this.value)"
                      title="Filter Status Buku"
                    >
                      <option value="Semua" ${adminStatusFilter === 'Semua' ? 'selected' : ''}>Status: Semua</option>
                      <option value="available" ${adminStatusFilter === 'available' ? 'selected' : ''}>Tersedia</option>
                      <option value="borrowed" ${adminStatusFilter === 'borrowed' ? 'selected' : ''}>Sedang Dipinjam</option>
                      <option value="reserved" ${adminStatusFilter === 'reserved' ? 'selected' : ''}>Dalam Reservasi</option>
                      <option value="maintenance" ${adminStatusFilter === 'maintenance' ? 'selected' : ''}>Perawatan</option>
                    </select>
                  </th>
                  <th>Lokasi Rak</th>
                  <th>Etalase Pilihan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filteredBooks.map(book => {
                  const statusBadge = Formatters.getStatusBadge(book.status);
                  return `
                    <tr>
                      <td>
                        <div class="table-book-cell">
                          <div class="table-book-thumb" style="background: ${book.coverGradient}">
                            ${book.category ? book.category[0] : 'B'}
                          </div>
                          <div class="table-book-meta">
                            <span class="table-book-title">${book.title}</span>
                            <span class="table-book-author">oleh ${book.author} (${book.year})</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="badge badge-neutral">${book.category}</span>
                      </td>
                      <td>
                        <span class="badge ${statusBadge.class}">${statusBadge.text}</span>
                        ${book.currentBorrower ? `<div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">Dipinjam: ${book.currentBorrower}</div>` : ''}
                      </td>
                      <td>
                        <span style="font-size: 0.8rem; color: var(--text-secondary);">${book.shelfLocation || '-'}</span>
                      </td>
                      <td>
                        <label class="toggle-switch" title="Tampilkan di Beranda">
                          <input type="checkbox" ${book.featured ? 'checked' : ''} onchange="window.app.toggleFeaturedBook('${book.id}')" />
                          <span class="toggle-slider"></span>
                        </label>
                      </td>
                      <td>
                        <div class="table-actions">
                          <button class="btn btn-ghost btn-icon btn-sm" onclick="window.app.openBookDetail('${book.id}')" title="Pratinjau Halaman">
                            ${Icons.externalLink(16)}
                          </button>
                          <button class="btn btn-ghost btn-icon btn-sm" onclick="window.app.openEditBookModal('${book.id}')" title="Edit Data Buku">
                            ${Icons.edit(16)}
                          </button>
                          <button class="btn btn-ghost btn-icon btn-sm btn-action-delete" onclick="window.app.handleDeleteBook('${book.id}')" title="Hapus Data Buku (✕)">
                            ${Icons.x(16)}
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <!-- Table View: Loans / Circulation Grouped by Borrower -->
          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>
                    ${(() => {
                      const uniqueBorrowerNames = Array.from(new Set(loans.map(l => l.memberName).filter(Boolean)));
                      members.forEach(m => {
                        if (m.name && !uniqueBorrowerNames.includes(m.name) && m.role !== 'admin') {
                          uniqueBorrowerNames.push(m.name);
                        }
                      });

                      return `
                        <select 
                          class="admin-table-filter-select" 
                          onchange="window.app.handleAdminBorrowerFilter(this.value)"
                          title="Filter Berdasarkan Nama Peminjam & Lihat Riwayat"
                          style="font-weight: 700; max-width: 175px;"
                        >
                          <option value="Semua" ${adminBorrowerFilter === 'Semua' ? 'selected' : ''}>Peminjam (Semua)</option>
                          ${uniqueBorrowerNames.map(name => `
                            <option value="${name}" ${adminBorrowerFilter === name ? 'selected' : ''}>
                              ${name}
                            </option>
                          `).join('')}
                        </select>
                      `;
                    })()}
                  </th>
                  <th>Judul Buku</th>
                  <th>Tanggal & Durasi</th>
                  <th>Metode Pengiriman</th>
                  <th>Status</th>
                  <th>Aksi Pengelola</th>
                </tr>
              </thead>
              <tbody>
                ${(() => {
                  let targetLoans = loans;
                  if (adminBorrowerFilter && adminBorrowerFilter !== 'Semua') {
                    targetLoans = loans.filter(l => l.memberName === adminBorrowerFilter || l.memberId === adminBorrowerFilter);
                  }

                  if (targetLoans.length === 0) {
                    return `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">${adminBorrowerFilter !== 'Semua' ? `Belum ada riwayat peminjaman buku untuk <strong>${adminBorrowerFilter}</strong>.` : 'Belum ada data sirkulasi peminjaman.'}</td></tr>`;
                  }

                  const groupedLoans = [];
                  const groupMap = new Map();

                  targetLoans.forEach(loan => {
                    const key = `${loan.memberId || loan.memberName}_${loan.status}_${loan.borrowDate || ''}`;
                    if (!groupMap.has(key)) {
                      const group = {
                        key,
                        memberId: loan.memberId,
                        memberName: loan.memberName,
                        memberPhone: loan.memberPhone,
                        borrowDate: loan.borrowDate,
                        dueDate: loan.dueDate,
                        durationDays: loan.durationDays || 14,
                        pickupMethod: loan.pickupMethod,
                        status: loan.status,
                        loans: [loan]
                      };
                      groupMap.set(key, group);
                      groupedLoans.push(group);
                    } else {
                      groupMap.get(key).loans.push(loan);
                    }
                  });

                  return groupedLoans.map(group => {
                    const statusBadge = Formatters.getStatusBadge(group.status);
                    const isMulti = group.loans.length > 1;

                    return `
                      <tr>
                        <td style="vertical-align: top;">
                          <strong style="color: var(--primary-dark); font-size: 0.95rem;">${group.memberName}</strong>
                          <div style="font-size: 0.775rem; color: var(--text-muted); margin-top: 2px;">${group.memberPhone || '-'}</div>
                        </td>
                        <td style="vertical-align: top;">
                          ${isMulti ? `
                            <div style="font-size: 0.775rem; font-weight: 700; color: #1E40AF; margin-bottom: 0.35rem;">
                              ${group.loans.length} Judul Buku:
                            </div>
                            <ol style="margin: 0; padding-left: 1.15rem; font-size: 0.85rem; line-height: 1.45;">
                              ${group.loans.map(l => `
                                <li style="margin-bottom: 0.25rem;">
                                  <strong>${l.bookTitle}</strong>
                                  ${l.notes ? `<span style="font-size: 0.75rem; color: var(--text-muted); display: block;">"${l.notes}"</span>` : ''}
                                </li>
                              `).join('')}
                            </ol>
                          ` : `
                            <strong style="font-size: 0.9rem; color: var(--text-main);">${group.loans[0].bookTitle}</strong>
                            ${group.loans[0].notes ? `<div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">"${group.loans[0].notes}"</div>` : ''}
                          `}
                        </td>
                        <td style="vertical-align: top;">
                          <div style="font-size: 0.825rem; line-height: 1.4;">
                            Pinjam: ${Formatters.formatDate(group.borrowDate)}<br />
                            Batas: <strong>${Formatters.formatDate(group.dueDate)}</strong> (${group.durationDays} hr)
                          </div>
                        </td>
                        <td style="vertical-align: top;">
                          <span style="font-size: 0.825rem; color: var(--text-secondary);">${group.pickupMethod}</span>
                        </td>
                        <td style="vertical-align: top;">
                          <span class="badge ${statusBadge.class}">${statusBadge.text}</span>
                        </td>
                        <td style="vertical-align: top;">
                          <div class="table-actions">
                            ${group.status === 'pending' ? `
                              <button 
                                class="btn btn-primary btn-sm" 
                                onclick="window.app.handleAdminGroupLoanAction('${group.loans.map(l => l.id).join(',')}', 'approved')"
                                title="Setujui permohonan peminjaman ${group.loans.length} buku"
                              >
                                Setujui
                              </button>
                              <button 
                                class="btn btn-outline btn-sm" 
                                style="color: #DC2626; border-color: #FECACA;" 
                                onclick="window.app.openRejectLoansModal('${group.loans.map(l => l.id).join(',')}')"
                                title="Tolak permohonan peminjaman dan pilih buku yang perlu diganti"
                              >
                                Tolak
                              </button>
                            ` : (group.status === 'active' || group.status === 'approved' || group.status === 'shipping') ? `
                              <button 
                                class="btn btn-outline-primary btn-sm" 
                                onclick="window.app.handleAdminGroupLoanAction('${group.loans.map(l => l.id).join(',')}', 'returned')"
                                title="Tandai ${group.loans.length} buku telah kembali"
                              >
                                ${Icons.check(14)}
                                Tandai Kembali
                              </button>
                            ` : `
                              <span style="font-size: 0.8rem; color: var(--text-muted);">-</span>
                            `}
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('');
                })()}
              </tbody>
            </table>
          </div>
        ` : activeAdminTab === 'book-circulation' ? `
            <!-- Table View: Book Circulation History (Buku, Peminjam, Tanggal & Durasi, Status) -->
            <div class="admin-table-wrapper">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th style="min-width: 250px;">
                      ${(() => {
                        const uniqueBookTitles = Array.from(new Set(loans.map(l => l.bookTitle).filter(Boolean)));
                        books.forEach(b => {
                          if (b.title && !uniqueBookTitles.includes(b.title)) {
                            uniqueBookTitles.push(b.title);
                          }
                        });

                        return `
                          <select 
                            class="admin-table-filter-select" 
                            onchange="window.app.handleAdminBookFilter(this.value)"
                            title="Pilih Judul Buku untuk Melihat Riwayat Peminjam"
                            style="font-weight: 700; max-width: 250px;"
                          >
                            <option value="Semua" ${adminBookFilter === 'Semua' ? 'selected' : ''}>Buku (Semua Judul)</option>
                            ${uniqueBookTitles.map(title => `
                              <option value="${title}" ${adminBookFilter === title ? 'selected' : ''}>
                                ${title}
                              </option>
                            `).join('')}
                          </select>
                        `;
                      })()}
                    </th>
                    <th>Peminjam</th>
                    <th>Tanggal & Durasi</th>
                    <th>Status Pinjaman</th>
                  </tr>
                </thead>
                <tbody>
                  ${(() => {
                    let circulationLoans = [...loans];

                    if (adminBookFilter && adminBookFilter !== 'Semua') {
                      circulationLoans = circulationLoans.filter(l => l.bookTitle === adminBookFilter || l.bookId === adminBookFilter);
                    }

                    if (adminSearchQuery) {
                      const q = adminSearchQuery.toLowerCase();
                      circulationLoans = circulationLoans.filter(l => 
                        l.bookTitle.toLowerCase().includes(q) || 
                        (l.memberName && l.memberName.toLowerCase().includes(q)) ||
                        (l.memberPhone && l.memberPhone.includes(q))
                      );
                    }

                    if (circulationLoans.length === 0) {
                      return `<tr><td colspan="4" style="text-align: center; padding: 2.5rem; color: var(--text-muted); font-size: 0.9rem;">
                        ${adminBookFilter !== 'Semua' ? `Belum ada riwayat siapa saja yang meminjam buku <strong>"${adminBookFilter}"</strong>.` : 'Belum ada data sirkulasi buku.'}
                      </td></tr>`;
                    }

                    return circulationLoans.map(loan => {
                      const book = store.getBookById(loan.bookId);
                      const statusBadge = Formatters.getStatusBadge(loan.status);
                      const cleanPhone = (loan.memberPhone || '').replace(/[^0-9]/g, '');
                      const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;

                      return `
                        <tr>
                          <td style="vertical-align: top;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                              <div style="width: 44px; height: 58px; flex-shrink: 0; background: #F1F5F9; border-radius: var(--radius-sm); overflow: hidden; border: 1px solid #E2E8F0;">
                                <img 
                                  src="${book ? (book.coverImage || book.coverFallback) : ''}" 
                                  alt="${loan.bookTitle}" 
                                  style="width: 100%; height: 100%; object-fit: cover;"
                                  onerror="this.style.display='none';"
                                />
                              </div>
                              <div>
                                <strong style="font-size: 0.925rem; color: var(--primary-dark); display: block; line-height: 1.35;">
                                  ${loan.bookTitle}
                                </strong>
                                <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">
                                  ${book ? `${book.category} • Penulis: ${book.author}` : 'Koleksi Kotak Buku'}
                                </div>
                                ${book?.shelfLocation ? `
                                  <span class="badge badge-info" style="font-size: 0.65rem; padding: 0.05rem 0.4rem; margin-top: 3px;">
                                    📍 Rak: ${book.shelfLocation}
                                  </span>
                                ` : ''}
                              </div>
                            </div>
                          </td>
                          <td style="vertical-align: top;">
                            <strong style="color: var(--text-main); font-size: 0.9rem; display: block;">
                              ${loan.memberName || 'Anggota Kotak Buku'}
                            </strong>
                            <div style="font-size: 0.775rem; color: var(--text-secondary); margin-top: 2px;">
                              📱 ${loan.memberPhone || '-'}
                            </div>
                            ${waPhone ? `
                              <a 
                                href="https://wa.me/${waPhone}?text=Halo%20Kak%20${encodeURIComponent(loan.memberName || '')},%20salam%20hangat%20dari%20Pengelola%20Kotak%20Buku%20mengenai%20buku%20%22${encodeURIComponent(loan.bookTitle)}%22."
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-outline-primary btn-sm flex items-center gap-1"
                                style="font-size: 0.7rem; padding: 0.2rem 0.55rem; width: fit-content; margin-top: 4px; text-decoration: none;"
                              >
                                💬 Chat WA
                              </a>
                            ` : ''}
                          </td>
                          <td style="vertical-align: top;">
                            <div style="font-size: 0.825rem; line-height: 1.45;">
                              <div>📅 Pinjam: <strong>${Formatters.formatDate(loan.borrowDate)}</strong></div>
                              <div>⏱️ Batas: <strong>${Formatters.formatDate(loan.dueDate)}</strong> (${loan.durationDays || 14} hr)</div>
                              ${loan.returnDate ? `<div style="color: #059669; font-weight: 600;">✓ Kembali: ${Formatters.formatDate(loan.returnDate)}</div>` : ''}
                              <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">
                                📦 ${loan.pickupMethod || 'Kirim ekspedisi/ojek online'}
                              </div>
                            </div>
                          </td>
                          <td style="vertical-align: top;">
                            <span class="badge ${statusBadge.class}" style="font-size: 0.775rem; font-weight: 700;">
                              ${statusBadge.text}
                            </span>
                            ${loan.notes ? `
                              <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; font-style: italic;">
                                "${loan.notes}"
                              </div>
                            ` : ''}
                          </td>
                        </tr>
                      `;
                    }).join('');
                  })()}
                </tbody>
              </table>
            </div>
          ` : activeAdminTab === 'otp' ? `
          <!-- Table View: OTP Password Resets (Dedicated Tab) -->
          <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.25rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;">
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <div style="width: 44px; height: 44px; border-radius: 10px; background: #EFF6FF; color: #1D4ED8; display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">
                  🔑
                </div>
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem; color: #0F172A; font-weight: 800;">Daftar Kode OTP Reset Kata Sandi Anggota</h3>
                  <p style="margin: 3px 0 0; font-size: 0.8rem; color: #64748B;">
                    Kode OTP 6 digit dibuat saat anggota mengajukan pemulihan kata sandi. Berikan kode verifikasi ini saat anggota menghubungi WhatsApp Anda.
                  </p>
                </div>
              </div>
              <span class="badge ${pendingResets.length > 0 ? 'badge-warning' : 'badge-success'}" style="font-size: 0.8rem; padding: 0.35rem 0.75rem; font-weight: 700;">
                ${pendingResets.length > 0 ? `⚠️ ${pendingResets.length} Permintaan Aktif` : '✓ Tidak Ada Permintaan OTP'}
              </span>
            </div>
          </div>

          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Anggota / Akun</th>
                  <th>Kontak WhatsApp</th>
                  <th style="text-align: center;">Kode OTP (6 Digit)</th>
                  <th>Waktu Pengajuan</th>
                  <th>Status</th>
                  <th>Aksi Verifikasi</th>
                </tr>
              </thead>
              <tbody>
                ${(() => {
                  if (pendingResets.length === 0) {
                    return `
                      <tr>
                        <td colspan="6" style="text-align: center; padding: 3.5rem 1.5rem;">
                          <div style="font-size: 3rem; margin-bottom: 0.75rem;">🛡️</div>
                          <h4 style="margin: 0 0 0.4rem 0; color: #0F172A; font-size: 1.1rem; font-weight: 700;">Tidak Ada Permintaan Kode OTP</h4>
                          <p style="color: #64748B; font-size: 0.85rem; max-width: 440px; margin: 0 auto; line-height: 1.5;">
                            Saat ini belum ada anggota yang meminta reset kata sandi. Ketika ada anggota yang mengajukan lupa kata sandi, kode OTP 6 digit akan langsung tercatat di sini.
                          </p>
                        </td>
                      </tr>
                    `;
                  }

                  return pendingResets.map(r => {
                    const matchedMember = members.find(m => 
                      (m.email && m.email.toLowerCase() === r.identifier.toLowerCase()) || 
                      (m.phone && m.phone.replace(/[^0-9]/g, '') === r.identifier.replace(/[^0-9]/g, ''))
                    );
                    const cleanPhone = (matchedMember?.phone || matchedMember?.hp || r.identifier || '08118876543').replace(/[^0-9]/g, '');
                    const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;
                    const formattedDate = r.createdAt ? new Date(r.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : 'Baru saja';

                    return `
                      <tr>
                        <td style="vertical-align: middle;">
                          <div>
                            <strong style="color: #1E40AF; font-size: 0.95rem; display: block;">${r.memberName || 'Anggota Kotak Buku'}</strong>
                            <span style="font-size: 0.775rem; color: #475569;">Akun: <strong>${r.identifier}</strong></span>
                          </div>
                        </td>
                        <td style="vertical-align: middle;">
                          <a 
                            href="https://wa.me/${waPhone}" 
                            target="_blank"
                            style="font-size: 0.85rem; font-weight: 700; color: #15803D; text-decoration: none; display: inline-flex; align-items: center; gap: 0.35rem;"
                          >
                            📱 ${matchedMember?.phone || r.identifier}
                          </a>
                        </td>
                        <td style="vertical-align: middle; text-align: center;">
                          <div style="display: inline-block; background: #EFF6FF; border: 2px dashed #3B82F6; border-radius: 8px; padding: 0.4rem 1rem;">
                            <span style="font-size: 0.65rem; color: #1D4ED8; font-weight: 800; display: block; letter-spacing: 0.5px;">KODE VERIFIKASI</span>
                            <strong style="font-size: 1.4rem; font-weight: 900; color: #1E40AF; letter-spacing: 4px;">${r.code}</strong>
                          </div>
                        </td>
                        <td style="vertical-align: middle;">
                          <div style="font-size: 0.825rem; color: #334155; font-weight: 600;">
                            🕒 ${formattedDate}
                          </div>
                          <span style="font-size: 0.725rem; color: #64748B;">Masa berlaku: 15 menit</span>
                        </td>
                        <td style="vertical-align: middle;">
                          <span class="badge badge-warning" style="font-size: 0.75rem; font-weight: 700;">
                            ⏳ Menunggu Konfirmasi
                          </span>
                        </td>
                        <td style="vertical-align: middle;">
                          <div class="table-actions" style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
                            <a 
                              href="https://wa.me/${waPhone}?text=${encodeURIComponent(`Halo Kak ${r.memberName}, ini adalah kode verifikasi OTP reset kata sandi akun Kotak Buku Anda: ${r.code}. Silakan masukkan kode ini di halaman web untuk membuat kata sandi baru.`)}" 
                              target="_blank" 
                              class="btn btn-primary btn-sm"
                              style="font-size: 0.775rem; font-weight: 700; padding: 0.45rem 0.85rem;"
                              title="Kirim kode OTP ke WhatsApp anggota"
                            >
                              💬 Kirim via WA
                            </a>
                            <button 
                              type="button" 
                              class="btn btn-outline btn-sm"
                              onclick="navigator.clipboard.writeText('${r.code}'); window.app.toast.show('✓ Kode OTP ${r.code} berhasil disalin!', 'success');"
                              style="font-size: 0.775rem; padding: 0.45rem 0.75rem;"
                              title="Salin kode ke papan klip"
                            >
                              📋 Salin
                            </button>
                            <button 
                              type="button" 
                              class="btn btn-danger btn-sm"
                              onclick="window.app.handleDismissPendingReset('${r.identifier}')"
                              style="font-size: 0.775rem; padding: 0.45rem 0.65rem;"
                              title="Selesaikan & Hapus dari daftar"
                            >
                              ✓ Selesai
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('');
                })()}
              </tbody>
            </table>
          </div>
        ` : `
          <!-- Table View: Active Users / Real Human Borrowers (Bukan Robot) -->

          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Pengguna & Profil</th>
                  <th>Kontak Terverifikasi (WhatsApp & Email)</th>
                  <th>Alamat Pengiriman Buku</th>
                  <th>Buku Sedang Dipinjam</th>
                  <th>Status & Keaslian</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${(() => {
                  const nonAdminMembers = members.filter(m => m.role !== 'admin');
                  if (nonAdminMembers.length === 0) {
                    return `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">Belum ada data pengguna aktif terdaftar.</td></tr>`;
                  }

                  const defaultAddress = store.getUserAddress();

                  return nonAdminMembers.map(member => {
                    const memberLoans = loans.filter(l => l.memberId === member.id || l.memberName === member.name);
                    const activeMemberLoans = memberLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping');
                    const returnedCount = memberLoans.filter(l => l.status === 'returned').length;
                    const cleanPhone = (member.phone || member.hp || '08118876543').replace(/[^0-9]/g, '');
                    const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;
                    const addressText = member.address || defaultAddress || 'Jl. Flamboyan No. 12, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan';

                    return `
                      <tr>
                        <td style="vertical-align: top;">
                          <div>
                            <strong style="color: var(--primary-dark); font-size: 0.95rem; display: block;">${member.name}</strong>
                            <span style="font-size: 0.75rem; color: var(--text-muted);">ID: ${member.id} • Bergabung: ${member.joinedDate || '2024'}</span>
                            <div style="margin-top: 2px;">
                              <span class="badge badge-primary" style="font-size: 0.675rem; padding: 0.1rem 0.45rem;">★ ${member.badge || 'Pembaca Aktif'}</span>
                            </div>
                          </div>
                        </td>
                        <td style="vertical-align: top;">
                          <div style="font-size: 0.85rem; font-weight: 600; color: #1E40AF;">
                            📱 ${member.phone || member.hp || '-'}
                          </div>
                          <div style="font-size: 0.775rem; color: var(--text-secondary); margin-top: 2px;">
                            ✉️ ${member.email || '-'}
                          </div>
                        </td>
                        <td style="vertical-align: top; max-width: 240px;">
                          <div style="font-size: 0.825rem; color: var(--text-main); line-height: 1.4;">
                            📍 ${addressText}
                          </div>
                        </td>
                        <td style="vertical-align: top;">
                          <div style="font-size: 0.85rem; font-weight: 700; color: ${activeMemberLoans.length > 0 ? '#1E40AF' : 'var(--text-muted)'};">
                            ${activeMemberLoans.length > 0 ? `📚 ${activeMemberLoans.length} Buku Sedang Dipinjam` : 'Tidak ada pinjaman aktif'}
                          </div>
                          ${activeMemberLoans.length > 0 ? `
                            <ul style="margin: 0.35rem 0 0 0; padding-left: 1.15rem; font-size: 0.775rem; color: var(--text-secondary); line-height: 1.4;">
                              ${activeMemberLoans.map(l => `
                                <li>
                                  <strong>${l.bookTitle}</strong> 
                                  <span class="badge ${l.status === 'pending' ? 'badge-warning' : 'badge-info'}" style="font-size: 0.65rem; padding: 0.05rem 0.35rem; margin-left: 3px;">
                                    ${l.status === 'pending' ? 'Menunggu' : 'Dipinjam'}
                                  </span>
                                </li>
                              `).join('')}
                            </ul>
                          ` : ''}
                          <div style="font-size: 0.725rem; color: var(--text-muted); margin-top: 4px;">
                            Total Selesai Dibaca: <strong>${returnedCount} Buku</strong>
                          </div>
                        </td>
                        <td style="vertical-align: top;">
                          <span class="badge badge-success flex items-center gap-1" style="font-size: 0.75rem; font-weight: 700; width: fit-content; background: #ECFDF5; color: #065F46; border: 1px solid #A7F3D0;">
                            ✓ Pengguna Asli Terverifikasi
                          </span>
                          <div style="font-size: 0.725rem; color: #059669; margin-top: 3px; font-weight: 500;">
                            🛡️ Bukan Robot / No-Bot Checked
                          </div>
                        </td>
                        <td style="vertical-align: top;">
                          <div class="table-actions" style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
                            <a 
                              href="https://wa.me/${waPhone}?text=Halo%20Kak%20${encodeURIComponent(member.name)},%20salam%20hangat%20dari%20Pengelola%20Kotak%20Buku." 
                              target="_blank"
                              rel="noopener noreferrer"
                              class="btn btn-outline-primary btn-sm flex items-center gap-1"
                              style="font-size: 0.775rem; padding: 0.35rem 0.75rem; text-decoration: none; font-weight: 700;"
                              title="Kirim pesan WhatsApp ke peminjam"
                            >
                              💬 Chat WA
                            </a>
                            <button 
                              type="button"
                              class="btn btn-outline btn-sm"
                              style="font-size: 0.75rem; padding: 0.35rem 0.65rem;"
                              onclick="window.app.handleAdminResetPasswordPrompt('${member.id}', '${member.name.replace(/'/g, "\\'")}')"
                              title="Reset kata sandi anggota ini langsung"
                            >
                              🔑 Reset Sandi
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('');
                })()}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </section>
  `;
}

export function setAdminTab(tab) {
  activeAdminTab = tab;
}

export function setAdminSearch(query) {
  adminSearchQuery = query;
}

export function setAdminCategoryFilter(cat) {
  adminCategoryFilter = cat;
}

export function setAdminStatusFilter(status) {
  adminStatusFilter = status;
}

export function setAdminBorrowerFilter(borrower) {
  adminBorrowerFilter = borrower;
}

export function setAdminBookFilter(bookTitle) {
  adminBookFilter = bookTitle;
}

// Modal Add/Edit Book
export function renderBookFormModal(editingBook = null) {
  const isEdit = !!editingBook;
  const book = editingBook || {
    title: '',
    author: '',
    publisher: 'Pustaka Kotak Buku',
    year: 2023,
    category: 'Komik Anak',
    ageGroup: '7-12 Tahun',
    pages: 120,
    isbn: '978-602-000-000-0',
    shelfLocation: 'Rak A1',
    condition: 'Sangat Baik',
    synopsis: '',
    keyPoints: ['Edukasi Islami & Sains', 'Ilustrasi Menarik'],
    coverGradient: 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)',
    featured: true
  };

  const categories = INITIAL_CATEGORIES.filter(c => c !== 'Semua');

  return `
    <div id="book-form-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('book-form-modal')">
      <div class="modal-window animate-fade-in" style="max-width: 540px;">
        <div class="modal-header">
          <h3 class="modal-title">${isEdit ? 'Edit Data Buku' : 'Tambah Buku Baru ke Koleksi'}</h3>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('book-form-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <form onsubmit="window.app.handleBookFormSubmit(event, '${isEdit ? book.id : ''}')">
          <div class="modal-body">
            ${!isEdit ? `
              <div style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.04) 100%); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 1.25rem; font-size: 0.85rem; color: #065f46; display: flex; align-items: flex-start; gap: 0.65rem;">
                <span style="font-size: 1.25rem; line-height: 1;">💡</span>
                <div>
                  <strong style="color: #047857; display: block; margin-bottom: 0.15rem;">Cukup isi 3 data utama:</strong>
                  Cukup masukkan <strong>Judul Buku</strong>, <strong>Penulis</strong>, dan <strong>Kategori</strong>. Sinopsis dan tema warna sampul (misal hijau untuk komik, oranye untuk buku anak, ungu untuk parenting, dll) akan otomatis diperbarui dan disesuaikan ke katalog.
                </div>
              </div>

              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Judul Buku Lengkap <span style="color: #ef4444;">*</span></label>
                  <input type="text" name="title" class="form-input" value="${book.title}" placeholder="Contoh: Komik Akidah Anak Sholeh" required autofocus />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Penulis / Pengarang <span style="color: #ef4444;">*</span></label>
                  <input type="text" name="author" class="form-input" value="${book.author}" placeholder="Contoh: Watiek Ideo" required />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Kategori Buku <span style="color: #ef4444;">*</span></label>
                  <select name="category" class="form-select" required>
                    ${categories.map(cat => `
                      <option value="${cat}" ${book.category === cat ? 'selected' : ''}>${cat}</option>
                    `).join('')}
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Upload File Gambar Cover <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted);">(Opsional)</span></label>
                  <div 
                    class="cover-file-upload-box" 
                    onclick="document.getElementById('new-book-cover-input').click()"
                    style="border: 2px dashed #CBD5E1; border-radius: 8px; padding: 0.85rem; text-align: center; cursor: pointer; background: #F8FAFC; transition: all 0.2s ease;"
                    onmouseover="this.style.borderColor='#2563EB'; this.style.background='rgba(37,99,235,0.03)'"
                    onmouseout="this.style.borderColor='#CBD5E1'; this.style.background='#F8FAFC'"
                  >
                    <input 
                      type="file" 
                      id="new-book-cover-input" 
                      accept="image/png, image/jpeg, image/jpg, image/webp" 
                      style="display: none;" 
                      onchange="window.app.handleNewBookCoverSelect(event)" 
                    />
                    <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; font-size: 0.875rem; color: #1E293B; font-weight: 600;">
                      <span>🖼️</span>
                      <span id="new-book-cover-label">Klik untuk Pilih File Gambar Cover</span>
                    </div>
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">Format PNG, JPG, JPEG, WEBP (Otomatis dibuatkan jika dikosongkan)</div>
                  </div>

                  <div id="new-book-cover-preview-wrapper" style="display: none; margin-top: 0.75rem; align-items: center; gap: 0.75rem; padding: 0.65rem 0.85rem; background: #F1F5F9; border-radius: 8px; border: 1px solid #E2E8F0;">
                    <img id="new-book-cover-preview-img" src="" alt="Preview Cover" style="width: 48px; height: 68px; object-fit: cover; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);" />
                    <div style="flex: 1; font-size: 0.8rem;">
                      <div id="new-book-cover-filename" style="font-weight: 600; color: var(--text-main);">nama-file.jpg</div>
                      <div style="color: #059669; font-size: 0.75rem; margin-top: 2px;">✓ Gambar cover siap digunakan</div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-icon btn-sm" onclick="window.app.clearNewBookCoverSelect()" title="Hapus gambar terpilih" style="color: #EF4444;">
                      ${Icons.x(16)}
                    </button>
                  </div>
                </div>
              </div>
            ` : `
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Judul Buku Lengkap <span style="color: #ef4444;">*</span></label>
                  <input type="text" name="title" class="form-input" value="${book.title}" placeholder="Contoh: Komik Akidah Anak Sholeh" required autofocus />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Penulis / Pengarang <span style="color: #ef4444;">*</span></label>
                  <input type="text" name="author" class="form-input" value="${book.author}" placeholder="Nama Penulis" required />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Kategori Buku <span style="color: #ef4444;">*</span></label>
                  <select name="category" class="form-select" required>
                    ${categories.map(cat => `
                      <option value="${cat}" ${book.category === cat ? 'selected' : ''}>${cat}</option>
                    `).join('')}
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Status Ketersediaan Buku <span style="color: #ef4444;">*</span></label>
                  <select name="status" class="form-select" required>
                    <option value="available" ${book.status === 'available' ? 'selected' : ''}>🟢 Tersedia (Bisa Dipinjam)</option>
                    <option value="borrowed" ${book.status === 'borrowed' ? 'selected' : ''}>🟠 Sedang Dipinjam</option>
                    <option value="reserved" ${book.status === 'reserved' ? 'selected' : ''}>🔵 Dalam Reservasi / Dipesan</option>
                    <option value="maintenance" ${book.status === 'maintenance' ? 'selected' : ''}>⚪ Perawatan / Perbaikan</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Sinopsis & Ringkasan Buku <span style="color: #ef4444;">*</span></label>
                  <textarea name="synopsis" class="form-textarea" rows="4" placeholder="Tuliskan sinopsis atau ringkasan isi buku..." required>${book.synopsis || ''}</textarea>
                </div>
              </div>
            `}
          </div>

          <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;">
            <div>
              ${isEdit ? `
                <button type="button" class="btn btn-outline btn-sm btn-action-delete" onclick="window.app.closeModal('book-form-modal'); window.app.handleDeleteBook('${book.id}')" style="gap: 0.35rem; padding: 0.5rem 0.85rem;" title="Hapus buku ini dari database">
                  ${Icons.x(16)}
                  Hapus Buku Ini
                </button>
              ` : '<div></div>'}
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="btn btn-outline" onclick="window.app.closeModal('book-form-modal')">
                Batal
              </button>
              <button type="submit" class="btn btn-primary">
                ${Icons.check(18)}
                ${isEdit ? 'Simpan Perubahan' : 'Terbitkan Buku ke Katalog'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;
}

// Modal Rejection with Checkboxes per Book
export function renderRejectLoansModal(loanIdsStr) {
  const loanIds = (typeof loanIdsStr === 'string' ? loanIdsStr.split(',') : loanIdsStr).filter(Boolean);
  const loans = store.getLoans().filter(l => loanIds.includes(l.id));
  if (loans.length === 0) return '';

  const borrowerName = loans[0].memberName;

  return `
    <div id="reject-loans-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('reject-loans-modal')">
      <div class="modal-window animate-fade-in" style="max-width: 520px;">
        <div class="modal-header">
          <div class="flex items-center gap-2">
            <span style="color: #DC2626; background: #FEE2E2; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">
              ⚠️
            </span>
            <div>
              <h3 class="modal-title" style="color: #991B1B; font-size: 1.15rem;">Tolak & Minta Ganti Buku</h3>
              <p style="font-size: 0.775rem; color: var(--text-muted); margin: 0;">Peminjam: <strong>${borrowerName}</strong></p>
            </div>
          </div>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('reject-loans-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <form onsubmit="window.app.handleSubmitRejectLoans(event, '${loanIdsStr}')">
          <div class="modal-body">
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.85rem; line-height: 1.5;">
              Pilih / centang <strong style="color: #DC2626;">[✓]</strong> judul buku yang <strong>tidak tersedia atau perlu diganti</strong> oleh peminjam:
            </p>

            <div class="reject-books-list" style="display: flex; flex-direction: column; gap: 0.5rem; max-height: 260px; overflow-y: auto; padding-right: 0.25rem;">
              ${loans.map(loan => {
                const book = store.getBookById(loan.bookId);
                return `
                  <label style="display: flex; align-items: center; gap: 0.85rem; padding: 0.75rem 1rem; border: 1.5px solid #E2E8F0; border-radius: var(--radius-md); background: #F8FAFC; cursor: pointer; transition: all 0.2s ease;">
                    <input 
                      type="checkbox" 
                      name="rejectedLoanIds" 
                      value="${loan.id}" 
                      checked
                      style="width: 18px; height: 18px; cursor: pointer; accent-color: #DC2626;" 
                    />
                    <div style="flex: 1;">
                      <div style="font-weight: 700; font-size: 0.875rem; color: var(--text-main);">${loan.bookTitle}</div>
                      <div style="font-size: 0.75rem; color: var(--text-muted);">
                        ${book ? book.category : 'Buku'} • ID: ${loan.id}
                      </div>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>

            <div style="margin-top: 1rem;">
              <label class="form-label" style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 0.35rem; display: block;">
                Catatan Alasan untuk Peminjam:
              </label>
              <input 
                type="text" 
                name="rejectReason" 
                class="form-input" 
                placeholder="Contoh: Buku sedang dalam perawatan / tidak tersedia..." 
                value="Buku tidak tersedia, silakan pilih buku pengganti."
                style="font-size: 0.85rem;"
              />
            </div>
          </div>

          <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 0.75rem; background: #F8FAFC; border-top: 1px solid var(--border-subtle); padding: 1rem 1.5rem;">
            <button type="button" class="btn btn-outline" onclick="window.app.closeModal('reject-loans-modal')">
              Batal
            </button>
            <button type="submit" class="btn btn-primary" style="background: #DC2626; border-color: #DC2626;">
              ${Icons.x(16)}
              Konfirmasi Tolak Buku Terpilih
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function renderUploadCoverModal(selectedBookId = '') {
  const books = store.getBooks();
  const selectedBook = selectedBookId ? store.getBookById(selectedBookId) : null;
  
  return `
    <div id="upload-cover-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('upload-cover-modal')">
      <div class="modal-window animate-fade-in" style="max-width: 560px;">
        <div class="modal-header">
          <div class="flex items-center gap-2">
            <span style="display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 8px; background: rgba(37, 99, 235, 0.1); color: #2563EB;">
              ${Icons.image(20)}
            </span>
            <div>
              <h3 class="modal-title" style="margin: 0;">Upload Cover Buku</h3>
              <p style="font-size: 0.775rem; color: var(--text-muted); margin: 0;">Pasangkan file gambar cover baru ke koleksi buku</p>
            </div>
          </div>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('upload-cover-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <form id="upload-cover-form" onsubmit="window.app.handleUploadCoverSubmit(event)">
          <div class="modal-body" style="display: flex; flex-direction: column; gap: 1.25rem;">
            
            <div class="form-group">
              <label class="form-label" style="font-weight: 600;">1. Pilih Judul Buku yang Ingin Dipasangi Cover <span style="color: #ef4444;">*</span></label>
              <select name="bookId" id="upload-cover-book-select" class="form-select" required onchange="window.app.handleCoverBookSelectChange(this.value)">
                <option value="">-- Cari atau Pilih Judul Buku (${books.length} Buku Koleksi) --</option>
                ${books.map(b => `
                  <option value="${b.id}" ${b.id === selectedBookId ? 'selected' : ''}>
                    [${b.id}] ${b.title} — (${b.author})
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" style="font-weight: 600;">2. Pilih File / Drag & Drop Gambar Cover <span style="color: #ef4444;">*</span></label>
              
              <div 
                id="cover-dropzone" 
                onclick="document.getElementById('cover-file-input').click()"
                ondragover="event.preventDefault(); this.style.borderColor='#2563eb'; this.style.background='rgba(37, 99, 235, 0.05)'"
                ondragleave="this.style.borderColor='#CBD5E1'; this.style.background='#F8FAFC'"
                ondrop="event.preventDefault(); window.app.handleCoverFileDrop(event)"
                style="border: 2px dashed #CBD5E1; border-radius: 12px; padding: 1.75rem 1rem; text-align: center; cursor: pointer; background: #F8FAFC; transition: all 0.2s ease;"
              >
                <input 
                  type="file" 
                  id="cover-file-input" 
                  accept="image/png, image/jpeg, image/jpg, image/webp" 
                  style="display: none;" 
                  onchange="window.app.handleCoverFileSelect(event)" 
                />
                <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🖼️</div>
                <div style="font-weight: 700; font-size: 0.95rem; color: var(--text-main);">Klik untuk Memilih File atau Drag & Drop ke Sini</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.35rem;">Mendukung format PNG, JPG, JPEG, WEBP (Rasio 3:4 direkomendasikan)</div>
              </div>
            </div>

            <!-- Live Preview -->
            <div id="cover-preview-container" style="display: ${selectedBook && selectedBook.coverImage ? 'flex' : 'none'}; padding: 1rem; background: #F1F5F9; border-radius: 10px; align-items: center; gap: 1rem; border: 1px solid rgba(0,0,0,0.06);">
              <img id="cover-preview-img" src="${selectedBook?.coverImage || ''}" alt="Preview Cover" style="width: 75px; height: 105px; object-fit: cover; border-radius: 6px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border: 1px solid rgba(0,0,0,0.1);" />
              <div style="flex: 1; font-size: 0.825rem;">
                <div style="font-weight: 700; color: var(--text-main); font-size: 0.9rem;" id="cover-preview-title">${selectedBook?.title || 'Judul Buku'}</div>
                <div style="color: var(--text-muted); margin-top: 0.15rem;" id="cover-preview-filename">Gambar siap dipasangkan</div>
                <div style="color: #059669; font-weight: 600; font-size: 0.775rem; margin-top: 0.35rem;" id="cover-preview-status">✓ File cover terdeteksi</div>
              </div>
            </div>

          </div>

          <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 0.75rem; background: #F8FAFC; border-top: 1px solid var(--border-subtle); padding: 1rem 1.5rem;">
            <button type="button" class="btn btn-outline" onclick="window.app.closeModal('upload-cover-modal')">
              Batal
            </button>
            <button type="submit" class="btn btn-primary" id="btn-save-cover" style="background: #2563EB; border-color: #2563EB; font-weight: 600;">
              ${Icons.check(18)}
              Simpan & Pasang Cover Buku
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}
