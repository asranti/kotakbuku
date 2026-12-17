// Footer Component
import { Icons } from '../utils/svgIcons.js';

export function renderFooter() {
  return `
    <footer style="background-color: #2874C5; color: #FFFFFF; padding: 3.5rem 0 2rem; margin-top: auto; border-top: 1px solid rgba(255,255,255,0.15);">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 3rem; margin-bottom: 2.5rem; flex-wrap: wrap;">
          <div>
            <div class="flex items-center gap-2" style="font-family: var(--font-heading); font-size: 1.35rem; font-weight: 800; margin-bottom: 1rem; color: #FFFFFF;">
              <div class="brand-icon" style="background: #0F172A; color: #FFFFFF; width: 36px; height: 36px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center;">
                ${Icons.book(20)}
              </div>
              <span style="color: #FFFFFF; letter-spacing: -0.01em;">Kotak Buku</span>
            </div>
            <p style="color: #FFFFFF; font-size: 0.9rem; line-height: 1.65; max-width: 380px; opacity: 0.95;">
              Gerakan literasi keluarga dan perpustakaan mini terbuka. Memudahkan sesama untuk meminjam dan membaca buku secara gratis.
            </p>
          </div>

          <div>
            <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem; color: #FFFFFF; letter-spacing: -0.01em;">Koleksi Kategori</h4>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem; padding: 0; margin: 0;">
              <li><a href="#" onclick="event.preventDefault(); window.app.navigateTo('catalog'); window.app.handleCategorySelect('Komik Anak');" style="color: #FFFFFF; text-decoration: none; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.75'" onmouseout="this.style.opacity='1'">Komik Anak & Edukasi</a></li>
              <li><a href="#" onclick="event.preventDefault(); window.app.navigateTo('catalog'); window.app.handleCategorySelect('Buku Anak');" style="color: #FFFFFF; text-decoration: none; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.75'" onmouseout="this.style.opacity='1'">Buku Anak Bergambar</a></li>
              <li><a href="#" onclick="event.preventDefault(); window.app.navigateTo('catalog'); window.app.handleCategorySelect('Novel');" style="color: #FFFFFF; text-decoration: none; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.75'" onmouseout="this.style.opacity='1'">Novel Populer (Tere Liye, dll)</a></li>
              <li><a href="#" onclick="event.preventDefault(); window.app.navigateTo('catalog'); window.app.handleCategorySelect('Parenting');" style="color: #FFFFFF; text-decoration: none; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.75'" onmouseout="this.style.opacity='1'">Parenting & Bisnis</a></li>
            </ul>
          </div>

          <div>
            <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 1rem; color: #FFFFFF; letter-spacing: -0.01em;">Kotak Buku</h4>
            <p style="font-size: 0.875rem; color: #FFFFFF; line-height: 1.6; margin-bottom: 0.5rem; opacity: 0.95;">
              📍 Lokasi Kotak Buku: Bandung & Jabodetabek, Indonesia
            </p>
          </div>
        </div>

        <div style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; color: #FFFFFF; flex-wrap: wrap; gap: 1rem;">
          <span style="opacity: 0.9;">© 2026 Kotak Buku. Dipersembahkan untuk keceriaan membaca anak dan keluarga Indonesia.</span>
          <div class="flex items-center gap-3">
            <a href="#" onclick="event.preventDefault(); window.app.openAuthModal('login');" style="color: #FFFFFF; text-decoration: underline; font-weight: 600;">Admin Login</a>
            <span>•</span>
            <a href="#" onclick="event.preventDefault(); window.app.navigateTo('about');" style="color: #FFFFFF; text-decoration: underline; font-weight: 600;">Ketentuan Peminjaman</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
