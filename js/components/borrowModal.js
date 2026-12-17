// Borrow / Loan Request Modal Component (Max 6 Books Limit Enforced)
import { Icons } from '../utils/svgIcons.js';
import { Formatters } from '../utils/formatters.js';
import { store } from '../store.js';
import { toast } from './toast.js';

let selectedDuration = 14;

export function renderBorrowModal(book) {
  if (!book) return '';
  const user = store.getCurrentUser();

  const activeLoans = user ? store.getLoansByMember(user.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping') : [];
  const isLimitReached = activeLoans.length >= 6;

  const today = new Date();
  const returnDate = new Date();
  returnDate.setDate(today.getDate() + selectedDuration);

  return `
    <div id="borrow-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('borrow-modal')">
      <div class="modal-window borrow-modal-window animate-fade-in">
        <div class="modal-header">
          <div class="flex items-center gap-2">
            <h3 class="modal-title">Formulir Peminjaman Buku</h3>
            ${user ? `
              <span class="badge ${isLimitReached ? 'badge-danger' : 'badge-primary'}">
                Kuota: ${activeLoans.length} / 6 Buku
              </span>
            ` : ''}
          </div>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('borrow-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <form id="borrow-form" onsubmit="window.app.handleBorrowSubmit(event, '${book.id}')">
          <div class="modal-body">
            <!-- Book mini summary -->
            <div class="borrow-book-summary-card">
              <div class="borrow-book-mini-cover" style="background: ${book.coverGradient};">
                ${book.category}
              </div>
              <div class="borrow-book-summary-info">
                <h4 class="borrow-book-title">${book.title}</h4>
                <p class="borrow-book-author">Penulis: ${book.author}</p>
                <span class="badge badge-success" style="margin-top: 0.25rem;">${book.condition || 'Sangat Baik'}</span>
              </div>
            </div>

            ${!user ? `
              <div style="background: #FEF3C7; border: 1px solid #FDE68A; padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.25rem; color: #92400E; font-size: 0.9rem;">
                <strong>Perhatian:</strong> Anda belum masuk sebagai anggota. Silakan login terlebih dahulu untuk meminjam buku.
                <div style="margin-top: 0.5rem;">
                  <button type="button" class="btn btn-primary btn-sm" onclick="window.app.openAuthModal('login')">
                    Login / Daftar Sekarang
                  </button>
                </div>
              </div>
            ` : (isLimitReached ? `
              <div style="background: #FEF2F2; border: 1px solid #FECACA; padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.25rem; color: #991B1B; font-size: 0.9rem;">
                <strong>⚠️ Batas Maksimal Tercapai (Maksimal 6 Buku):</strong> Anda saat ini sedang meminjam/mengajukan <strong>${activeLoans.length} buku</strong>. Untuk meminjam buku ini, silakan kembalikan salah satu buku yang sedang dipinjam terlebih dahulu.
              </div>
            ` : `
              <div class="form-group">
                <div class="flex justify-between items-center" style="margin-bottom: 0.35rem;">
                  <label class="form-label" style="margin-bottom: 0;">Nama Peminjam</label>
                  <span style="font-size: 0.8rem; color: var(--text-muted);">Sisa Kuota: <strong>${6 - activeLoans.length} Buku</strong></span>
                </div>
                <input type="text" class="form-input" value="${user.name} (${user.phone})" disabled style="background-color: var(--bg-surface-subtle);" />
              </div>
            `)}

            <!-- Duration selection -->
            <div class="form-group">
              <label class="form-label">Durasi Peminjaman</label>
              <div class="duration-selector-row">
                <div class="duration-chip ${selectedDuration === 7 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(7)">
                  <span class="duration-chip-days">7 Hari</span>
                  <span class="duration-chip-label">Baca Cepat</span>
                </div>
                <div class="duration-chip ${selectedDuration === 14 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(14)">
                  <span class="duration-chip-days">14 Hari</span>
                  <span class="duration-chip-label">Standar (2 Pekan)</span>
                </div>
                <div class="duration-chip ${selectedDuration === 21 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(21)">
                  <span class="duration-chip-days">21 Hari</span>
                  <span class="duration-chip-label">Maksimal (3 Pekan)</span>
                </div>
              </div>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.35rem;">
                Perkiraan tanggal pengembalian: <strong>${Formatters.formatDate(returnDate.toISOString())}</strong>
              </p>
            </div>

            <!-- Pickup Method -->
            <div class="form-group">
              <label class="form-label">Metode Pengambilan Buku</label>
              <select name="pickupMethod" class="form-select" required ${isLimitReached || !user ? 'disabled' : ''}>
                <option value="Ambil di Rumah (Kotak Buku)">Ambil di Tempat / Rumah Kotak Buku</option>
                <option value="Estafet / Ketemu Langsung">Estafet Komunitas / Ketemu Langsung</option>
                <option value="Kirim Ekspedisi / Ojek Online">Kirim Ekspedisi / Ojek Online (Ongkir ditanggung peminjam)</option>
              </select>
            </div>

            <!-- Notes -->
            <div class="form-group">
              <label class="form-label">Catatan untuk Pemilik Buku (Opsional)</label>
              <textarea name="notes" class="form-textarea" placeholder="Contoh: Saya ambil buku sore hari sepulang kerja ya..." ${isLimitReached || !user ? 'disabled' : ''}></textarea>
            </div>

            <!-- Community borrowing ethics terms -->
            <div class="borrow-terms-box">
              <strong>📖 Adab Peminjaman Kotak Buku:</strong>
              <ul style="margin-top: 0.35rem; padding-left: 1.25rem;">
                <li>Peminjaman buku bersifat <strong>GRATIS</strong> (Maksimal 6 buku per anggota).</li>
                <li>Harap menjaga kebersihan buku (jangan dicoret atau dilipat ujungnya).</li>
                <li>Kembalikan tepat waktu agar sahabat pembaca lain dapat ikut menikmati.</li>
              </ul>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-outline" onclick="window.app.closeModal('borrow-modal')">
              Batal
            </button>
            <button type="submit" class="btn btn-primary" ${!user || isLimitReached ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
              ${Icons.check(18)}
              ${isLimitReached ? 'Batas Maksimal 6 Buku Tercapai' : 'Konfirmasi Pinjam Buku'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}
