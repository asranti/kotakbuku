// About & How It Works Component
import { Icons } from '../utils/svgIcons.js';

export function renderAboutSection() {
  return `
    <section id="about-section" class="about-section">
      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">Mudah & Menyenangkan</span>
          <h2 class="section-title">Bagaimana Cara Meminjam Buku?</h2>
          <p class="section-subtitle">
            Kotak Buku adalah inisiatif perpustakaan terbuka komunitas keluarga untuk berbagi kebaikan melalui buku bacaan bermutu.
          </p>
        </div>

        <!-- 4 Steps Grid -->
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number-badge">1</div>
            <h3 class="step-card-title">Pilih Buku Impian</h3>
            <p class="step-card-desc">
              Jelajahi etalase digital Kotak Buku. Filter berdasarkan minat si kecil: komik islami, sains seru, atau cerita budi pekerti.
            </p>
          </div>

          <div class="step-card">
            <div class="step-number-badge">2</div>
            <h3 class="step-card-title">Pinjam Buku</h3>
            <p class="step-card-desc">
              Klik tombol pinjam, tentukan durasi membaca (7 s.d. 21 hari), dan pilih metode pengambilan buku (Ambil di tempat atau Kurir).
            </p>
          </div>

          <div class="step-card">
            <div class="step-number-badge">3</div>
            <h3 class="step-card-title">Baca Bersama Keluarga</h3>
            <p class="step-card-desc">
              Nikmati momen kebersamaan membaca. Rawat buku dengan baik, jangan dilipat atau dicoret agar tetap nyaman dibaca sahabat lain.
            </p>
          </div>

          <div class="step-card">
            <div class="step-number-badge">4</div>
            <h3 class="step-card-title">Kembalikan & Estafet</h3>
            <p class="step-card-desc">
              Setelah selesai membaca, kembalikan buku tepat waktu ke Kotak Buku atau estafetkan ke pembaca berikutnya di antrean!
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}
