// Navbar Component - Classic Clean Style with "Cara Peminjaman"
import { store } from '../store.js';

export function renderNavbar(activePage = 'home') {
  const user = store.getCurrentUser();
  const isAdmin = user && (user.role === 'admin' || user.type === 'admin');

  return `
    <header class="navbar">
      <div class="navbar-container">
        <!-- Logo / Brand -->
        <a href="#" class="navbar-brand-simple" onclick="event.preventDefault(); window.app.navigateTo('home')">
          <span>Kotak Buku</span>
        </a>

        <!-- Classic Horizontal Nav Links with Cara Peminjaman -->
        <ul class="navbar-nav">
          <li>
            <button class="nav-item-link ${activePage === 'home' ? 'active' : ''}" onclick="window.app.navigateTo('home')">
              Beranda
            </button>
          </li>
          <li>
            <button class="nav-item-link ${activePage === 'about' ? 'active' : ''}" onclick="window.app.navigateTo('about')">
              Cara Peminjaman
            </button>
          </li>
          <li>
            <button class="nav-item-link ${activePage === 'catalog' ? 'active' : ''}" onclick="window.app.navigateTo('catalog')">
              Koleksi Buku
            </button>
          </li>

          ${!user ? `
            <li>
              <button class="nav-item-link" onclick="window.app.openAuthModal('login')">
                Login
              </button>
            </li>
            <li>
              <button class="nav-item-link" onclick="window.app.openAuthModal('register')">
                Register
              </button>
            </li>
          ` : `
            <li>
              <button class="nav-item-link ${activePage === 'member' ? 'active' : ''}" onclick="window.app.navigateTo('member')">
                ${user.name.split(' ')[0]}
              </button>
            </li>
            ${isAdmin ? `
              <li>
                <button class="nav-item-link admin-link ${activePage === 'admin' ? 'active' : ''}" onclick="window.app.navigateTo('admin')">
                  Admin
                </button>
              </li>
            ` : ''}
            <li>
              <button class="nav-item-link" style="color: #94A3B8;" onclick="window.app.handleLogout()" title="Keluar">
                Logout
              </button>
            </li>
          `}
        </ul>

        <!-- Classic Search Box on Right -->
        <div class="nav-search-box-old">
          <input 
            type="text" 
            class="nav-search-input-old" 
            placeholder="Cari Judul Buku, Penulis" 
            onkeydown="if(event.key === 'Enter') { window.app.navigateTo('catalog'); window.app.handleCatalogSearch(this.value); }"
          />
        </div>
      </div>
    </header>
  `;
}
