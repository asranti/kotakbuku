// Book Card Component - Clean Minimalist Style (Matching Category Outline & Cover Image)
import { Icons } from '../utils/svgIcons.js';
import { Formatters } from '../utils/formatters.js';
import { store } from '../store.js';

export function renderBookCard(book) {
  const isWishlisted = store.isInWishlist(book.id);
  const statusInfo = Formatters.getStatusBadge(book.status);
  const theme = Formatters.getCategoryTheme(book.category);

  return `
    <article 
      class="book-card animate-fade-in" 
      data-book-id="${book.id}"
      style="border-color: ${theme.border}; background-color: #FFFFFF;"
    >
      <!-- Clickable Cover to View Detail -->
      <div 
        class="book-cover-wrapper" 
        onclick="window.app.openBookDetail('${book.id}')" 
        title="Klik untuk melihat detail buku"
        style="border-color: ${theme.border};"
      >
        <img 
          src="${book.coverImage || ''}" 
          alt="${book.title}" 
          class="book-cover-img" 
          loading="lazy" 
        />

        ${(book.raw_id && book.raw_id > 1000000) ? `
          <div class="cover-header" style="position: absolute; top: 10px; left: 10px; z-index: 4;">
            <span class="badge badge-success" style="font-size: 0.65rem; padding: 0.15rem 0.5rem; box-shadow: 0 2px 6px rgba(0,0,0,0.3); background: #059669; color: #FFFFFF;">✨ Baru Ditambahkan</span>
          </div>
        ` : (book.featured ? `
          <div class="cover-header" style="position: absolute; top: 10px; left: 10px; z-index: 4;">
            <span class="badge badge-warning" style="font-size: 0.65rem; padding: 0.15rem 0.5rem; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">★ Pilihan</span>
          </div>
        ` : '')}

        <button 
          type="button" 
          class="wishlist-btn ${isWishlisted ? 'active' : ''}" 
          title="${isWishlisted ? 'Hapus dari Wishlist' : 'Simpan ke Wishlist'}"
          onclick="event.stopPropagation(); window.app.toggleWishlist('${book.id}')"
        >
          ${Icons.heart(16, isWishlisted)}
        </button>
      </div>

      <div class="book-info">
        <span class="book-category-tag">
          ${book.category}
        </span>
        <h4 class="book-title-heading" onclick="window.app.openBookDetail('${book.id}')" style="cursor: pointer;" title="Klik untuk melihat detail buku">
          ${book.title}
        </h4>
        <p class="book-author-text">${book.author}</p>

        <!-- Single Row: Status Badge on Left, Action Button on Right -->
        <div class="book-card-bottom-row">
          <span class="badge ${statusInfo.class}">
            ${statusInfo.text}
          </span>

          ${book.status === 'available' ? `
            <button 
              class="btn btn-primary btn-sm"
              onclick="window.app.openBorrowModal('${book.id}')"
            >
              Pinjam
            </button>
          ` : ''}
        </div>
      </div>
    </article>
  `;
}
