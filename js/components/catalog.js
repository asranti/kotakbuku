// Catalog & Exploration Component
import { Icons } from '../utils/svgIcons.js';
import { INITIAL_CATEGORIES } from '../data.js';
import { store } from '../store.js';
import { renderBookCard } from './bookCard.js';

let selectedCategory = 'Semua';
let catalogSearchQuery = '';
let selectedStatus = 'all'; // 'all', 'available', 'borrowed'
let sortBy = 'popular'; // 'popular', 'rating', 'title', 'newest'

export function setCatalogFilter({ category, search, status, sort }) {
  if (category !== undefined) selectedCategory = category;
  if (search !== undefined) catalogSearchQuery = search;
  if (status !== undefined) selectedStatus = status;
  if (sort !== undefined) sortBy = sort;

  const container = document.getElementById('catalog-books-grid');
  const countBadge = document.getElementById('catalog-count-badge');
  if (container) {
    const { html, count } = getFilteredBooksHTML();
    container.innerHTML = html;
    if (countBadge) countBadge.textContent = `${count} Judul Ditemukan`;
  }

  // Sync category dropdown if changed externally
  const categorySelect = document.querySelector('.category-filter-select');
  if (categorySelect && category !== undefined) {
    categorySelect.value = category;
  }
}

function getFilteredBooksHTML() {
  let books = store.getBooks();

  // Category filter
  if (selectedCategory && selectedCategory !== 'Semua') {
    books = books.filter(b => b.category === selectedCategory);
  }

  // Status filter
  if (selectedStatus === 'available') {
    books = books.filter(b => b.status === 'available');
  } else if (selectedStatus === 'borrowed') {
    books = books.filter(b => b.status === 'borrowed' || b.status === 'reserved');
  }

  // Search filter
  if (catalogSearchQuery.trim()) {
    const q = catalogSearchQuery.toLowerCase().trim();
    books = books.filter(b => 
      (b.title || '').toLowerCase().includes(q) ||
      (b.author || '').toLowerCase().includes(q) ||
      (b.publisher || '').toLowerCase().includes(q) ||
      (b.tags && b.tags.some(t => (t || '').toLowerCase().includes(q)))
    );
  }

  // Sorting
  books.sort((a, b) => {
    // Newly added books (timestamp ID) always appear at the very top
    const aIsNew = (a.raw_id && a.raw_id > 1000000) ? 1 : 0;
    const bIsNew = (b.raw_id && b.raw_id > 1000000) ? 1 : 0;
    if (aIsNew !== bIsNew) return bIsNew - aIsNew;

    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    if (sortBy === 'newest') return (b.year || 0) - (a.year || 0);
    return (b.borrowCount || 0) - (a.borrowCount || 0); // popular default
  });

  if (books.length === 0) {
    return {
      count: 0,
      html: `
        <div class="catalog-empty-state animate-fade-in">
          <div class="empty-state-icon">${Icons.search(32)}</div>
          <h3>Tidak Menemukan Buku yang Dicari</h3>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Coba gunakan kata kunci lain atau pilih kategori "Semua Kategori" untuk melihat seluruh koleksi.
          </p>
          <button class="btn btn-outline-primary" onclick="window.app.resetCatalogFilters()">
            ${Icons.refresh(16)}
            Reset Pencarian & Filter
          </button>
        </div>
      `
    };
  }

  return {
    count: books.length,
    html: books.map(book => renderBookCard(book)).join('')
  };
}

export function renderCatalog() {
  const { html, count } = getFilteredBooksHTML();

  return `
    <section id="catalog-section" class="catalog-section container">
      <!-- Toolbar & Filter Area -->
      <div class="catalog-toolbar">
        <div class="search-filter-row">
          <!-- Live Search Bar -->
          <div class="catalog-search-box">
            <span class="catalog-search-icon">${Icons.search(18)}</span>
            <input 
              type="text" 
              class="catalog-search-input" 
              placeholder="Cari judul, penulis, tema (misal: Plants vs Zombies, Tere Liye, Fiqih)..." 
              value="${catalogSearchQuery}"
              oninput="window.app.handleCatalogSearch(this.value)"
            />
          </div>

          <!-- Filters: Category Dropdown, Status, & Sorting -->
          <div class="filter-toggles-group">
            <!-- Category Dropdown -->
            <select class="catalog-select-dropdown category-filter-select" onchange="window.app.handleCategorySelect(this.value)">
              <option value="Semua" ${selectedCategory === 'Semua' ? 'selected' : ''}>Semua Kategori</option>
              ${INITIAL_CATEGORIES.filter(c => c !== 'Semua').map(cat => `
                <option value="${cat}" ${selectedCategory === cat ? 'selected' : ''}>${cat}</option>
              `).join('')}
            </select>

            <select class="catalog-select-dropdown status-filter-select" onchange="window.app.handleStatusFilter(this.value)">
              <option value="all" ${selectedStatus === 'all' ? 'selected' : ''}>Semua Status</option>
              <option value="available" ${selectedStatus === 'available' ? 'selected' : ''}>Hanya yang Tersedia</option>
              <option value="borrowed" ${selectedStatus === 'borrowed' ? 'selected' : ''}>Sedang Dipinjam</option>
            </select>

            <select class="catalog-select-dropdown sort-select" onchange="window.app.handleSortChange(this.value)">
              <option value="popular" ${sortBy === 'popular' ? 'selected' : ''}>Paling Banyak Dipinjam</option>
              <option value="title" ${sortBy === 'title' ? 'selected' : ''}>Judul (A - Z)</option>
              <option value="newest" ${sortBy === 'newest' ? 'selected' : ''}>Terbitan Terbaru</option>
            </select>
          </div>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <span id="catalog-count-badge" style="font-size: 0.875rem; font-weight: 700; color: #1A5493;">
          ${count} Judul Ditemukan
        </span>
      </div>

      <!-- Books Grid -->
      <div id="catalog-books-grid" class="books-grid">
        ${html}
      </div>
    </section>
  `;
}
