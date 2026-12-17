// Book Detail Modal Component
import { Icons } from '../utils/svgIcons.js';
import { Formatters } from '../utils/formatters.js';
import { store } from '../store.js';
import { generateRealSynopsis } from '../data.js';

export function renderBookDetailModal(book) {
  if (!book) return '';

  const isWishlisted = store.isInWishlist(book.id);
  const statusInfo = Formatters.getStatusBadge(book.status);
  const realSynopsis = generateRealSynopsis(book.title, book.author, book.category);

  return `
    <div id="book-detail-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('book-detail-modal')">
      <div class="modal-window book-detail-modal-window animate-fade-in">
        <div class="modal-header">
          <div class="flex items-center gap-2">
            <span class="badge badge-primary">${book.category}</span>
            ${book.featured ? `<span class="badge badge-warning">★ Koleksi Pilihan</span>` : ''}
          </div>
          <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('book-detail-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <div class="modal-body">
          <div class="book-detail-layout">
            <!-- Left Column: Cover -->
            <div class="detail-cover-column">
              <div class="detail-cover-box" style="border: 2px solid ${Formatters.getCategoryTheme(book.category).border}; background: #F8FAFC; overflow: hidden; border-radius: var(--radius-md); box-shadow: var(--shadow-book);">
                <img 
                  src="${book.coverImage}" 
                  alt="${book.title}" 
                  class="detail-cover-img" 
                  style="width: 100%; height: 100%; object-fit: cover; display: block;"
                  onerror="this.onerror=null; this.src='${book.coverFallback || book.coverImage}';"
                />
              </div>
            </div>

            <!-- Right Column: Info, Synopsis & Loan Actions -->
            <div class="detail-info-column">
              <h2 class="detail-book-title">${book.title}</h2>
              <p class="detail-book-author">Oleh <strong>${book.author}</strong></p>

              <!-- Status Banner -->
              <div class="detail-status-banner status-${book.status}">
                <div class="flex items-center gap-2">
                  ${book.status === 'available' ? Icons.check(20) : Icons.clock(20)}
                  <div>
                    <strong>${statusInfo.text}</strong>
                    <div style="font-size: 0.8rem; opacity: 0.9;">
                      ${book.status === 'available' 
                        ? 'Buku siap dipinjam hari ini untuk anggota Kotak Buku.' 
                        : (book.currentBorrower 
                            ? `Dipinjam oleh ${book.currentBorrower} • Kembali sekitar ${Formatters.formatDate(book.dueDate)}` 
                            : 'Sedang dalam antrean reservasi')}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Synopsis -->
              <div class="detail-synopsis-box">
                <h4 class="detail-section-heading">
                  ${Icons.bookOpen(18)}
                  Sinopsis & Gambaran Buku
                </h4>
                <p class="synopsis-text">${realSynopsis}</p>
              </div>

              <!-- Action Footer in Modal -->
              <div class="detail-cta-bar" style="margin-top: 1.5rem;">
                <button 
                  class="btn btn-outline btn-icon"
                  onclick="window.app.toggleWishlist('${book.id}')"
                  title="Simpan ke favorit"
                >
                  ${Icons.heart(20, isWishlisted)}
                </button>

                ${book.status === 'available' ? `
                  <button 
                    class="btn btn-primary btn-lg flex-1"
                    onclick="window.app.closeModal('book-detail-modal'); window.app.openBorrowModal('${book.id}')"
                  >
                    Pinjam Buku
                  </button>
                ` : `
                  <button 
                    class="btn btn-outline btn-lg flex-1"
                    disabled
                    style="opacity: 0.7; cursor: not-allowed;"
                  >
                    ${book.status === 'borrowed' ? 'Sedang Dipinjam Anggota Lain' : 'Sedang Dalam Reservasi'}
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
