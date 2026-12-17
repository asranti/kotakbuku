// Hero Component - Full Width Banner Image & Text Below (No Buttons)
export function renderHero() {
  return `
    <section class="hero-section container">
      <div class="hero-fullwidth-container">
        <!-- 1. Full Width Banner Image -->
        <div class="hero-banner-wrapper">
          <img 
            src="assets/hero-banner.jpg" 
            alt="Membaca Bersama di Kotak Buku" 
            class="hero-fullwidth-image" 
          />
        </div>

        <!-- 2. Text Section Below Image -->
        <div class="hero-text-bottom">
          <h1 class="hero-title-clean">
            Perjalanan Buku Dimulai di Sini, <span class="highlight">Gratis.</span>
          </h1>

          <p class="hero-desc-clean">
            Pinjam beragam koleksi komik edukasi, sains anak, fabel teladan, novel, dan bacaan islami pilihan dari kotak buku. Membaca bersama, menambah pengetahuan, dan menumbuhkan minat baca keluarga.
          </p>
        </div>
      </div>
    </section>
  `;
}
