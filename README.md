# 📚 Kotak Buku — Platform Berbagi & Peminjaman Buku Komunitas Modern

**Kotak Buku** adalah platform peminjaman buku komunitas yang dirancang dengan desain modern, hangat, dan interaktif. Website ini memungkinkan pemilik buku mengelola dan memamerkan koleksi bacaannya, serta memudahkan anggota komunitas (anak-anak, orang tua, dan pembaca) untuk menjelajahi, meminjam buku secara gratis, dan memantau status sirkulasi bacaan.

---

## ✨ Fitur Utama

### 1. 📖 Beranda & Etalase Koleksi Buku (`Koleksi Buku`)
- **Desain Sampul Buku 3D & Realistis**: Dilengkapi efek punggung buku (spine) dan aksen gradien warna ramah anak.
- **Pencarian Instan & Filter Interaktif**: Cari berdasarkan judul, penulis, topik, atau kata kunci (contoh: *Akidah, Sains, Fiqih, Cerita*).
- **Filter Kategori Cepat**: Komik Anak, Sains Islami, Akhlak & Karakter, Kisah & Sejarah, Fiqih & Ibadah, Sains Populer, Komik Humor.
- **Status Ketersediaan**: Indikator langsung apakah buku sedang *Tersedia* atau *Sedang Dipinjam*.

### 2. 🔍 Halaman Detail Buku (`Detail Buku`)
- Sinopsis lengkap dan nilai pembelajaran/hikmah buku.
- Spesifikasi buku: Penerbit, Tahun Terbit, Jumlah Halaman, Nomor ISBN, Lokasi Rak, dan Kondisi Fisik.
- Banner status ketersediaan dengan informasi peminjam saat ini & perkiraan tanggal kembali.
- Tombol aksi **Pinjam Buku** & simpan ke **Wishlist**.

### 3. 📝 Formulir & Alur Peminjaman Interaktif (`Pinjam Buku`)
- Pilihan durasi peminjaman fleksibel: **7 Hari**, **14 Hari (Standar)**, atau **21 Hari (Maksimal)** dengan kalkulasi otomatis tanggal pengembalian.
- Metode pengambilan: *Ambil di Rumah (Kotak Buku)*, *Estafet / COD*, atau *Kirim Ekspedisi/Ojol*.
- Catatan khusus untuk pemilik buku.
- Panduan adab dan etika merawat buku pinjaman.

### 4. 👤 Area Anggota (`Member Area`)
- Kartu profil anggota dengan lencana pembaca (*Library Founder*, *Pembaca Rajin*, dll).
- **Buku Sedang Dipinjam**: Hitung mundur hari tersisa, aksi konfirmasi pengembalian, dan permohonan perpanjangan waktu.
- **Riwayat Peminjaman**: Arsip buku-buku yang telah selesai dibaca.
- **Wishlist**: Daftar buku impian yang disimpan untuk dibaca nanti.

### 5. 👑 Pusat Kendali Admin Pengelola (`Admin Studio`)
- **Statistik Cepat**: Total Buku, Buku Dipinjam, Permintaan Baru, dan Total Anggota.
- **Manajemen Inventaris Buku**: Tambah buku baru dengan formulir lengkap, edit data buku, hapus buku, dan toggle *Etalase Pilihan* (Featured).
- **Sirkulasi Pinjaman**: Terima/Tolak permohonan peminjaman baru dan konfirmasi pengembalian buku.
- **1-Click Demo Profile Switcher**: Beralih instan antara peran *Admin Owner* dan *Member (Budi)* untuk memudahkan pengujian.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dibangun dengan teknologi web modern zero-dependency, sehingga Anda dapat langsung membukanya:

1. **Buka Langsung di Browser**:
   - Buka file [index.html](file:///Users/asrianti/.gemini/antigravity/scratch/kotak-buku/index.html) langsung dengan klik ganda di Finder / browser favorit Anda (Chrome, Safari, Edge, Firefox).

2. **Atau Menggunakan Local Web Server**:
   ```bash
   cd /Users/asrianti/.gemini/antigravity/scratch/kotak-buku
   # Jika menggunakan python:
   python3 -m http.server 3000
   # Atau jika menggunakan node live-server / npx serve:
   npx serve .
   ```

---

## 🎨 Desain & Tipografi

- **Google Fonts**: *Outfit* (Heading bernuansa ramah, hangat, dan modern) & *Plus Jakarta Sans* (Body text yang sangat terbaca dan rapi).
- **Palet Warna Organik**:
  - *Forest Emerald* (`#1B4D3E`): Warna utama perpustakaan yang tenang dan terpercaya.
  - *Warm Cream & Paper* (`#FAF8F5`, `#FFFDF9`): Memberikan sensasi membaca buku fisik.
  - *Terracotta Clay & Amber* (`#D96B43`, `#F4A261`): Aksen ceria dan ramah anak.
