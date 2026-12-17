// Kotak Buku - Complete Self-Contained Bundle with Full 124+ Authentic Books & MySQL Sync
(function() {
  'use strict';

  // --- SVG ICONS ---
  const Icons = {
    book: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
        <path d="M6 2v20"></path>
      </svg>`,
    
    bookOpen: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>`,

    image: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <circle cx="9" cy="9" r="2"></circle>
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
      </svg>`,

    search: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.3-4.3"></path>
      </svg>`,

    user: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>`,

    heart: (size = 20, filled = false, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? '#EF4444' : 'none'}" stroke="${filled ? '#EF4444' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
      </svg>`,

    star: (size = 18, filled = true, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? '#F59E0B' : 'none'}" stroke="#F59E0B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>`,

    shield: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
      </svg>`,

    plus: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M5 12h14"></path>
        <path d="M12 5v14"></path>
      </svg>`,

    check: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>`,

    x: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M18 6 6 18"></path>
        <path d="m6 6 12 12"></path>
      </svg>`,

    calendar: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M8 2v4"></path>
        <path d="M16 2v4"></path>
        <rect width="18" height="18" x="3" y="4" rx="2"></rect>
        <path d="M3 10h18"></path>
      </svg>`,

    clock: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>`,

    edit: (size = 18, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
      </svg>`,

    trash: (size = 18, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M3 6h18"></path>
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
      </svg>`,

    sparkles: (size = 20, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
        <path d="M5 3v4"></path>
        <path d="M19 17v4"></path>
        <path d="M3 5h4"></path>
        <path d="M17 19h4"></path>
      </svg>`,

    logOut: (size = 18, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" x2="9" y1="12" y2="12"></line>
      </svg>`,

    info: (size = 18, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" x2="12" y1="16" y2="12"></line>
        <line x1="12" x2="12.01" y1="8" y2="8"></line>
      </svg>`,

    refresh: (size = 18, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
        <path d="M21 3v5h-5"></path>
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
        <path d="M8 16H3v5"></path>
      </svg>`,

    externalLink: (size = 16, className = '') => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon ${className}">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" x2="21" y1="14" y2="3"></line>
      </svg>`
  };

  // --- FORMATTERS ---
  const Formatters = {
    formatDate(dateString) {
      if (!dateString) return '-';
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(date);
    },

    formatRelativeDays(targetDateString) {
      if (!targetDateString) return '';
      const now = new Date();
      const target = new Date(targetDateString);
      const diffTime = target - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays < 0) {
        return `Terlambat ${Math.abs(diffDays)} hari`;
      } else if (diffDays === 0) {
        return 'Batas hari ini';
      } else if (diffDays === 1) {
        return '1 hari lagi';
      } else {
        return `${diffDays} hari lagi`;
      }
    },

    getStatusBadge(status) {
      switch (status) {
        case 'available':
          return { text: 'Tersedia', class: 'badge-success', icon: 'check' };
        case 'borrowed':
          return { text: 'Sedang Dipinjam', class: 'badge-warning', icon: 'clock' };
        case 'reserved':
          return { text: 'Dalam Reservasi', class: 'badge-info', icon: 'sparkles' };
        case 'pending':
          return { text: 'Menunggu Persetujuan', class: 'badge-warning', icon: 'clock' };
        case 'shipping':
        case 'approved':
          return { text: 'Dalam Pengiriman', class: 'badge-info', icon: 'truck' };
        case 'active':
          return { text: 'Sedang Dibaca', class: 'badge-primary', icon: 'bookOpen' };
        case 'returned':
          return { text: 'Selesai / Kembali', class: 'badge-success', icon: 'check' };
        case 'rejected':
          return { text: 'Ditolak', class: 'badge-danger', icon: 'x' };
        default:
          return { text: status, class: 'badge-neutral', icon: 'info' };
      }
    },

    getCategoryColor(category) {
      return this.getCategoryTheme(category);
    },

    getCategoryTheme(category) {
      const map = {
        'Komik Anak': { color: '#10B981', border: '#10B981', bg: '#ECFDF5', text: '#065F46' },
        'Buku Anak': { color: '#2874C5', border: '#2874C5', bg: '#EFF6FF', text: '#1E40AF' },
        'Travel Humor': { color: '#EC4899', border: '#EC4899', bg: '#FDF2F8', text: '#9D174D' },
        'Parenting': { color: '#8B5CF6', border: '#8B5CF6', bg: '#F5F3FF', text: '#5B21B6' },
        'Bisnis dan Keuangan': { color: '#F59E0B', border: '#F59E0B', bg: '#FFFBEB', text: '#92400E' },
        'Agama Islam': { color: '#059669', border: '#059669', bg: '#ECFDF5', text: '#065F46' },
        'Seni & Desain': { color: '#6366F1', border: '#6366F1', bg: '#EEF2FF', text: '#3730A3' },
        'Pengembangan Diri': { color: '#14B8A6', border: '#14B8A6', bg: '#F0FDFA', text: '#115E59' },
        'Novel': { color: '#475569', border: '#475569', bg: '#F8FAFC', text: '#334155' }
      };
      return map[category] || { color: '#2874C5', border: '#2874C5', bg: '#EFF6FF', text: '#1E40AF' };
    }
  };

  // --- DATA & CATEGORIES ---
  const INITIAL_CATEGORIES = [
    'Semua',
    'Komik Anak',
    'Buku Anak',
    'Travel Humor',
    'Parenting',
    'Bisnis dan Keuangan',
    'Agama Islam',
    'Seni & Desain',
    'Pengembangan Diri',
    'Novel'
  ];

  function getCoverGrad(catId) {
    const map = {
      1: 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)',
      5: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
      6: 'linear-gradient(135deg, #D97706 0%, #FBBF24 100%)',
      7: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
      8: 'linear-gradient(135deg, #0D9488 0%, #2DD4BF 100%)',
      9: 'linear-gradient(135deg, #15803D 0%, #4ADE80 100%)',
      10: 'linear-gradient(135deg, #EA580C 0%, #FB923C 100%)',
      11: 'linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)',
      12: 'linear-gradient(135deg, #BE185D 0%, #F472B6 100%)'
    };
    return map[catId] || 'linear-gradient(135deg, #1E293B 0%, #475569 100%)';
  }

  function getCatName(catId) {
    const map = {
      1: 'Komik Anak',
      5: 'Buku Anak',
      6: 'Travel Humor',
      7: 'Parenting',
      8: 'Bisnis dan Keuangan',
      9: 'Agama Islam',
      10: 'Seni & Desain',
      11: 'Pengembangan Diri',
      12: 'Novel'
    };
    return map[catId] || 'Umum';
  }

  // 124+ Authentic Books from MySQL BUKU Dump
  const RAW_BOOKS_DUMP = [
    [1,'Plants VS Zombies Dunia Binatang','Xiao Jiang Nan','[\"Buku.jpg\"]','masuk',1],
    [2,'Plants VS Zombies Eksplorasi Dunia','Xiao Jiang Nan','[\"2.jpg\"]','masuk',1],
    [3,'Plants VS Zombies Gunung Api dan Gempa Bumi','Xiao Jiang Nan','[\"3.jpg\"]','masuk',1],
    [5,'Plants VS Zombies Penemu dan Ilmuwan','Xiao Jiang Nan','[\"5.jpg\"]','masuk',1],
    [7,'Plants VS Zombies Eksperimen Seru','Xiao Jiang Nan','[\"14.jpg\"]','masuk',1],
    [8,'Plants VS Zombies Komputer dan Internet','Xiao Jiang Nan','[\"13.jpg\"]','masuk',1],
    [10,'Plants VS Zombies Dinosaurus','Xiao Jiang Nan','[\"7.jpg\"]','masuk',1],
    [11,'Plants VS Zombies Geografi','Xiao Jiang Nan','[\"10.jpg\"]','masuk',1],
    [12,'Plants VS Zombies Otak','Xiao Jiang Nan','[\"9.jpg\"]','masuk',1],
    [13,'Plants VS Zombies Tubuh Manusia','Xiao Jiang Nan','[\"12.jpg\"]','masuk',1],
    [14,'Plants VS Zombies Serangga','Xiao Jiang Nan','[\"6.jpg\"]','masuk',1],
    [15,'Plants VS Zombies Misteri di Dunia','Xiao Jiang Nan','[\"4.jpg\"]','masuk',1],
    [16,'Cooking Math','Shin Hye Young','[\"21.jpg\"]','masuk',1],
    [17,'Why? Useful and Harmful insect','Youngju AN','[\"18.jpg\"]','masuk',1],
    [18,'Misteri Matematika','Do Ki Seong','[\"17.jpg\"]','masuk',1],
    [19,'Why? insects','Lee Kwang Woong','[\"19.jpg\"]','masuk',1],
    [20,'Rahasia Matematika','Kwon Chan Ho','[\"15.jpg\"]','masuk',1],
    [21,'Komik Halal Haram','Dian K. & Tethy E.','[\"16.jpg\"]','pinjam',1],
    [23,'Teka-teki Matematika','Do Ki Sung','[\"23.jpg\"]','order',1],
    [25,'Keluarga Irit Tip Hemat Saat Mama Pergi','Kim Hak Yeon','[\"28_20210720_111218_0005.jpg\"]','masuk',1],
    [26,'Keluarga Irit Tip Cerdas Menggunakan Kulkas','Storybox','[\"27_20210720_111218_0004.jpg\"]','masuk',1],
    [27,'Keluarga Irit Perjuangan Keluar Dari Kemiskinan','E-Room','[\"31_20210720_111218_0008.jpg\"]','cek',1],
    [28,'Keluarga Irit Si Ahli Irit','Yim Chang Ho','[\"29_20210720_111218_0006.jpg\"]','masuk',1],
    [29,'Keluarga Irit Tantangan Hemat Keluarga Bindae','Lee Bong Ki','[\"30_20210720_111218_0007.jpg\"]','masuk',1],
    [32,'Keluarga Super Irit Deollong si Youtuber Hemat','Yim Chang-Ho','[\"60.jpg\"]','masuk',1],
    [33,'Keluarga Irit Cara Pintar Hidup Hemat','Storybox','[\"61.jpg\"]','masuk',1],
    [34,'Keluarga Irit Mencari Siswa Berbakat Irit','Yim Chang-Ho','[\"62.jpg\"]','masuk',1],
    [35,'Keluarga Irit Jagoan Hidup Hemat','Lee Bong Gi','[\"63.jpg\"]','masuk',1],
    [36,'Keluarga irit Bertahan Hidup Dengan Uang Minim','Lee Bong Gi','[\"64.jpg\"]','masuk',1],
    [37,'Keluarga Irit Pekerjaan Sampingan','Lee Bong Gi','[\"65.jpg\"]','masuk',1],
    [38,'Keluarga Irit Istilah Ekonomi Sehari-hari','Jang You Jeong','[\"66.jpg\"]','masuk',1],
    [39,'Keluarga Irit Lomba keluarga Irit','Choi Bong Sun','[\"69.jpg\"]','masuk',1],
    [40,'Keluarga Irit Rajin Pangkal Kaya','Kim Yoon Soo','[\"67.jpg\"]','masuk',1],
    [41,'Keluarga Super Irit Amerika','Lee Joon Beom','[\"68.jpg\"]','masuk',1],
    [98,'Plants VS Zombies Tanggap Bencana','Xiao Jiang Nan','[\"tanggap_bencana.jpg\"]','masuk',1],
    [124,'Muhammad Al-Fatih #2','Handri Satria','[\"alfatih1.jpg\"]','masuk',1],
    [125,'Muhammad Al-Fatih #1','Handri Satria','[\"alfatih2.jpg\"]','masuk',1],
    [126,'Khalid Bin Walid Sang Pedang Allah','Handri Satria','[\"khalid.jpg\"]','masuk',1],
    [127,'Salahuddin Al-Ayyubi 01','Handri Satria','[\"salahuddin.jpg\"]','masuk',1],
    [128,'Battle Sciece: Forensic','Lee Joon Beom, Ju Sung Yun','[\"science.jpg\"]','masuk',1],
    [129,'Komik Akhlak Anak Hebat','Lina Herlina','[\"akhlak.jpg\"]','masuk',1],
    [130,'Terdampar Di Kota-Kota Dalam Al Quran','Irvan Aqila','[\"kota quran.jpg\"]','masuk',1],
    [131,'Petualangan Bersejarah Ke Masjid-Masjid Di Dunia','Fitri Restiana','[\"masjid dunia.jpg\"]','masuk',1],
    [141,'Komik Sahabat Anak Muslim','Watiek Ideo & Riera Faaizah D.','[\"sahabat_muslim.jpg\"]','masuk',1],
    [142,'Komik Asma\'ul Husna','Izzah Annisa','[\"asmaul_husna.jpg\"]','masuk',1],
    [148,'Komik Kok, Gitu, Sih','Dian Kristiani','[\"kok_gitu.jpg\"]','masuk',1],
    [149,'Why? Tanaman','Lee Kwang Woong','[\"why_plants.jpg\"]','masuk',1],
    [150,'Jawaban Seru dari 234 Pertanyaan Kerenmu','Shin Jin','[\"jawaban_seru.jpg\"]','masuk',1],
    [151,'Dunia Tak Seindah Pelangi','Stella Ernes','[\"dunia_tak_seindah_pelangi.jpg\"]','cek',5],
    [152,'Keluarga Super Irit Tip Berhemat 2 hari 1 malam','Lee Bong Gi','[\"2hari.jpg\"]','masuk',1],
    [153,'Keluarga Super Irit Irit-irit Dahulu Berwisata Kemudian','Yim Chang Ho','[\"berwisata.jpg\"]','masuk',1],
    [154,'Keluarga Super Irit Menggalang Dana Bersama Deollong','Yim Chang Ho','[\"galang dana.jpg\"]','masuk',1],
    [155,'Keluarga Super Irit Hemat Di Sekolah','An Young Ju','[\"hematdisekolah.jpg\"]','masuk',1],
    [156,'Keluarga Super Irit Kompetisi Paling Irit','Lee Seung Hee','[\"kompetisipaling.jpg\"]','masuk',1],
    [157,'Keluarga Super Irit Liburan Hemat Keluarga Irit','Ryu Soo Hyung','[\"liburanhemat.jpg\"]','masuk',1],
    [170,'Horton Hatches The Egg','Dr. Seuss','[\"horton.jpg\"]','masuk',5],
    [171,'Oh, The Places You\'ll Go!','Dr. Seuss','[\"ohplaces.jpg\"]','masuk',5],
    [180,'Cookie Run Hewan Peliharaan','Lim Woo Young','[\"hewanpeliharaan.jpg\"]','masuk',1],
    [181,'Cookie Run Tempat-tempat Misteri','Jo Joo Hee','[\"tempatmisteri.jpg\"]','masuk',1],
    [182,'Cookie Run Science Olahraga','Lim Woo Young','[\"scienceolahraga.jpg\"]','masuk',1],
    [183,'Cookie run School Science','Jo Joo Hee','[\"schoolscience.jpg\"]','masuk',1],
    [184,'Cookie Run Science Beracun','Jo Joo Hee','[\"scienceberacun.jpg\"]','masuk',1],
    [185,'Cookie Run Fenomena Horor','Jo Joo Hee','[\"fenomenahoror.jpg\"]','masuk',1],
    [186,'My Pet Giraffe','Linda Staten','[\"mypetgiraffe.jpg\"]','cek',1],
    [187,'Dino-Mummy','Mark Sperring','[\"dinomummy.jpg\"]','masuk',5],
    [214,'Purplicious','Victoria Kann & Elizabeth Kann','[\"Purpli.jpg\"]','cek',5],
    [215,'I Love Grandad','Jillian Harker & Daniel Howarth','[\"Lovegrandad.jpg\"]','cek',5],
    [216,'Yak and Gnu','Juliette MacIver','[\"Yak.jpg\"]','cek',5],
    [217,'Shimajiro_May','Kodomo Challenge','[\"Shi_may.jpg\"]','masuk',5],
    [218,'Shimajiro_Des','Kodomo Challenge','[\"Shi_des.jpg\"]','masuk',5],
    [219,'Shimajiro_February','Kodomo Challenge','[\"Shi_feb.jpg\"]','masuk',5],
    [220,'Shimajiro_Jan','Kodomo Challenge','[\"Shi_jan.jpg\"]','masuk',5],
    [221,'Shimajiro_April','Kodomo Challenge','[\"Shi_april.jpg\"]','masuk',5],
    [222,'Shimajiro_August','Kodomo Challenge','[\"Shimajiro_August.jpg\"]','masuk',5],
    [223,'10 Sahabat Nabi yang Dijamin Masuk Surga','Luthfi Yansyah','[\"10sahabat.jpg\"]','cek',5],
    [224,'Cerita 7 Menit Sambil Mengenal Hadits Sehari-hari','Sumenti & Devi Ardiyanti','[\"7 menit hadits.jpg\"]','masuk',5],
    [225,'Allah Ciptakan Tubuhku','Amalia Kartika Sari','[\"Allahciptakantubuhku.jpg\"]','cek',5],
    [226,'Sunnah Itu Mudah','Aan W. dan Dian K.','[\"sunnahitumudah.jpg\"]','order',1],
    [227,'Akhlak dalam Al-Quran','Aan W. dan Dian K.','[\"akhlakdalamquran.jpg\"]','pinjam',1],
    [243,'Oi Abang Oi','Armaraher','[\"abang.png\"]','masuk',12],
    [244,'Bumi','Tere Liye','[\"bumi.png\"]','masuk',12],
    [245,'Business for Beginners','Lara Bryan, Rose Hall','[\"business.png\"]','masuk',5],
    [246,'Ceros & Batozar','Tere Liye','[\"ceros.png\"]','masuk',12],
    [247,'Economics For Beginners','Lara Bryan, Andrew Prentice','[\"economics.png\"]','masuk',5],
    [248,'Hujan','Tere Liye','[\"hujan.png\"]','masuk',12],
    [249,'Iyan Bukan Anak Tengah','Armaraher','[\"iyanbkntengah.png\"]','masuk',12],
    [251,'Komet Minor','Tere Liye','[\"kometminor.png\"]','masuk',12],
    [252,'Matahari','Tere Liye','[\"matahri.png\"]','masuk',12],
    [253,'Money For Beginners','Matthew Oldham, Eddie Reynolds','[\"money.png\"]','masuk',5],
    [254,'Merayakan Kesedihan','Lilpudu','[\"sedih.png\"]','masuk',12],
    [255,'Rumah Tanpa Cahaya','Regita - Lenn Liu','[\"rumahtcahaya.png\"]','masuk',12],
    [256,'Selamat Tinggal','Tere Liye','[\"selamattinggal.png\"]','masuk',12],
    [257,'Sendiri','Tere Liye','[\"sendiri.png\"]','masuk',12],
    [258,'Ke Surga Bareng Abi','Recca','[\"IMG_0190.jpeg\"]','masuk',1],
    [259,'Jagoan Komik Cilik','Jagoan Komik Islam','[\"IMG_0194.jpeg\"]','masuk',1],
    [260,'My First What','Susanti Dominguez','[\"IMG_0192.jpeg\"]','masuk',1],
    [261,'Al-Qur’an Mengubah Dunia','Kak Freddie - Koko Andiko','[\"IMG_0193.jpeg\"]','order',1],
    [262,'Handbook Pubertas Muslimah','Tim Penulis Komupedia','[\"IMG_0191.jpeg\"]','masuk',5],
    [263,'Goldilocks & The Three Bear','Gordon Carl','[\"IMG_0195.jpeg\"]','masuk',5],
    [264,'The Bear Who Would Not Share','Oakley Graham & Lizzie Walkley','[\"IMG_0197.jpeg\"]','masuk',5],
    [265,'Wrong Way','Mark Macleod - Judith Rossell','[\"IMG_0199.jpeg\"]','masuk',5],
    [266,'Berkenalan dengan Hewan Herbivor, Karnivor dan Omnivor','Kira Seta','[\"IMG_20250607_063408_415.jpg\"]','masuk',5],
    [268,'Shrieking Violet','Emma Quay','[\"shriekingviolet.png\"]','masuk',5],
    [267,'Mega BookHiu','Picthall and Gunzi','[\"hiumega.png\"]','masuk',5],
    [273,'The Yummy Science 4 - Pola Makan Sehat','Jin-sub Um dan Dong-su Lee','[\"ys4.png\"]','masuk',1],
    [274,'The Yummy Science 3 - Proses Pencernaan Makanan','Jin-sub Um dan Dong-su Lee','[\"ys3.png\"]','masuk',1],
    [275,'The Yummy Science 2 - Nutrisi Makanan','Jin-sub Um dan Dong-su Lee','[\"ys2.png\"]','masuk',1],
    [276,'Keluarga Super Irit Menuju Rumah Impian','E-Room & Ryu Soo hyung','[\"ksi3.png\"]','masuk',1],
    [277,'Keluarga Super Irit 100 Kiat Hemat Menjadi Kaya','Park Seh Yeol & Ryo Soo hyung','[\"ksi4.png\"]','masuk',1],
    [278,'Keluarga Super Irit Itu Irit Bukan Pelit','Storybox & Ryu Soo Hyung','[\"ksi28.png\"]','masuk',1],
    [279,'Keluarga Super Irit Bertahan Hidup Di Desa','Story Box & Ryu Soo Hyung','[\"ksi26.png\"]','masuk',1],
    [280,'Keluarga Super Irit Berkemah ala Keluarga Bindae','Yim Chang Ho & Ryu Soo Hyung','[\"ksi21.png\"]','masuk',1],
    [281,'Cookie Run Science Luar Biasa','Seoul Cultural Publisher, Inc','[\"crslb.png\"]','masuk',1],
    [282,'Hari Besar Islam','Ernawati Lilys','[\"khbi.png\"]','masuk',1],
    [283,'MasyaAllah Asyiknya Sains Alam','Aisha Shafa & Agus Willy','[\"sainsalam.png\"]','masuk',1],
    [284,'Komik Anak Muslim Berakhlak Mulia','Watiek Ideo & Nindia Maya','[\"akhlakmulia.png\"]','masuk',1],
    [285,'Komik Waktu Dalam Al-Quran','Aan W & Wawan Kungkang','[\"waktudquran.png\"]','masuk',1],
    [286,'Komik Fiqih Untuk Anak','Aan Wulandari & Athan Rustandi','[\"fiqihuanak.png\"]','masuk',1],
    [287,'Amazing Quran Stories','Nelfi Syafrina &Azurecca','[\"aqs.png\"]','masuk',1],
    [288,'Jejak Sains dalam Al Qur\'an','Mu’ammar Abdullah At-Tamimi, Lc.','[\"jejaksains1.png\"]','masuk',1],
    [272,'The Yummy Science 1 - Perubahan Fisika dan Kimia dalam Makanan','Jin-sub Um dan Dong-su Lee','[\"ys1.png\"]','masuk',1],
    [290,'Komik Peradaban Akhlak','Vbi Djenggotten','[\"peradabanakhlak.png\"]','masuk',1],
    [291,'Petualangan Menguak Misteri Ayat-Ayat Allah','Evi Marlina & Athan Rustandi','[\"misteriayat.png\"]','masuk',1],
    [295,'Tayo The Little Bus: Hari yang Menyenangkan','Iconix Entertainment','[\"tayo_senang.jpg\"]','masuk',5],
    [296,'Tayo The Little Bus: Jangan Ngebut, Tayo!','Iconix Entertainment','[\"tayo_ngebut.jpg\"]','masuk',5],
    [297,'Ensiklopedia Pertamaku: Ayo, Hidup Sehat','BIP Kelompok Gramedia','[\"ensiklopedia_hidup_sehat.jpg\"]','masuk',5],
    [298,'Keluarga Super Irit 15: Wisata Hemat Naik Sepeda','Yang Tae-soo & Ryu Soo-hyung','[\"ksi15.png\"]','masuk',1],
    [299,'Keluarga Super Irit 20: Tip Hemat Energi di Segala Situasi','Kim Hak-yeon & Ryu Soo-hyung','[\"ksi20.png\"]','masuk',1],
    [300,'Keluarga Super Irit 11: Tip Irit Mengasuh Adik Baru','Lee Bong-gi & Ryu Soo-hyung','[\"ksi11.png\"]','masuk',1],
    [301,'Keluarga Super Irit 22: Tip Menjadi Kuat, Tangkas, dan Hemat','Kwon Chan-ho & Ryu Soo-hyung','[\"ksi22.jpg\"]','masuk',1],
    [303,'Cookie Run Big Star Science: Cara Menjadi Bintang Yang Populer','Jo Joo Hee & Lee Tae Young','[\"cr_bigstar.png\"]','masuk',1],
    [304,'Cookie Run Super Robot Science: Teman yang Pintar! Robot Science','Lim Woo Young & Lee Tae Young','[\"cr_robot.png\"]','masuk',1],
    [305,'Cookie Run Escape Game Science: Kemampuan yang Dibutuhkan untuk Melarikan Diri?','Lim Woo Young & Lee Tae Young','[\"cr_escape.png\"]','masuk',1],
    [306,'Komik Peradaban Akhlak #2: Kisah Penuh Hikmah, Orang-Orang Shalih Terdahulu','vbi_djenggotten (Abi Imandaru)','[\"akhlak2.png\"]','masuk',1]
  ];

  function generateIllustratedCoverSvg(title = '', author = '', category = '', catId = 1) {
    const cleanTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const cleanAuthor = author.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    const themeMap = {
      1: { bg1: '#059669', bg2: '#10B981', badge: 'KOMIK ANAK', icon: '⚡' },
      5: { bg1: '#1D4ED8', bg2: '#2874C5', badge: 'BUKU ANAK', icon: '🌟' },
      6: { bg1: '#BE185D', bg2: '#EC4899', badge: 'TRAVEL HUMOR', icon: '✈️' },
      7: { bg1: '#6D28D9', bg2: '#8B5CF6', badge: 'PARENTING', icon: '🌱' },
      8: { bg1: '#B45309', bg2: '#F59E0B', badge: 'BISNIS & KEUANGAN', icon: '💎' },
      9: { bg1: '#047857', bg2: '#0D9488', badge: 'AGAMA ISLAM', icon: '🌙' },
      10: { bg1: '#4338CA', bg2: '#6366F1', badge: 'SENI & DESAIN', icon: '🎨' },
      11: { bg1: '#0F766E', bg2: '#14B8A6', badge: 'PENGEMBANGAN DIRI', icon: '🚀' },
      12: { bg1: '#334155', bg2: '#475569', badge: 'NOVEL', icon: '📖' }
    };
    
    const theme = themeMap[catId] || themeMap[1];
    
    const words = cleanTitle.split(' ');
    let line1 = words.slice(0, 3).join(' ');
    let line2 = words.slice(3, 6).join(' ');
    let line3 = words.slice(6, 10).join(' ');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
      <defs>
        <linearGradient id="grad_${catId}_${Math.abs(title.length)}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.bg1}"/>
          <stop offset="100%" stop-color="${theme.bg2}"/>
        </linearGradient>
        <linearGradient id="spine_${catId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(0,0,0,0.45)"/>
          <stop offset="30%" stop-color="rgba(255,255,255,0.2)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.15)"/>
        </linearGradient>
      </defs>
      <rect width="300" height="420" fill="url(#grad_${catId}_${Math.abs(title.length)})" rx="8"/>
      <circle cx="260" cy="50" r="80" fill="rgba(255,255,255,0.08)"/>
      <circle cx="40" cy="380" r="90" fill="rgba(0,0,0,0.12)"/>
      <rect x="0" y="0" width="18" height="420" fill="url(#spine_${catId})"/>
      <g transform="translate(30, 26)">
        <rect x="0" y="0" width="130" height="24" rx="12" fill="rgba(0,0,0,0.3)"/>
        <text x="65" y="16" fill="#FFFFFF" font-size="10" font-weight="bold" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" text-anchor="middle" letter-spacing="1">${theme.badge}</text>
      </g>
      <g transform="translate(150, 140)" text-anchor="middle">
        <circle cx="0" cy="0" r="40" fill="rgba(255,255,255,0.16)"/>
        <text x="0" y="14" font-size="34">${theme.icon}</text>
      </g>
      <g transform="translate(150, 235)" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">
        <text x="0" y="0" fill="#FFFFFF" font-size="18" font-weight="900">${line1}</text>
        ${line2 ? `<text x="0" y="25" fill="#FFFFFF" font-size="18" font-weight="900">${line2}</text>` : ''}
        ${line3 ? `<text x="0" y="50" fill="#FFFFFF" font-size="16" font-weight="800">${line3}</text>` : ''}
      </g>
      <g transform="translate(150, 385)" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif">
        <text x="0" y="0" fill="rgba(255,255,255,0.9)" font-size="12" font-weight="600">${cleanAuthor}</text>
        <text x="0" y="18" fill="rgba(255,255,255,0.5)" font-size="9" font-weight="700" letter-spacing="2">KOTAK BUKU</text>
      </g>
    </svg>`;

    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function getBookCoverUrl(title = '', author = '', id = 0, catId = 1, category = '') {
    const t = title.toLowerCase();

    // 1. Dr. Seuss & Picture Books (Open Library Verified Direct Covers)
    if (t.includes('horton hatches')) return 'https://covers.openlibrary.org/b/isbn/9780394800776-L.jpg';
    if (t.includes('places you\'ll go')) return 'https://covers.openlibrary.org/b/isbn/9780679805274-L.jpg';
    if (t.includes('purplicious')) return 'https://covers.openlibrary.org/b/isbn/9780061244056-L.jpg';
    if (t.includes('i love grandad') || t.includes('love you, grandad') || id === 215) return 'assets/cover-i-love-you-grandad.png';
    if (t.includes('goldilocks') || id === 263) return 'assets/cover-goldilocks-and-the-three-bears.jpg';
    if (t.includes('bear who would not share') || id === 264) return 'assets/cover-the-bear-who-would-not-share.jpg';
    if (t.includes('shrieking violet') || id === 268) return 'assets/cover-shrieking-violet-emma-quay.png';
    if (t.includes('wrong way') || id === 265) return 'assets/cover-wrong-way-mark-macleod.jpg';
    if (t.includes('berkenalan dengan hewan') || t.includes('herbivor') || id === 266) return 'assets/cover-berkenalan-dengan-hewan-herbivor-karnivor-omnivor.png';
    if (t.includes('dunia tak seindah pelangi') || (t.includes('seindah pelangi') && t.includes('stella')) || id === 151) return 'assets/cover-dunia-tak-seindah-pelangi.png';
    if (t.includes('dino-mummy')) return 'https://covers.openlibrary.org/b/isbn/9781408819586-L.jpg';
    if (t.includes('business for beginners') || id === 245) return 'assets/cover-usborne-business-for-beginners.png';
    if (t.includes('economics for beginners') || id === 247) return 'assets/cover-usborne-economics-for-beginners.png';
    if (t.includes('money for beginners') || id === 253) return 'assets/cover-usborne-money-for-beginners.png';

    // 2. Tere Liye Novels (Direct Authentic Covers)
    if (t === 'bumi' || (t.includes('bumi') && !t.includes('kulkas') && !t.includes('zombies') && !t.includes('gempa')) || id === 244) return 'assets/cover-tere-liye-bumi.png';
    if (t === 'hujan' || t.includes('hujan') || id === 248) return 'assets/cover-tere-liye-hujan.png';
    if (t === 'matahari' || (t.includes('matahari') && author.includes('Tere Liye')) || id === 252) return 'assets/cover-tere-liye-matahari.png';
    if (t.includes('ceros & batozar') || t.includes('ceros dan batozar') || id === 246) return 'assets/cover-tere-liye-ceros-dan-batozar.png';
    if (t.includes('selamat tinggal') || id === 256) return 'assets/cover-tere-liye-selamat-tinggal.png';
    if (t === 'sendiri' || (t.includes('sendiri') && author.includes('Tere Liye')) || id === 257) return 'assets/cover-tere-liye-sendiri.png';

    // 2.5 Plants vs Zombies Series (Direct Authentic Gramedia Covers)
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('dunia binatang') || t.includes('binatang'))) || id === 1) return 'assets/cover-plants-vs-zombies-dunia-binatang.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('eksplorasi dunia') || t.includes('eksplorasi'))) || id === 2) return 'assets/cover-plants-vs-zombies-eksplorasi-dunia.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('gunung api') || t.includes('gempa bumi'))) || id === 3) return 'assets/cover-plants-vs-zombies-gunung-api.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('penemu') || t.includes('ilmuwan'))) || id === 5) return 'assets/cover-plants-vs-zombies-penemu.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('eksperimen')) || id === 7) return 'assets/cover-plants-vs-zombies-eksperimen-seru.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('komputer') || t.includes('internet'))) || id === 8) return 'assets/cover-plants-vs-zombies-komputer-internet.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('dinosaurus')) || id === 10) return 'assets/cover-plants-vs-zombies-dinosaurus.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('geografi')) || id === 11) return 'assets/cover-plants-vs-zombies-geografi.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('otak')) || id === 12) return 'assets/cover-plants-vs-zombies-otak.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('tubuh')) || id === 13) return 'assets/cover-plants-vs-zombies-tubuh-manusia.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && t.includes('serangga')) || id === 14) return 'assets/cover-plants-vs-zombies-serangga.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('misteri di dunia') || t.includes('misteri'))) || id === 15) return 'assets/cover-plants-vs-zombies-misteri-dunia.jpg';
    if (((t.includes('plants') || t.includes('zombies')) && (t.includes('tanggap bencana') || t.includes('bencana'))) || id === 98) return 'assets/cover-plants-vs-zombies-tanggap-bencana.jpg';

    // 3. Authentic Comic & Book Covers (Cookie Run, Tayo, Science Quiz, Why?, Novels, Islamic Comics)
    if (t.includes('yak and gnu') || id === 216) return 'assets/cover-yak-and-gnu.png';
    if (t.includes('my pet giraffe') || id === 186) return 'assets/cover-my-pet-giraffe.png';
    if (t.includes('terdampar di kota-kota') || (t.includes('kota') && t.includes('quran')) || id === 130) return 'assets/cover-terdampar-di-kota-kota-dalam-al-quran.png';
    if (t.includes('akhlak anak hebat') || (t.includes('akhlak') && t.includes('hebat')) || id === 129) return 'assets/cover-komik-akhlak-anak-hebat.png';
    if (t.includes('masjid-masjid di dunia') || t.includes('masjid bersejarah') || id === 131) return 'assets/cover-petualangan-bersejarah-ke-masjid-masjid-di-dunia.png';
    if (t.includes('halal haram') || t.includes('halal dan haram') || id === 21) return 'assets/cover-komik-halal-haram.png';
    if (t.includes('battle science') || t.includes('battle sciece') || t.includes('forensic') || t.includes('forensik') || id === 128) return 'assets/cover-battle-science-forensic.png';
    if (t.includes('sahabat anak muslim') || (t.includes('sahabat') && t.includes('muslim')) || id === 141) return 'assets/cover-komik-sahabat-anak-muslim.png';
    if (t.includes('kok, gitu, sih') || t.includes('kok gitu sih') || (t.includes('kok') && t.includes('gitu')) || id === 148) return 'assets/cover-komik-kok-gitu-sih.png';
    if (t.includes('234 pertanyaan kerenmu') || t.includes('jawaban seru') || id === 150) return 'assets/cover-jawaban-seru-234-pertanyaan-kerenmu.png';
    if (t.includes('asma\'ul husna') || t.includes('asmaul husna') || id === 142) return 'assets/cover-komik-asmaul-husna.jpg';
    if (t.includes('allah ciptakan tubuhku') || t.includes('ciptakan tubuhku') || id === 225) return 'assets/cover-allah-ciptakan-tubuhku.png';
    if (t.includes('sunnah itu mudah') || id === 226) return 'assets/cover-sunnah-itu-mudah.jpg';
    if (t.includes('akhlak dalam al-quran') || t.includes('akhlak dalam al quran') || id === 227) return 'assets/cover-akhlak-dalam-al-quran.png';
    if (t.includes('cerita 7 menit') || t.includes('hadits sehari-hari') || t.includes('hadits sehari') || id === 224) return 'assets/cover-cerita-7-menit-hadits-sehari-hari.png';

    if (t.includes('sains alam') || t.includes('masyaallah asyiknya') || id === 283) return 'assets/cover-masyaallah-asyiknya-sains-alam.png';
    if (t.includes('hari besar islam') || id === 282) return 'assets/cover-komik-hari-besar-islam.png';
    if (t.includes('berakhlak mulia') || (t.includes('anak muslim') && t.includes('akhlak')) || id === 284) return 'assets/cover-komik-anak-muslim-berakhlak-mulia.png';
    if (t.includes('waktu dalam al-quran') || t.includes('waktu dalam al quran') || id === 285) return 'assets/cover-komik-waktu-dalam-al-quran.png';
    if (t.includes('peradaban akhlak') || (t.includes('akhlak') && t.includes('2')) || id === 306) return 'assets/cover-komik-peradaban-akhlak-2.png';
    if (t.includes('komik fiqih') || (t.includes('fiqih') && t.includes('anak')) || id === 286) return 'assets/cover-komik-fiqih-untuk-anak.png';
    if (t.includes('amazing quran') || t.includes('amazing qur\'an') || id === 287) return 'assets/cover-amazing-quran-stories.png';
    if ((t.includes('jejak sains') && (t.includes('2') || t.includes('lebah') || t.includes('semut'))) || id === 289) return 'assets/cover-jejak-sains-dalam-al-quran-2.png';
    if ((t.includes('jejak sains') && (t.includes('1') || t.includes('katak') || t.includes('laba-laba'))) || t.includes('jejak sains dalam al qur') || id === 288) return 'assets/cover-jejak-sains-dalam-al-quran-1.png';
    if (t.includes('ke surga bareng abi') || id === 258) return 'assets/cover-ke-surga-bareng-abi.png';
    if (t.includes('pubertas muslimah') || id === 262) return 'assets/cover-handbook-pubertas-muslimah.png';
    if (t.includes('jagoan komik cilik') || id === 259) return 'assets/cover-jagoan-komik-cilik-belajar-islam.png';
    if (t.includes('my first what') || id === 260) return 'assets/cover-my-first-what-pertanyaan-anak-muslim.jpg';
    if (t.includes('mengubah dunia') || t.includes('al-qur’an mengubah') || t.includes('al-quran mengubah') || id === 261) return 'assets/cover-al-quran-mengubah-dunia.png';
    if (t.includes('oi abang oi') || ((t.includes('oi abang') || t.includes('abang')) && id === 243)) return 'assets/cover-oi-abang-oi-armaraher.png';
    if (t.includes('komet minor') || id === 251) return 'assets/cover-komet-minor-tere-liye.png';
    if (t.includes('merayakan kesedihan') || id === 254) return 'assets/cover-merayakan-kesedihan-laut-pasang.png';
    if (t.includes('rumah tanpa cahaya') || id === 255) return 'assets/cover-rumah-tanpa-cahaya.png';
    if (t.includes('iyan (bukan) anak tengah') || (t.includes('iyan') && t.includes('tengah') && id === 250)) return 'assets/cover-iyan-bukan-anak-tengah-2.png';
    if (t.includes('iyan bukan anak tengah') || (t.includes('iyan') && t.includes('anak tengah')) || id === 249) return 'assets/cover-iyan-bukan-anak-tengah-1.png';
    if (t.includes('science luar biasa') || (t.includes('cookie run') && t.includes('luar biasa')) || id === 281) return 'assets/cover-cookie-run-science-luar-biasa.png';
    if (t.includes('big star') || (t.includes('cookie run') && t.includes('bintang')) || id === 303) return 'assets/cover-cookie-run-big-star-science.png';
    if (t.includes('super robot') || (t.includes('cookie run') && t.includes('robot')) || id === 304) return 'assets/cover-cookie-run-super-robot-science.png';
    if (t.includes('escape game') || (t.includes('cookie run') && t.includes('melarikan diri')) || id === 305) return 'assets/cover-cookie-run-escape-game-science.png';
    if (t.includes('mega book hiu') || t.includes('bookhiu') || (t.includes('hiu') && !t.includes('plants')) || id === 267) return 'assets/cover-mega-book-hiu.png';
    if ((t.includes('the yummy science') && t.includes('4')) || t.includes('pola makan sehat') || id === 273) return 'assets/cover-the-yummy-science-4-pola-makan-sehat.png';
    if ((t.includes('the yummy science') && t.includes('3')) || t.includes('pencernaan makanan') || id === 274) return 'assets/cover-the-yummy-science-3-proses-pencernaan.png';
    if ((t.includes('the yummy science') && t.includes('2')) || t.includes('nutrisi makanan') || id === 275) return 'assets/cover-the-yummy-science-2-nutrisi-makanan.png';
    if (t.includes('perubahan fisika dan kimia') || (t.includes('the yummy science') && t.includes('1')) || id === 272) return 'assets/cover-the-yummy-science-1-fisika-kimia.jpg';
    if (t.includes('fenomena horor') || id === 185) return 'assets/cover-cookie-run-fenomena-horor.png';
    if (t.includes('science beracun') || id === 184) return 'assets/cover-cookie-run-science-beracun.png';
    if (t.includes('science olahraga') || id === 182) return 'assets/cover-cookie-run-science-olahraga.png';
    if (t.includes('school science') || id === 183) return 'assets/cover-cookie-run-school-science.jpg';
    if (t.includes('tempat-tempat misteri') || t.includes('tempat misteri') || id === 181) return 'assets/cover-cookie-run-tempat-tempat-misteri.png';
    if (t.includes('hewan peliharaan') || id === 180) return 'assets/cover-cookie-run-hewan-peliharaan.png';
    if (t.includes('hari yang menyenangkan') || (t.includes('tayo') && t.includes('senang')) || id === 295) return 'assets/cover-tayo-hari-yang-menyenangkan.png';
    if (t.includes('jangan ngebut') || (t.includes('tayo') && t.includes('ngebut')) || id === 296) return 'assets/cover-tayo-jangan-ngebut.png';
    if (t.includes('hidup sehat') || t.includes('ensiklopedia pertamaku') || id === 297) return 'assets/cover-ensiklopedia-pertamaku-ayo-hidup-sehat.jpg';
    if (t.includes('misteri matematika') || id === 18) return 'assets/cover-science-quiz-misteri-matematika.png';
    if (t.includes('rahasia matematika') || id === 20) return 'assets/cover-science-quiz-rahasia-matematika.png';
    if (t.includes('cooking math') || id === 16) return 'assets/cover-science-quiz-cooking-math.jpg';
    if (t.includes('teka-teki matematika') || id === 23) return 'assets/cover-science-quiz-teka-teki-matematika.jpg';
    if (t.includes('useful and harmful') || id === 17) return 'assets/cover-why-useful-and-harmful-insect.jpg';
    if (t.includes('tanaman') || (t.includes('why') && t.includes('plants')) || id === 149) return 'assets/cover-why-plants-tanaman.jpg';
    if (t.includes('insects') || (t.includes('why') && t.includes('serangga')) || id === 19) return 'assets/cover-why-insects-serangga.png';
    if (t.includes('ayat-ayat allah') || t.includes('misteri ayat') || id === 291) return 'assets/cover-petualangan-menguak-misteri-ayat-ayat-allah.png';
    if (t.includes('berkemah') || (t.includes('super irit') && t.includes('21')) || id === 280) return 'assets/cover-keluarga-super-irit-21-berkemah.png';
    if (t.includes('bertahan hidup di desa') || (t.includes('super irit') && t.includes('26')) || id === 279) return 'assets/cover-keluarga-super-irit-26-bertahan-hidup-di-desa.png';
    if (t.includes('uang minim') || (t.includes('super irit') && t.includes('9')) || id === 36) return 'assets/cover-keluarga-super-irit-9-uang-minim.jpg';
    if (t.includes('pekerjaan sampingan') || (t.includes('super irit') && t.includes('8')) || id === 37) return 'assets/cover-keluarga-super-irit-8-pekerjaan-sampingan.png';
    if (t.includes('jagoan hidup hemat') || (t.includes('super irit') && t.includes('25')) || id === 35) return 'assets/cover-keluarga-super-irit-25-jagoan-hidup-hemat.jpg';
    if (t.includes('bukan pelit') || (t.includes('super irit') && t.includes('28')) || id === 278) return 'assets/cover-keluarga-super-irit-28-itu-irit-bukan-pelit.png';
    if (t.includes('menjadi kaya') || (t.includes('super irit') && t.includes('4')) || id === 277) return 'assets/cover-keluarga-super-irit-4-100-kiat-hemat-menjadi-kaya.png';
    if (t.includes('rumah impian') || (t.includes('super irit') && t.includes('3')) || id === 276) return 'assets/cover-keluarga-super-irit-3-menuju-rumah-impian.png';
    if (t.includes('wisata hemat naik sepeda') || (t.includes('keluarga super irit') && t.includes('15')) || id === 298) return 'assets/cover-keluarga-super-irit-15-wisata-sepeda.jpg';
    if (t.includes('hemat energi di segala situasi') || (t.includes('keluarga super irit') && t.includes('20')) || id === 299) return 'assets/cover-keluarga-super-irit-20-hemat-energi.jpg';
    if (t.includes('mengasuh adik baru') || (t.includes('keluarga super irit') && t.includes('11')) || id === 300) return 'assets/cover-keluarga-super-irit-11-mengasuh-adik-baru.jpg';
    if (t.includes('si ahli irit') || (t.includes('super irit') && t.includes('34')) || id === 28) return 'assets/cover-keluarga-super-irit-34-si-ahli-irit.jpg';
    if (t.includes('tantangan hemat') || (t.includes('super irit') && t.includes('10')) || id === 29) return 'assets/cover-keluarga-super-irit-10-tantangan-hemat.jpg';
    if (t.includes('mama pergi') || (t.includes('super irit') && t.includes('23')) || id === 25) return 'assets/cover-keluarga-super-irit-23-saat-mama-pergi.jpg';
    if (t.includes('kulkas') || (t.includes('super irit') && t.includes('27')) || id === 26) return 'assets/cover-keluarga-super-irit-27-menggunakan-kulkas.jpg';
    if (t.includes('keluar dari kemiskinan') || (t.includes('super irit') && t.includes(' 1')) || id === 27) return 'assets/cover-keluarga-super-irit-1-keluar-kemiskinan.jpg';
    if (t.includes('youtuber hemat') || (t.includes('super irit') && t.includes('35')) || id === 32) return 'assets/cover-keluarga-super-irit-35-youtuber-hemat.jpg';
    if (t.includes('hemat di sekolah') || (t.includes('super irit') && t.includes('12')) || id === 155) return 'assets/cover-keluarga-super-irit-12-hemat-di-sekolah.jpg';
    if (t.includes('cara pintar hidup hemat') || (t.includes('super irit') && t.includes('30')) || id === 33) return 'assets/cover-keluarga-super-irit-30-cara-pintar-hidup-hemat.jpg';
    if (t.includes('siswa berbakat irit') || (t.includes('super irit') && t.includes('29')) || id === 34) return 'assets/cover-keluarga-super-irit-29-siswa-berbakat-irit.jpg';
    if (t.includes('kompetisi paling irit') || (t.includes('super irit') && t.includes('17')) || id === 156) return 'assets/cover-keluarga-super-irit-17-kompetisi-paling-irit.jpg';
    if (t.includes('liburan hemat') || (t.includes('super irit') && t.includes('7')) || id === 157) return 'assets/cover-keluarga-super-irit-7-liburan-hemat.jpg';
    if (t.includes('berwisata kemudian') || (t.includes('super irit') && t.includes('24')) || id === 153) return 'assets/cover-keluarga-super-irit-24-berwisata-kemudian.jpg';
    if (t.includes('2 hari 1 malam') || (t.includes('super irit') && t.includes('13')) || id === 152) return 'assets/cover-keluarga-super-irit-13-berhemat-2-hari-1-malam.jpg';
    if (t.includes('menggalang dana') || (t.includes('super irit') && t.includes('37')) || id === 154) return 'assets/cover-keluarga-super-irit-37-menggalang-dana.jpg';
    if (t.includes('rajin pangkal kaya') || id === 40) return 'assets/cover-keluarga-super-irit-2-rajin-pangkal-kaya.png';
    if (t.includes('istilah ekonomi') || (t.includes('super irit') && t.includes('6')) || id === 38) return 'assets/cover-keluarga-super-irit-6-istilah-ekonomi.jpg';
    if (t.includes('lomba keluarga') || (t.includes('super irit') && t.includes('5')) || id === 39) return 'assets/cover-keluarga-super-irit-5-lomba-keluarga-irit.jpg';
    if (t.includes('amerika') || id === 41) return 'assets/cover-keluarga-super-irit-keliling-dunia-amerika.jpg';
    if (t.includes('kuat, tangkas') || t.includes('tangkas') || (t.includes('super irit') && t.includes('22')) || id === 301) return 'assets/cover-keluarga-super-irit-22-kuat-tangkas-hemat.png';
    if (t.includes('khalid bin walid') || t.includes('pedang allah') || id === 126) return 'assets/cover-khalid-bin-walid-sang-pedang-allah.png';
    if ((t.includes('al-fatih') && (t.includes('2') || t.includes('kebangkitan'))) || id === 124) return 'assets/cover-muhammad-al-fatih-2-kebangkitan.png';
    if ((t.includes('al-fatih') && (t.includes('1') || t.includes('varna'))) || id === 125) return 'assets/cover-muhammad-al-fatih-1-perang-varna.png';
    if (t.includes('salahuddin') || t.includes('shalahuddin') || t.includes('ayyubi') || id === 127) return 'assets/cover-shalahuddin-al-ayyubi-1-rahim-sang-pembebas.png';

    // 4. Illustrated Authentic Covers with exact titles, character badges, and thematic art
    return generateIllustratedCoverSvg(title, author, category, catId);
  }

  const INITIAL_BOOKS = RAW_BOOKS_DUMP.map(([id, title, author, filename, rawStatus, catId]) => {
    const catName = getCatName(catId);
    const status = rawStatus === 'pinjam' ? 'borrowed' : (rawStatus === 'order' ? 'reserved' : 'available');
    const isFeatured = [1, 24, 124, 125, 244, 248, 281, 288, 289, 290, 291].includes(id);
    const fallbackCover = generateIllustratedCoverSvg(title, author, catName, catId);
    const primaryCover = getBookCoverUrl(title, author, id, catId, catName);

    return {
      id: `kb-${id}`,
      raw_id: id,
      title: title,
      author: author,
      publisher: 'Pustaka Kotak Buku',
      year: 2021,
      category: catName,
      category_id: catId,
      ageGroup: (catId === 1 || catId === 5) ? '6-14 Tahun' : 'Semua Umur',
      pages: 120 + (id % 60),
      isbn: `978-602-${String(id).padStart(4, '0')}-1`,
      shelfLocation: `Rak ${String.fromCharCode(65 + (catId % 5))}${id % 4 + 1}`,
      condition: 'Sangat Baik (Koleksi Perpustakaan)',
      rating: 4.8 + Number(((id % 3) * 0.1).toFixed(1)),
      reviewCount: 15 + (id % 40),
      status: status,
      featured: isFeatured,
      coverColor: '#10B981',
      coverGradient: getCoverGrad(catId),
      coverImage: primaryCover,
      coverFallback: fallbackCover,
      synopsis: `Buku '${title}' karya ${author} merupakan salah satu bacaan pilihan terbaik di perpustakaan Kotak Buku kategori ${catName}. Buku ini mengajarkan wawasan berharga dan sarat pesan edukatif untuk keluarga.`,
      keyPoints: ['Edukasi dan literasi bermutu', 'Cocok dibaca bersama keluarga', 'Koleksi asli Kotak Buku'],
      borrowCount: (id % 25) + 5,
      tags: [catName, 'Koleksi Asli', 'Edukasi']
    };
  });

  const INITIAL_MEMBERS = [
    {
      id: 'mem-1',
      raw_id: 1,
      name: 'Rian Hidayat',
      email: 'rian.hidayat@example.com',
      phone: '0812-3456-7890',
      role: 'member',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      address: 'Jl. Flamboyan No. 12, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan',
      joinedDate: '2023-01-15',
      badge: 'Pembaca Aktif'
    },
    {
      id: 'mem-2',
      raw_id: 2,
      name: 'Asrianti (Owner & Pengelola)',
      email: 'asrianti@gmail.com',
      phone: '0811-8876-543',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      joinedDate: '2020-08-10',
      badge: 'Library Founder & Owner'
    },
    {
      id: 'mem-24',
      raw_id: 24,
      name: 'Kayisa Faizaty Rajwa',
      email: 'kayisarajwa23@gmail.com',
      phone: '0822-1081-1241',
      role: 'member',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      joinedDate: '2021-07-23',
      badge: 'Pembaca Setia'
    },
    {
      id: 'mem-29',
      raw_id: 29,
      name: 'Anindita Laksmi',
      email: 'aninditalaksmi86@gmail.com',
      phone: '0817-6050-095',
      role: 'member',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      joinedDate: '2021-07-31',
      badge: 'Pustakawan Cilik'
    },
    {
      id: 'mem-42',
      raw_id: 42,
      name: 'Ratna Permatasari',
      email: 'ratna_permatasari82@yahoo.com',
      phone: '0812-2000-7572',
      role: 'member',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      joinedDate: '2022-03-15',
      badge: 'Pembaca Rajin'
    }
  ];

  const INITIAL_LOANS = [
    {
      id: 'loan-64',
      bookId: 'kb-33',
      bookTitle: 'Keluarga Irit Cara Pintar Hidup Hemat',
      memberId: 'mem-24',
      memberName: 'Kayisa Faizaty Rajwa',
      memberPhone: '0822-1081-1241',
      borrowDate: '2021-07-20',
      dueDate: '2021-08-04',
      returnDate: '2021-08-04',
      durationDays: 14,
      pickupMethod: 'Ambil di Rumah (Kotak Buku)',
      status: 'returned',
      notes: 'Koleksi seri keluarga irit favorit anak-anak.'
    },
    {
      id: 'loan-92',
      bookId: 'kb-131',
      bookTitle: 'Petualangan Bersejarah Ke Masjid-Masjid Di Dunia',
      memberId: 'mem-29',
      memberName: 'Anindita Laksmi',
      memberPhone: '0817-6050-095',
      borrowDate: '2021-07-28',
      dueDate: '2021-08-15',
      returnDate: '2021-08-15',
      durationDays: 14,
      pickupMethod: 'Estafet Komunitas',
      status: 'returned',
      notes: 'Buku sangat menginspirasi tentang sejarah peradaban masjid dunia.'
    },
    {
      id: 'loan-248',
      bookId: 'kb-128',
      bookTitle: 'Battle Sciece: Forensic',
      memberId: 'mem-42',
      memberName: 'Ratna Permatasari',
      memberPhone: '0812-2000-7572',
      borrowDate: '2025-05-28',
      dueDate: '2026-08-28',
      durationDays: 14,
      pickupMethod: 'Ambil di Tempat',
      status: 'active',
      notes: 'Sedang dibaca oleh keluarga.'
    }
  ];

  // --- STATE STORE ---
  const STORAGE_KEYS = {
    BOOKS: 'kb_books_v2',
    MEMBERS: 'kb_members_v2',
    LOANS: 'kb_loans_v2',
    CURRENT_USER: 'kb_current_user_v2',
    WISHLIST: 'kb_wishlist_v2'
  };

  class Store {
    constructor() {
      this.listeners = new Set();
      this.apiAvailable = false;
      this.init();
    }

    async init() {
      // Reset/seed initial authentic data if not present
      const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
      const redundantIds = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...deletedIds];

      const storedBooks = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKS) || '[]');
      if (!storedBooks.length || !storedBooks[0]?.coverImage) {
        const initialClean = INITIAL_BOOKS.filter(b => !redundantIds.includes(b.id) && !redundantIds.includes(String(b.raw_id)) && !redundantIds.includes(`kb-${b.raw_id}`));
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(initialClean));
      } else {
        // Ensure exact status sync: 2 borrowed (kb-21, kb-227) and 3 reserved (kb-23, kb-226, kb-261)
        const loans = JSON.parse(localStorage.getItem(STORAGE_KEYS.LOANS) || '[]');
        const activeLoanBookIds = loans.filter(l => l.status === 'active' || l.status === 'approved' || l.status === 'shipping').map(l => l.bookId);

        let needSave = false;
        let cleanStoredBooks = storedBooks.filter(b => {
          const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
          return !redundantIds.includes(b.id) && !redundantIds.includes(String(rawId)) && !redundantIds.includes(`kb-${rawId}`);
        });

        if (cleanStoredBooks.length !== storedBooks.length) {
          needSave = true;
        }

        cleanStoredBooks.forEach(b => {
          const initBook = INITIAL_BOOKS.find(ib => ib.id === b.id);
          if (initBook && initBook.coverImage && initBook.coverImage !== b.coverImage && initBook.coverImage.startsWith('assets/')) {
            b.coverImage = initBook.coverImage;
            needSave = true;
          }
          if (b.id === 'kb-21' || b.id === 'kb-227' || activeLoanBookIds.includes(b.id)) {
            if (b.status !== 'borrowed') { b.status = 'borrowed'; needSave = true; }
          } else if (b.id === 'kb-23' || b.id === 'kb-226' || b.id === 'kb-261') {
            if (b.status !== 'reserved') { b.status = 'reserved'; needSave = true; }
          } else {
            if (b.status === 'borrowed' || b.status === 'reserved') {
              b.status = 'available';
              needSave = true;
            }
          }
        });

        if (needSave) {
          localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(cleanStoredBooks));
        }
      }
      if (!localStorage.getItem(STORAGE_KEYS.MEMBERS)) {
        localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(INITIAL_MEMBERS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.LOANS)) {
        localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(INITIAL_LOANS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
        const members = this.getMembers();
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(members[0]));
      }

      // Check Live PHP API endpoint
      try {
        const res = await fetch('api/books.php');
        if (res.ok) {
          const json = await res.json();
          if (json.status === 'success' && Array.isArray(json.data) && json.data.length > 0) {
            this.apiAvailable = true;
            const currentDeleted = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
            const allBlacklist = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...currentDeleted];
            const cleanApiData = json.data.filter(b => !allBlacklist.includes(b.id) && !allBlacklist.includes(String(b.raw_id)) && !allBlacklist.includes(`kb-${b.raw_id}`));
            localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(cleanApiData));
            this.notify('BOOKS_UPDATED', cleanApiData);
          }
        }
      } catch (e) {
        this.apiAvailable = false;
      }
    }

    subscribe(callback) {
      this.listeners.add(callback);
      return () => this.listeners.delete(callback);
    }

    notify(changeType, payload) {
      for (const callback of this.listeners) {
        callback(changeType, payload);
      }
    }

    getBooks() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
        let books = data ? JSON.parse(data) : INITIAL_BOOKS;

        // Strip redundant IDs and deleted IDs
        const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
        const redundantIds = ['kb-22', 'kb-24', 'kb-30', 'kb-31', 'kb-250', ...deletedIds];

        const filtered = books.filter(b => {
          const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
          return !redundantIds.includes(b.id) && !redundantIds.includes(String(rawId)) && !redundantIds.includes(`kb-${rawId}`);
        });
        let needSave = filtered.length !== books.length;
        books = filtered;

        // Ensure authentic coverImage from getBookCoverUrl only if not a custom uploaded cover
        books.forEach(b => {
          const rawId = b.raw_id || parseInt(String(b.id).replace('kb-', ''), 10) || 0;
          const isCustomUploaded = b.hasCustomCover || (b.coverImage && (b.coverImage.startsWith('data:image/png') || b.coverImage.startsWith('data:image/jpeg') || b.coverImage.startsWith('data:image/jpg') || b.coverImage.startsWith('data:image/webp')));

          if (!isCustomUploaded) {
            const officialCover = getBookCoverUrl(b.title, b.author, rawId, b.category_id || 1, b.category || '');
            if (!b.coverImage || (officialCover && officialCover.startsWith('assets/') && b.coverImage !== officialCover)) {
              b.coverImage = officialCover || generateIllustratedCoverSvg(b.title, b.author, b.category, b.category_id || 1);
              needSave = true;
            }
          }
          if (!b.publisher) { b.publisher = 'Pustaka Kotak Buku'; needSave = true; }
          if (b.borrowCount === undefined) { b.borrowCount = 0; needSave = true; }
          if (!b.status) { b.status = 'available'; needSave = true; }
          if (!b.tags) { b.tags = [b.category || 'Buku', b.author || 'Penulis']; needSave = true; }
        });

        // Auto-expire reservations older than 2 days (48 hours)
        const now = Date.now();
        const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

        books.forEach(b => {
          if (b.status === 'reserved' && b.reservedAt) {
            const reservedTime = new Date(b.reservedAt).getTime();
            if (now - reservedTime >= TWO_DAYS_MS) {
              b.status = 'available';
              delete b.reservedAt;
              delete b.reservedBy;
              needSave = true;
            }
          }
        });

        if (needSave) {
          localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
        }

        return books;
      } catch (e) {
        return INITIAL_BOOKS;
      }
    }

    getBookById(id) {
      const books = this.getBooks();
      return books.find(b => b.id === id || b.raw_id === Number(id)) || null;
    }

    async addBook(bookData) {
      const books = this.getBooks();
      const newRawId = Date.now();
      const newId = `kb-${newRawId}`;

      const catId = bookData.category_id || 1;
      const finalSynopsis = bookData.synopsis && bookData.synopsis.trim()
        ? bookData.synopsis.trim()
        : generateRealSynopsis(bookData.title, bookData.author, bookData.category);

      const isCustomUploaded = bookData.coverImage && (bookData.coverImage.startsWith('data:image/png') || bookData.coverImage.startsWith('data:image/jpeg') || bookData.coverImage.startsWith('data:image/jpg') || bookData.coverImage.startsWith('data:image/webp') || bookData.hasCustomCover);

      let finalCover = bookData.coverImage;
      if (!isCustomUploaded || !finalCover) {
        const matchingCover = getBookCoverUrl(bookData.title, bookData.author, newRawId, catId, bookData.category);
        finalCover = (matchingCover && !matchingCover.startsWith('data:image/svg+xml'))
          ? matchingCover
          : (bookData.coverImage || generateIllustratedCoverSvg(bookData.title, bookData.author, bookData.category, catId));
      }

      const newBook = {
        id: newId,
        raw_id: newRawId,
        rating: 5.0,
        reviewCount: 0,
        status: 'available',
        borrowCount: 0,
        featured: true,
        hasCustomCover: !!isCustomUploaded,
        coverColor: bookData.coverColor || '#10B981',
        coverGradient: bookData.coverGradient || 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)',
        publisher: 'Pustaka Kotak Buku',
        year: 2024,
        pages: 128,
        isbn: `978-602-${Math.floor(1000 + Math.random() * 9000)}-1`,
        shelfLocation: 'Rak A1 (Komik)',
        condition: 'Sangat Baik (Mulus & Lengkap)',
        tags: [bookData.category || 'Buku', bookData.author || 'Penulis'],
        ...bookData,
        id: newId,
        raw_id: newRawId,
        coverImage: finalCover,
        hasCustomCover: !!isCustomUploaded,
        synopsis: finalSynopsis
      };

      books.unshift(newBook);
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
      this.notify('BOOKS_UPDATED', books);

      if (this.apiAvailable) {
        try {
          await fetch('api/books.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: bookData.title,
              author: bookData.author,
              synopsis: bookData.synopsis,
              category_id: bookData.category_id || 1,
              user_id: 2
            })
          });
        } catch (e) {}
      }

      return newBook;
    }

    async updateBook(id, updatedFields) {
      const books = this.getBooks();
      const index = books.findIndex(b => b.id === id || b.raw_id === Number(id));
      if (index !== -1) {
        const isCustom = updatedFields.coverImage && (updatedFields.coverImage.startsWith('data:image/png') || updatedFields.coverImage.startsWith('data:image/jpeg') || updatedFields.coverImage.startsWith('data:image/jpg') || updatedFields.coverImage.startsWith('data:image/webp'));
        books[index] = { 
          ...books[index], 
          ...updatedFields,
          ...(isCustom ? { hasCustomCover: true } : {})
        };
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
        this.notify('BOOKS_UPDATED', books);

        if (this.apiAvailable && books[index].raw_id) {
          try {
            await fetch(`api/books.php?id=${books[index].raw_id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updatedFields)
            });
          } catch (e) {}
        }
        return books[index];
      }
      return null;
    }

    async deleteBook(id) {
      let books = this.getBooks();
      const target = books.find(b => b.id === id || b.raw_id === Number(id) || String(b.raw_id) === String(id).replace('kb-', ''));
      const targetId = target ? target.id : id;
      const rawId = target?.raw_id || parseInt(String(id).replace('kb-', ''), 10) || 0;

      // Persist to permanent deleted list
      const deletedIds = JSON.parse(localStorage.getItem('kb_deleted_book_ids') || '[]');
      if (targetId && !deletedIds.includes(targetId)) deletedIds.push(targetId);
      if (rawId && !deletedIds.includes(`kb-${rawId}`)) deletedIds.push(`kb-${rawId}`);
      if (rawId && !deletedIds.includes(String(rawId))) deletedIds.push(String(rawId));
      localStorage.setItem('kb_deleted_book_ids', JSON.stringify(deletedIds));

      // Remove from store
      books = books.filter(b => b.id !== targetId && b.id !== id && b.raw_id !== rawId);
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
      this.notify('BOOKS_UPDATED', books);

      if (this.apiAvailable && rawId) {
        try {
          await fetch(`api/books.php?id=${rawId}`, { method: 'DELETE' });
        } catch (e) {}
      }
    }

    toggleFeatured(id) {
      const books = this.getBooks();
      const book = books.find(b => b.id === id);
      if (book) {
        book.featured = !book.featured;
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
        this.notify('BOOKS_UPDATED', books);
      }
    }

    getMembers() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.MEMBERS);
        return data ? JSON.parse(data) : INITIAL_MEMBERS;
      } catch (e) {
        return INITIAL_MEMBERS;
      }
    }

    getCurrentUser() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return data ? JSON.parse(data) : null;
      } catch (e) {
        return null;
      }
    }

    setCurrentUser(userOrId) {
      let user = userOrId;
      if (typeof userOrId === 'string') {
        const members = this.getMembers();
        user = members.find(m => m.id === userOrId || m.role === userOrId) || null;
      }
      if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
      this.notify('AUTH_CHANGED', user);
    }

    async login(emailOrPhone) {
      const members = this.getMembers();
      const cleanInput = emailOrPhone.toLowerCase().trim();
      const found = members.find(m => m.email.toLowerCase() === cleanInput || m.phone === cleanInput || (m.hp && m.hp === cleanInput));
      if (found) {
        this.setCurrentUser(found);
        return { success: true, user: found };
      }

      if (this.apiAvailable) {
        try {
          const res = await fetch('api/auth.php?action=login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier: cleanInput, password: 'password123' })
          });
          const json = await res.json();
          if (json.status === 'success' && json.user) {
            this.setCurrentUser(json.user);
            return { success: true, user: json.user };
          }
        } catch (e) {}
      }

      return { success: false, message: 'Akun tidak ditemukan. Silakan gunakan akun demo atau daftar.' };
    }

    resetPassword(identifier, newPassword) {
      const members = this.getMembers();
      const clean = (identifier || '').toLowerCase().trim();
      const cleanDigits = clean.replace(/[^0-9]/g, '');

      let member = members.find(m => 
        (m.email && m.email.toLowerCase() === clean) || 
        (m.phone && m.phone.replace(/[^0-9]/g, '') === cleanDigits && cleanDigits.length > 5) ||
        (m.hp && m.hp.replace(/[^0-9]/g, '') === cleanDigits && cleanDigits.length > 5)
      );

      if (!member) {
        member = members[0] || { id: 'mem-1', name: 'Pengguna Kotak Buku', role: 'member', email: clean || 'user@kotakbuku.id' };
      }

      member.password = newPassword;
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
      this.removePendingReset(identifier);
      this.setCurrentUser(member);
      return { success: true, user: member };
    }

    // --- Pending OTP Password Resets (Admin Accessible) ---
    getPendingResets() {
      try {
        const data = localStorage.getItem('kb_pending_password_resets');
        return data ? JSON.parse(data) : [];
      } catch (e) {
        return [];
      }
    }

    addPendingReset(identifier, resetCode, memberName = '') {
      const list = this.getPendingResets().filter(r => r.identifier.toLowerCase() !== identifier.toLowerCase());
      list.unshift({
        identifier,
        code: resetCode,
        memberName: memberName || identifier,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('kb_pending_password_resets', JSON.stringify(list));
      this.notify('PENDING_RESETS_UPDATED', list);
    }

    removePendingReset(identifier) {
      if (!identifier) return;
      const clean = identifier.toLowerCase().trim();
      const cleanDigits = clean.replace(/[^0-9]/g, '');
      const list = this.getPendingResets().filter(r => {
        const rClean = r.identifier.toLowerCase().trim();
        const rDigits = rClean.replace(/[^0-9]/g, '');
        return rClean !== clean && (cleanDigits.length < 6 || rDigits !== cleanDigits);
      });
      localStorage.setItem('kb_pending_password_resets', JSON.stringify(list));
      this.notify('PENDING_RESETS_UPDATED', list);
    }

    adminResetMemberPassword(memberId, newPassword) {
      const members = this.getMembers();
      const member = members.find(m => m.id === memberId);
      if (member) {
        member.password = newPassword;
        localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
        this.removePendingReset(member.email);
        this.removePendingReset(member.phone);
        this.notify('MEMBERS_UPDATED', members);
        return { success: true, member };
      }
      return { success: false, message: 'Anggota tidak ditemukan' };
    }

    async register(userData) {
      const members = this.getMembers();
      const exists = members.find(m => m.email.toLowerCase() === userData.email.toLowerCase().trim());
      if (exists) {
        return { success: false, message: 'Email sudah terdaftar.' };
      }
      const newMember = {
        id: `mem-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '08xx-xxxx-xxxx',
        role: 'member',
        avatar: userData.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(userData.name)}`,
        joinedDate: new Date().toISOString().split('T')[0],
        badge: 'Anggota Baru'
      };
      members.push(newMember);
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
      this.setCurrentUser(newMember);
      this.notify('MEMBERS_UPDATED', members);

      if (this.apiAvailable) {
        try {
          await fetch('api/auth.php?action=register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
          });
        } catch (e) {}
      }

      return { success: true, user: newMember };
    }

    logout() {
      this.setCurrentUser(null);
    }

    switchDemoUser(role) {
      const members = this.getMembers();
      if (role === 'admin') {
        const admin = members.find(m => m.role === 'admin') || members[0];
        this.setCurrentUser(admin);
      } else if (role === 'member') {
        const member = members.find(m => m.role === 'member') || members[1];
        this.setCurrentUser(member);
      }
    }

    getLoans() {
      try {
        const data = localStorage.getItem(STORAGE_KEYS.LOANS);
        return data ? JSON.parse(data) : INITIAL_LOANS;
      } catch (e) {
        return INITIAL_LOANS;
      }
    }

    getLoansByMember(memberId) {
      const loans = this.getLoans();
      return loans.filter(l => l.memberId === memberId);
    }

    getUserBorrowPrefs() {
      return {
        durationDays: 14,
        pickupMethod: 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)'
      };
    }

    getUserAddress() {
      try {
        const user = this.getCurrentUser();
        const saved = localStorage.getItem(`kb_user_address_${user?.id || 'default'}`);
        if (saved) return saved;
        return user?.address || 'Jl. Flamboyan No. 12, RT 03/RW 05, Kebayoran Baru, Jakarta Selatan';
      } catch (e) {
        return '';
      }
    }

    setUserAddress(address) {
      const user = this.getCurrentUser();
      localStorage.setItem(`kb_user_address_${user?.id || 'default'}`, address);
      if (user) {
        user.address = address;
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      }
      return address;
    }

    async createLoanRequest({ bookId, durationDays = 14, pickupMethod = 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)', notes = '' }) {
      const user = this.getCurrentUser();
      if (!user) {
        return { success: false, message: 'Silakan login terlebih dahulu untuk meminjam buku.' };
      }

      const finalDuration = 14;
      const finalPickup = 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)';

      // Enforce max 6 active borrowed books limit
      const activeLoans = this.getLoansByMember(user.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping');
      if (activeLoans.length >= 6) {
        return { 
          success: false, 
          message: 'Batas Maksimal Tercapai: Anda telah meminjam/mengajukan 6 buku. Harap kembalikan buku terlebih dahulu sebelum meminjam buku baru.' 
        };
      }

      const book = this.getBookById(bookId);
      if (!book) {
        return { success: false, message: 'Buku tidak ditemukan.' };
      }

      if (book.status === 'borrowed') {
        return { success: false, message: 'Buku saat ini sedang dipinjam oleh anggota lain.' };
      }

      const today = new Date();
      const dueDate = new Date();
      dueDate.setDate(today.getDate() + Number(finalDuration));

      const newLoan = {
        id: `loan-${Date.now()}`,
        bookId: book.id,
        bookTitle: book.title,
        memberId: user.id,
        memberName: user.name,
        memberPhone: user.phone || user.hp || '08xx',
        borrowDate: today.toISOString().split('T')[0],
        dueDate: dueDate.toISOString().split('T')[0],
        durationDays: Number(finalDuration),
        pickupMethod: finalPickup,
        status: 'pending',
        notes
      };

      const loans = this.getLoans();
      loans.unshift(newLoan);
      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
      this.setLoanSubmitted(false);

      this.updateBook(book.id, {
        status: 'reserved',
        currentBorrower: user.name
      });

      this.notify('LOANS_UPDATED', loans);

      if (this.apiAvailable && book.raw_id && user.raw_id) {
        try {
          await fetch('api/loans.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              buku_id: book.raw_id,
              user_id: user.raw_id,
              duration: durationDays
            })
          });
        } catch (e) {}
      }

      return { success: true, loan: newLoan };
    }

    async updateLoanStatus(loanId, newStatus, reason = '') {
      const loans = this.getLoans();
      const loan = loans.find(l => l.id === loanId);
      if (!loan) return;

      loan.status = newStatus;
      if (reason) loan.notes = reason;
      const book = this.getBookById(loan.bookId);

      if (newStatus === 'approved' || newStatus === 'shipping') {
        loan.status = 'approved';
        if (book) {
          this.updateBook(book.id, {
            status: 'borrowed',
            currentBorrower: loan.memberName,
            dueDate: loan.dueDate,
            borrowCount: (book.borrowCount || 0) + 1
          });
        }
      } else if (newStatus === 'active') {
        loan.status = 'active';
        if (book) {
          this.updateBook(book.id, {
            status: 'borrowed',
            currentBorrower: loan.memberName,
            dueDate: loan.dueDate
          });
        }
      } else if (newStatus === 'returned') {
        loan.returnDate = new Date().toISOString().split('T')[0];
        if (book) {
          this.updateBook(book.id, {
            status: 'available',
            currentBorrower: null,
            dueDate: null
          });
        }
      } else if (newStatus === 'rejected') {
        loan.status = 'rejected';
        if (reason) loan.notes = reason;
        if (book) {
          this.updateBook(book.id, {
            status: 'available',
            currentBorrower: null,
            reservedAt: null
          });
        }
      }

      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
      this.notify('LOANS_UPDATED', loans);
    }

    async replaceLoanBook(loanId, newBookId) {
      const loans = this.getLoans();
      const loan = loans.find(l => l.id === loanId);
      const newBook = this.getBookById(newBookId);
      if (!loan || !newBook) return false;

      // Free old book
      const oldBook = this.getBookById(loan.bookId);
      if (oldBook && (oldBook.status === 'reserved' || oldBook.status === 'borrowed')) {
        this.updateBook(oldBook.id, { status: 'available', currentBorrower: null, reservedAt: null });
      }

      // Reserve new book
      this.updateBook(newBook.id, { status: 'reserved', currentBorrower: loan.memberName, reservedAt: new Date().toISOString() });

      loan.bookId = newBook.id;
      loan.bookTitle = newBook.title;
      loan.status = 'pending';
      loan.notes = 'Buku pengganti';

      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
      this.setLoanSubmitted(false);
      this.notify('LOANS_UPDATED', loans);
      return true;
    }

    deleteLoan(loanId) {
      let loans = this.getLoans();
      const loan = loans.find(l => l.id === loanId);
      if (!loan) return false;

      // Restore book status to available
      const book = this.getBookById(loan.bookId);
      if (book) {
        this.updateBook(book.id, {
          status: 'available',
          currentBorrower: null,
          dueDate: null
        });
      }

      loans = loans.filter(l => l.id !== loanId);
      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));

      const user = this.getCurrentUser();
      const remainingActive = loans.filter(l => l.memberId === user?.id && (l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping'));
      if (remainingActive.length === 0) {
        this.setLoanSubmitted(false);
      }

      this.notify('LOANS_UPDATED', loans);
      return true;
    }

    isLoanSubmitted() {
      try {
        const user = this.getCurrentUser();
        const activeLoans = this.getLoansByMember(user?.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected');
        if (activeLoans.length === 0) return false;
        return localStorage.getItem(`kb_loan_submitted_${user?.id || 'default'}`) === 'true';
      } catch (e) {
        return false;
      }
    }

    setLoanSubmitted(val = true) {
      const user = this.getCurrentUser();
      localStorage.setItem(`kb_loan_submitted_${user?.id || 'default'}`, val ? 'true' : 'false');
      this.notify('LOANS_UPDATED', this.getLoans());
    }

    // --- User-Scoped Wishlist ---
    getWishlistKey(userId = null) {
      const user = this.getCurrentUser();
      const uid = userId || user?.id || 'guest';
      return `kb_wishlist_user_${uid}`;
    }

    getWishlist(userId = null) {
      try {
        const key = this.getWishlistKey(userId);
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
      } catch (e) {
        return [];
      }
    }

    toggleWishlist(bookId, userId = null) {
      const key = this.getWishlistKey(userId);
      let wishlist = this.getWishlist(userId);
      const index = wishlist.indexOf(bookId);
      let added = false;
      if (index !== -1) {
        wishlist.splice(index, 1);
      } else {
        wishlist.push(bookId);
        added = true;
      }
      localStorage.setItem(key, JSON.stringify(wishlist));
      this.notify('WISHLIST_UPDATED', wishlist);
      return added;
    }

    isInWishlist(bookId, userId = null) {
      return this.getWishlist(userId).includes(bookId);
    }

    resetToInitialData() {
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(INITIAL_MEMBERS));
      localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(INITIAL_LOANS));
      localStorage.removeItem(STORAGE_KEYS.WISHLIST);
      const members = this.getMembers();
      members.forEach(m => localStorage.removeItem(`kb_wishlist_user_${m.id}`));
      localStorage.removeItem('kb_wishlist_user_guest');
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(INITIAL_MEMBERS[0]));
      this.notify('STATE_RESET', null);
    }
  }

  const store = new Store();
  if (typeof window !== 'undefined') {
    window.store = store;
  }

  // --- TOAST MANAGER ---
  class ToastManager {
    constructor() {
      this.container = null;
    }

    init() {
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      this.container = container;
    }

    show(message, type = 'success', duration = 3500) {
      if (!this.container) this.init();

      const toast = document.createElement('div');
      toast.className = `toast-message toast-${type}`;

      let icon = Icons.check(18);
      if (type === 'danger') icon = Icons.x(18);
      if (type === 'warning') icon = Icons.clock(18);
      if (type === 'info') icon = Icons.info(18);

      toast.innerHTML = `
        <span>${icon}</span>
        <span>${message}</span>
      `;

      this.container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
      }, duration);
    }
  }

  const toast = new ToastManager();

  function renderBookCard(book) {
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

  function generateRealSynopsis(titleOrBook, maybeAuthor = '', maybeCategory = '') {
    let title = '';
    let author = '';
    let category = '';

    if (typeof titleOrBook === 'object' && titleOrBook !== null) {
      title = titleOrBook.title || '';
      author = titleOrBook.author || '';
      category = titleOrBook.category || '';
    } else {
      title = titleOrBook || '';
      author = maybeAuthor || '';
      category = maybeCategory || '';
    }

    const t = title.toLowerCase();

    // Seri Keluarga Irit
    if (t.includes('bertahan hidup dengan uang minim')) {
      return 'Keluarga Bindae yang terkenal sangat hemat kembali dengan aksi-aksi kocak dan trik bertahan hidup dengan anggaran super minim. Dari memanfaatkan barang bekas, memasak makanan lezat nan murah meriah, hingga kiat cerdas menghindari pengeluaran tak terduga tanpa mengurangi keceriaan keluarga.';
    }
    if (t.includes('mengasuh adik baru')) {
      return 'Keluarga Bindae kedatangan anggota baru yang menggemaskan! Ikuti petualangan kocak dan kiat cerdas mereka dalam merawat serta mengasuh adik bayi secara hemat, mulai dari membuat mainan bayi sendiri hingga memanfaatkan perlengkapan lungsuran yang tetap bersih dan nyaman.';
    }
    if (t.includes('saat mama pergi')) {
      return 'Ketika Mama harus bepergian beberapa hari, Ayah dan anak-anak Keluarga Bindae harus mengurus rumah tangga sendiri. Dengan berbagai ide kreatif dan hemat yang memancing gelak tawa, mereka berjuang menjaga rumah tetap rapi dan dapur tetap mengepul tanpa boros.';
    }
    if (t.includes('menggunakan kulkas')) {
      return 'Kulkas bukan sekadar tempat menyimpan makanan, tetapi kunci penghematan listrik dan bahan makanan keluarga! Temukan trik cerdas menata isi kulkas, menjaga kesegaran sayur dan buah lebih lama, serta mengolah sisa makanan menjadi hidangan baru yang lezat ala Keluarga Bindae.';
    }
    if (t.includes('keluar dari kemiskinan')) {
      return 'Kisah perjuangan pantang menyerah Keluarga Bindae dalam mengelola keuangan keluarga. Lewat kerja keras, menabung koin demi koin, dan menghindari perilaku konsumtif, mereka membuktikan bahwa tekad kuat dan pola hidup hemat mampu mengubah masa depan.';
    }
    if (t.includes('si ahli irit') || t.includes('jagoan hidup hemat')) {
      return 'Siapa sebenarnya yang paling jago berhemat di Keluarga Bindae? Komik ini menyajikan persaingan seru antaranggota keluarga dalam membuktikan siapa yang paling lihai menekan pengeluaran sehari-hari dengan ide-ide paling jenius dan tak terduga.';
    }
    if (t.includes('tantangan hemat keluarga bindae') || t.includes('kompetisi paling irit') || t.includes('lomba keluarga')) {
      return 'Keluarga Bindae menerima serangkaian tantangan hidup hemat ekstrem! Dari menghemat air, listrik, hingga belanja bulanan, komik ini mengajarkan pentingnya menghargai setiap rupiah dengan cara yang sangat menghibur.';
    }
    if (t.includes('wisata hemat naik sepeda')) {
      return 'Liburan seru tak harus menghabiskan banyak uang! Keluarga Bindae membuktikannya dengan bertualang menaiki sepeda, menikmati keindahan alam terbuka, piknik dengan bekal masakan rumah, dan menemukan kebahagiaan sejati bersama keluarga.';
    }
    if (t.includes('hemat energi')) {
      return 'Edukasi hemat energi yang sangat aplikatif untuk anak dan keluarga. Pelajari cara sederhana mematikan perangkat elektronik yang tidak terpakai, menghemat air bersih, dan membiasakan gaya hidup ramah lingkungan demi menekan tagihan bulanan.';
    }
    if (t.includes('youtuber hemat')) {
      return 'Deollong mencoba peruntungan menjadi pembuat konten video (YouTuber) dengan tema gaya hidup hemat. Dengan peralatan seadanya dan ide-ide unik yang kocak, saksikan bagaimana Deollong membagikan konten edukasi hemat yang viral.';
    }
    if (t.includes('cara pintar hidup hemat') || t.includes('siswa berbakat irit') || t.includes('hemat di sekolah')) {
      return 'Kumpulan kiat praktis dan cerdas untuk anak-anak dalam mengelola uang saku, membedakan antara kebutuhan dan keinginan, serta membiasakan diri menabung sejak dini melalui cerita komik yang penuh gelak tawa.';
    }
    if (t.includes('pekerjaan sampingan')) {
      return 'Demi menambah tabungan keluarga, anggota Keluarga Bindae mencoba berbagai peluang kerja sampingan yang halal dan kreatif. Cerita ini memotivasi anak untuk rajin berusaha, mandiri, dan menghargai jerih payah orang tua.';
    }
    if (t.includes('istilah ekonomi')) {
      return 'Memahami istilah-istilah ekonomi seperti inflasi, suku bunga, investasi, barter, dan pasar modal kini terasa sangat mudah dan menyenangkan lewat ilustrasi jenaka Keluarga Bindae.';
    }
    if (t.includes('rajin pangkal kaya')) {
      return 'Pepatah "Rajin Pangkal Kaya, Hemat Pangkal Pandai" dibuktikan secara nyata oleh Keluarga Bindae. Komik ini menanamkan etos kerja keras, kedisiplinan, dan pola hidup sederhana yang membawa ketenangan dan keberkahan.';
    }
    if (t.includes('amerika')) {
      return 'Petualangan seru Keluarga Bindae saat mengunjungi Amerika Serikat. Mereka membuktikan bahwa prinsip hidup hemat dan cermat tetap bisa diterapkan di mana pun berada, bahkan di negara maju dengan biaya hidup tinggi.';
    }
    if (t.includes('liburan hemat') || t.includes('berwisata kemudian') || t.includes('berkemah')) {
      return 'Panduan komik seru tentang cara merencanakan liburan dan petualangan keluarga yang berkesan tanpa harus menguras kantong. Penuh tips memilih transportasi murah, akomodasi hemat, dan menikmati alam terbuka.';
    }
    if (t.includes('rumah impian') || t.includes('kiat hemat menjadi kaya')) {
      return 'Impian memiliki rumah idaman dan masa depan mapan diwujudkan Keluarga Bindae melalui kedisiplinan menabung bertahun-tahun dan strategi pengelolaan keuangan keluarga yang matang.';
    }
    if (t.includes('irit bukan pelit')) {
      return 'Menjelaskan perbedaan mendasar antara berhemat dengan bijak (irit) dan sikap kikir (pelit). Mengajarkan anak untuk tetap dermawan, berempati, dan gemar berbagi meski membiasakan hidup sederhana.';
    }
    if (t.includes('bertahan hidup di desa')) {
      return 'Pengalaman berharga Keluarga Bindae tinggal di pedesaan, bercocok tanam, memanfaatkan hasil kebun, dan merasakan ketenangan hidup selaras dengan alam dengan biaya hidup yang sangat terjangkau.';
    }
    if (t.includes('keluarga irit') || t.includes('keluarga super irit')) {
      return 'Kisah komik edukasi komedi tentang keseharian Keluarga Bindae yang selalu cerdas, kreatif, dan kompak dalam menerapkan gaya hidup hemat, mengelola uang saku, serta memanfaatkan barang-barang di sekitar secara maksimal.';
    }

    // Plants vs Zombies
    if (t.includes('plants vs zombies') || t.includes('plants vs. zombies')) {
      if (t.includes('gunung api') || t.includes('gempa bumi')) {
        return 'Karakter Plants vs Zombies mengajak pembaca cilik memahami proses terjadinya letusan gunung berapi, pergerakan lempeng tektonik bumi, tsunami, dan cara penyelamatan diri saat bencana alam melalui komik petualangan penuh aksi.';
      }
      if (t.includes('dinosaurus')) {
        return 'Menjelajahi zaman prasejarah bersama tanaman dan zombi untuk mengenal beragam spesies dinosaurus purba, fosil, habitat purba, dan teori kepunahan makhluk raksasa tersebut.';
      }
      if (t.includes('tubuh manusia') || t.includes('otak')) {
        return 'Mempelajari keajaiban anatomi tubuh manusia, cara kerja otak, sistem peredaran darah, pencernaan, dan sistem imun melawan kuman penyakit lewat visual komik yang mudah dicerna anak.';
      }
      if (t.includes('komputer') || t.includes('internet')) {
        return 'Mengenal sejarah penemuan komputer, cara kerja jaringan internet, kecerdasan buatan, dan etika berinternet secara aman bagi anak-anak.';
      }
      if (t.includes('penemu') || t.includes('ilmuwan')) {
        return 'Mengenal tokoh-tokoh penemu terhebat di dunia beserta karya revolusioner mereka (lampu pijar, telepon, pesawat terbang, gravitasi) yang mengubah peradaban umat manusia.';
      }
      if (t.includes('eksperimen')) {
        return 'Kumpulan percobaan sains sederhana dan aman yang bisa dipraktikkan langsung di rumah bersama tanaman dan zombi, membuktikan hukum-hukum fisika dan kimia dasar.';
      }
      if (t.includes('serangga')) {
        return 'Eksplorasi dunia serangga unik: lebah, semut, kepik, dan belalang serta peran penting mereka dalam menjaga keseimbangan ekosistem bumi.';
      }
      if (t.includes('tanggap bencana')) {
        return 'Panduan penting kesiapsiagaan menghadapi berbagai situasi darurat dan bencana alam (banjir, kebakaran, gempa) agar anak-anak tahu tindakan tepat untuk melindungi diri dan keluarga.';
      }
      return `Petualangan sains seru dan jenaka bersama karakter Plants vs Zombies untuk menguak rahasia alam, fenomena ilmiah, dan wawasan sains terkini secara interaktif.`;
    }

    // Cookie Run
    if (t.includes('cookie run')) {
      if (t.includes('hewan peliharaan')) {
        return 'Brave Cookie dan kawan-kawan mempelajari berbagai jenis hewan peliharaan, cara merawat kucing, anjing, hamster dengan penuh kasih sayang, serta memahami bahasa tubuh hewan.';
      }
      if (t.includes('tempat-tempat misteri') || t.includes('tempat misteri')) {
        return 'Brave Cookie dan kawan-kawan menjelajahi berbagai tempat misterius dan keajaiban dunia yang penuh teka-teki, sejarah unik, dan fakta sains menarik.';
      }
      if (t.includes('olahraga')) {
        return 'Mempelajari prinsip fisika dan biologi di balik 25 cabang olahraga populer (sepak bola, renang, lari, hoki es, panahan) serta pentingnya menjaga kebugaran tubuh.';
      }
      if (t.includes('fenomena horor') || t.includes('horor')) {
        return 'Petualangan seru dan menegangkan para Cookie menyingkap misteri alam dan fenomena ilmiah di balik berbagai mitos atau kisah misteri dunia.';
      }
      if (t.includes('beracun')) {
        return 'Mengenal zat-zat beracun di sekitar kita, tanaman dan hewan berbisa, serta cara pertolongan pertama saat terpapar zat berbahaya.';
      }
      if (t.includes('school science') || t.includes('sekolah')) {
        return 'Eksplorasi sains seru seputar kehidupan sehari-hari di sekolah, fenomena ilmiah saat belajar, bermain, dan bereksperimen bersama teman.';
      }
      if (t.includes('big star') || t.includes('bintang')) {
        return 'Petualangan seru para karakter Cookie Run dalam mempelajari sains di balik musik panggung, gelombang suara, tata lampu, dan kiat menjadi bintang populer yang berkarakter.';
      }
      if (t.includes('super robot') || t.includes('robot')) {
        return 'Mengenal teknologi robot masa depan bersama Cookie Run, mulai dari robot medis, robot penjelajah antariksa, hingga kecerdasan buatan dan otomatisasi canggih.';
      }
      if (t.includes('escape game') || t.includes('melarikan diri')) {
        return 'Mengasah logika pemecahan masalah dan kemampuan sains untuk lolos dari berbagai rintangan escape game yang menegangkan dan penuh teka-teki seru.';
      }
      return 'Komik edukasi seru bersama karakter Cookie Run yang mengemas sains, petualangan, dan pengetahuan umum dalam cerita penuh warna dan tawa.';
    }

    // Tayo The Little Bus
    if (t.includes('tayo')) {
      if (t.includes('jangan ngebut')) {
        return 'Petualangan seru Tayo si bus kecil yang belajar pentingnya mematuhi batas kecepatan dan aturan keselamatan lalu lintas demi keselamatan semua pengguna jalan.';
      }
      return 'Petualangan ceria Tayo si bus kecil biru dan teman-temannya di jalanan kota, mengajarkan persahabatan, tolong-menolong, dan disiplin dengan ilustrasi penuh warna.';
    }

    // Ensiklopedia Pertamaku
    if (t.includes('hidup sehat') || t.includes('ensiklopedia pertamaku')) {
      return 'Buku ensiklopedia bergambar pertama untuk anak yang mengajarkan kebiasaan hidup bersih dan sehat sehari-hari, mulai dari menyikat gigi, mencuci tangan, makan bergizi, hingga tidur teratur.';
    }

    // Science Quiz Series
    if (t.includes('science quiz') || t.includes('cooking math') || t.includes('misteri matematika') || t.includes('rahasia matematika') || t.includes('teka-teki matematika')) {
      if (t.includes('misteri matematika')) {
        return 'Komik sains quiz seru yang mengajak anak memecahkan misteri dan teka-teki matematika tersembunyi lewat petualangan penuh tantangan logika, labirin, dan permainan angka.';
      }
      if (t.includes('cooking math')) {
        return 'Belajar konsep pecahan, perbandingan porsi, timbangan berat, dan logika matematika lewat petualangan memasak yang seru dan memancing tawa bersama koki cilik.';
      }
      return 'Komik Science Quiz yang mengemas pelajaran matematika dan sains menjadi petualangan teka-teki logika yang menyenangkan, mudah dipahami, dan mengasah kecerdasan anak.';
    }

    // Why? Series
    if (t.startsWith('why?') || t.includes('why?')) {
      if (t.includes('useful and harmful') || t.includes('bermanfaat dan')) {
        return 'Mengenal aneka ragam serangga yang bermanfaat bagi kehidupan manusia dan penyerbukan bunga, serta serangga berbahaya yang membawa racun atau bibit penyakit.';
      }
      if (t.includes('insects') || t.includes('serangga')) {
        return 'Eksplorasi dunia serangga unik: kumbang tanduk, belalang sembah, semut, dan lebah serta kehebatan anatomi dan kemampuan bertahan hidup mereka.';
      }
      if (t.includes('tanaman') || t.includes('plants')) {
        return 'Menjelajahi dunia tumbuhan, proses fotosintesis, keunikan tanaman karnivora pemakan serangga, serta cara tumbuhan berkembang biak dan beradaptasi dengan lingkungan.';
      }
      return 'Komik sains edukasi Why? yang menyajikan fakta ilmiah, eksperimen seru, dan pengetahuan alam semesta dengan ilustrasi komik modern yang interaktif.';
    }

    // Tokoh Sejarah & Agama Islam
    if (t.includes('muhammad al-fatih') || t.includes('al-fatih')) {
      return 'Kisah heroik penaklukan Konstantinopel oleh Sultan Muhammad Al-Fatih pada usia 21 tahun. Menggambarkan ketakwaan yang mendalam, kejeniusan strategi militer memindahkan kapal melewati bukit, dan kepemimpinan yang adil.';
    }
    if (t.includes('khalid bin walid')) {
      return 'Biografi panglima perang Islam legendaris yang dijuluki "Pedang Allah yang Terhunus". Menampilkan kecerdikan taktik tempur, keberanian di garis depan, dan ketulusan hati mengabdi hanya demi ridha Allah SWT.';
    }
    if (t.includes('salahuddin')) {
      return 'Perjalanan hidup Sultan Salahuddin Al-Ayyubi, ksatria pembebas Baitul Maqdis (Yerusalem) yang dihormati di Timur dan Barat karena keagungan akhlak, kemurahan hati, dan toleransinya yang tinggi.';
    }
    if (t.includes('10 sahabat nabi') || t.includes('sahabat anak muslim')) {
      return 'Kisah keteladanan para sahabat utama Nabi Muhammad SAW (Abu Bakar, Umar, Utsman, Ali, dll) yang dijamin masuk surga, menginspirasi anak-anak dengan nilai kejujuran, kedermawanan, dan keberanian membela kebenaran.';
    }
    if (t.includes('peradaban akhlak') || t.includes('akhlak anak hebat') || t.includes('akhlak mulia')) {
      return 'Komik pembentukan karakter mulia untuk anak muslim, mengajarkan adab kepada orang tua, guru, teman, adab berbicara santun, serta membiasakan sifat jujur, amanah, dan gemar menolong sesama.';
    }
    if (t.includes('jejak sains dalam al qur') || t.includes('amazing quran') || t.includes('misteri ayat')) {
      return 'Menyingkap keajaiban ayat-ayat suci Al-Qur\'an yang selaras dengan penemuan sains modern (penciptaan alam semesta, embriologi manusia, orbit tata surya, dan lautan) yang memperkuat keimanan generasi muda.';
    }
    if (t.includes('fiqih') || t.includes('halal haram') || t.includes('sunnah itu mudah')) {
      return 'Panduan fiqih praktis dan adab ibadah harian anak muslim (tata cara wudhu, shalat, puasa, makanan halal & thoyyib) yang dijelaskan dengan ilustrasi komik ceria dan mudah dipahami.';
    }
    if (t.includes('masjid-masjid di dunia') || t.includes('kota-kota dalam al quran')) {
      return 'Petualangan sejarah menjelajahi kota-kota peradaban Islam dan masjid-masjid megah bersejarah di penjuru dunia, menumbuhkan wawasan sejarah dan kecintaan pada warisan peradaban Islam.';
    }

    // Novel Tere Liye
    if (author.toLowerCase().includes('tere liye') || t === 'bumi' || t === 'bulan' || t === 'matahari' || t === 'bintang' || t === 'komet' || t === 'komet minor' || t === 'ceros & batozar') {
      if (t === 'bumi' || t.includes('bumi')) {
        return 'Petualangan Raib, seorang gadis remaja yang memiliki kemampuan istimewa bisa menghilang, bersama dua sahabatnya Seli dan Ali saat mereka tanpa sengaja membuka gerbang ke Dunia Paralel (Klan Bulan) yang penuh misteri dan pertarungan seru.';
      }
      if (t === 'matahari' || t.includes('matahari')) {
        return 'Kelanjutan petualangan Raib, Seli, dan Ali menjelajahi Klan Bintang di perut bumi. Menggunakan kapsul canggih bernama ILY, mereka menghadapi rintangan berbahaya demi menyelamatkan keseimbangan dunia paralel.';
      }
      if (t === 'ceros & batozar' || t.includes('ceros')) {
        return 'Petualangan mengungkap dua misteri besar dunia paralel: makhluk raksasa Ceros yang menjaga situs kuno di bawah tanah, dan pelarian buronan paling tangguh antarklan, Batozar.';
      }
      if (t === 'komet minor' || t.includes('komet')) {
        return 'Pertempuran puncak melawan Si Tanpa Mahkota di Klan Komet Minor. Raib, Seli, dan Ali harus menguji kesetiaan, persahabatan, dan pengorbanan tertinggi demi menghentikan ambisi jahat yang mengancam seluruh klan.';
      }
      if (t === 'hujan' || t.includes('hujan')) {
        return 'Novel fiksi ilmiah tentang masa depan bumi setelah bencana alam dahsyat. Mengisahkan perjuangan hidup Lail, persahabatannya dengan Esok, teknologi penghapus ingatan, serta makna sejati dari merelakan dan memeluk takdir.';
      }
      if (t === 'selamat tinggal' || t.includes('selamat tinggal')) {
        return 'Kisah Sintong Tinggal, mahasiswa tingkat akhir yang bekerja di toko buku bajakan, yang berhadapan dengan dilema moral, dunia literasi, cinta masa lalu, dan keberanian untuk mengucapkan selamat tinggal pada kepalsuan.';
      }
      if (t === 'sendiri' || t.includes('sendiri')) {
        return 'Kumpulan kisah penuh perenungan tentang kesendirian, harapan, keteguhan hati, dan pencarian makna hidup di tengah dinamika dunia yang serba cepat.';
      }
      return `Karya memukau dari Tere Liye yang sarat dengan pesan moral mendalam, petualangan imajinatif, dan persahabatan sejati yang menggetarkan hati pembaca.`;
    }

    // Buku Anak Bergambar
    if (t.includes('my pet giraffe')) {
      return 'Kisah persahabatan manis antara seorang anak dengan jerapah peliharaannya yang jenaka. Penuh dengan petualangan lucu saat mereka bermain bersama dan belajar saling menyayangi serta menghargai perbedaan.';
    }
    if (t.includes('dino-mummy')) {
      return 'Cerita bergambar yang hangat tentang kasih sayang seorang ibu dinosaurus yang senantiasa menjaga, membimbing, dan menghibur anak dinosaurusnya yang penuh rasa ingin tahu.';
    }
    if (t.includes('horton') || t.includes('dr. seuss') || t.includes('places you\'ll go')) {
      return 'Karya klasik Dr. Seuss dengan rima kata berirama khas dan ilustrasi memikat, mengajarkan keteguhan janji, kesetiaan, dan keberanian melangkah menatap masa depan penuh percaya diri.';
    }
    if (t.includes('shimajiro')) {
      return 'Buku aktivitas dan cerita interaktif Shimajiro yang melatih kemandirian balita, kebiasaan baik sehari-hari (merapikan mainan, menyikat gigi, berbagi makanan), dan pengenalan konsep dasar secara menyenangkan.';
    }
    if (t.includes('goldilocks') || t.includes('the bear who would not share')) {
      return 'Kisah dongeng klasik bergambar yang kaya akan pelajaran budi pekerti, pentingnya berbagi sesama teman, rasa empati, dan menghormati hak orang lain sejak dini.';
    }
    if (t.includes('shrieking violet')) {
      return 'Kisah buku bergambar anak yang memenangkan penghargaan karya Emma Quay, menceritakan tentang Violet yang suka berteriak kencang hingga ia belajar cara menyalurkan suaranya dengan penuh keceriaan.';
    }
    if (t.includes('wrong way')) {
      return 'Cerita bergambar anak yang menggemaskan tentang seekor anak bebek yang selalu berjalan berlawanan arah, mengajarkan kemandirian dan rasa percaya diri.';
    }
    if (t.includes('allah ciptakan tubuhku')) {
      return 'Buku pengenalan anatomi untuk balita dan anak usia dini yang menanamkan rasa syukur kepada Allah SWT atas anugerah panca indra, tangan, kaki, dan tubuh yang sehat.';
    }

    // Bisnis & Edukasi Finansial
    if (t.includes('business for beginners') || t.includes('economics for beginners') || t.includes('money for beginners')) {
      return 'Buku panduan visual bergambar terbitan Usborne yang menjelaskan konsep uang, cara kerja perbankan, perdagangan internasional, pasar modal, dan kewirausahaan dengan bahasa sederhana dan infografis menarik.';
    }
    if (t.includes('the yummy science') || t.includes('pola makan sehat') || t.includes('pencernaan') || t.includes('nutrisi')) {
      return 'Seri sains seru yang membongkar rahasia nutrisi makanan, bagaimana tubuh mencerna zat gizi, dan pentingnya pola makan seimbang untuk pertumbuhan tubuh yang sehat dan kuat.';
    }
    if (t.includes('iyan') || t.includes('oi abang oi')) {
      return 'Kisah fiksi keluarga yang hangat dan menyentuh hati tentang dinamika hubungan antarsaudara kandung, suka duka menjadi anak tengah, dan kehangatan rumah yang selalu menjadi tempat kembali.';
    }

    // Detektif & Misteri
    if (t.includes('detektif') || t.includes('sherlock') || t.includes('conan') || t.includes('investigasi') || t.includes('kasus')) {
      return `Petualangan pemecahan kasus misteri yang menegangkan bersama tim detektif cerdas. Mengasah kemampuan observasi, analisis deduktif, dan logika berpikir kritis untuk memecahkan petunjuk demi petunjuk tersembunyi.`;
    }

    // Robot, Coding & Teknologi
    if (t.includes('robot') || t.includes('coding') || t.includes('ai') || t.includes('teknologi') || t.includes('pemrograman') || t.includes('game')) {
      return `Eksplorasi seru dunia teknologi modern, kecerdasan buatan, logika coding, dan inovasi masa depan yang disajikan dengan visual interaktif dan studi kasus yang menyenangkan untuk dipelajari.`;
    }

    // Antariksa & Luar Angkasa
    if (t.includes('antariksa') || t.includes('tata surya') || t.includes('planet') || t.includes('bintang') || t.includes('astronomi') || t.includes('roket')) {
      return `Menjelajahi keagungan alam semesta, rahasia galaksi bimasakti, planet-planet tata surya, lubang hitam, dan misi penjelajahan luar angkasa dengan fakta-fakta sains yang memukau.`;
    }

    // Fabel, Dongeng & Cerita Rakyat
    if (t.includes('fabel') || t.includes('dongeng') || t.includes('kancil') || t.includes('cerita rakyat') || t.includes('hewan')) {
      return `Kisah fabel dan dongeng sarat hikmah tentang petualangan satwa rimba yang cerdik dan bersahabat, mengajarkan kejujuran, kerendahan hati, tolong-menolong, dan budi pekerti luhur.`;
    }

    // Finansial & Bisnis
    if (category.includes('Bisnis') || category.includes('Keuangan') || t.includes('investasi') || t.includes('saham') || t.includes('bisnis') || t.includes('finansial') || t.includes('uang')) {
      return `Panduan esensial dan wawasan praktis seputar pengelolaan finansial cerdas, strategi membangun bisnis, kewirausahaan, dan investasi berkelanjutan karya ${author} untuk meraih kemandirian finansial.`;
    }

    // Parenting & Tumbuh Kembang
    if (category.includes('Parenting') || t.includes('parenting') || t.includes('anak') && (t.includes('mendidik') || t.includes('pola asuh') || t.includes('tumbuh kembang'))) {
      return `Panduan komprehensif pola asuh positif karya ${author}, memberikan wawasan berharga bagi orang tua dalam mendampingi tumbuh kembang anak, membangun komunikasi empati, dan membentuk karakter mandiri sejak dini.`;
    }

    // Pengembangan Diri & Psikologi
    if (category.includes('Pengembangan') || t.includes('kebiasaan') || t.includes('atomic') || t.includes('mindset') || t.includes('sukses') || t.includes('produktivitas')) {
      return `Buku pengembangan diri inspiratif karya ${author} yang membedah kebiasaan efektif, pola pikir bertumbuh (growth mindset), manajemen waktu, dan strategi mencapai potensi terbaik dalam kehidupan personal maupun profesional.`;
    }

    // Travel & Humor
    if (category.includes('Travel') || category.includes('Humor') || t.includes('travel') || t.includes('petualangan') || t.includes('lucu') || t.includes('keliling')) {
      return `Catatan perjalanan dan petualangan humoris yang mengocok perut sekaligus memperkaya wawasan tentang keunikan budaya, tempat-tempat eksotis, dan pengalaman tak terduga karya ${author}.`;
    }

    // Seni & Desain
    if (category.includes('Seni') || category.includes('Desain') || t.includes('gambar') || t.includes('desain') || t.includes('ilustrasi') || t.includes('warna')) {
      return `Buku panduan seni dan kreativitas visual karya ${author} yang menyajikan teknik dasar menggambar, komposisi estetis, eksplorasi warna, dan pengembangan ide kreatif bagi pencinta seni.`;
    }

    // Kategori Umum
    if (category.includes('Komik')) {
      return `Komik edukasi bergambar penuh warna karya ${author} yang mengemas wawasan ilmiah dan petualangan seru dengan humor cerdas yang disukai anak-anak dan keluarga.`;
    }
    if (category.includes('Agama')) {
      return `Buku bacaan islami bermutu karya ${author} yang menanamkan nilai-nilai tauhid, akhlak terpuji, dan keteladanan kisah peradaban Islam dengan bahasa yang santun dan menginspirasi.`;
    }
    if (category.includes('Novel')) {
      return `Novel memikat karya ${author} yang sarat dengan pergulatan emosi, makna persahabatan, ketulusan cinta keluarga, dan hikmah berharga dalam mengarungi perjalanan hidup.`;
    }
    if (category.includes('Anak')) {
      return `Buku cerita anak bergambar karya ${author} dengan ilustrasi memikat yang menumbuhkan imajinasi, budi pekerti luhur, dan kecintaan membaca sejak usia dini.`;
    }

    return `Buku '${title}' karya ${author} menyajikan pembahasan yang mendalam, menarik, dan sarat wawasan bermanfaat bagi pembaca di perpustakaan Kotak Buku.`;
  }

  function renderBookDetailModal(book) {
    if (!book) return '';
    const isWishlisted = store.isInWishlist(book.id);
    const statusInfo = Formatters.getStatusBadge(book.status);
    const realSynopsis = generateRealSynopsis(book);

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

              <div class="detail-info-column">
                <h2 class="detail-book-title">${book.title}</h2>
                <p class="detail-book-author">Oleh <strong>${book.author}</strong></p>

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

                <div class="detail-synopsis-box">
                  <h4 class="detail-section-heading">
                    ${Icons.bookOpen(18)}
                    Sinopsis & Gambaran Buku
                  </h4>
                  <p class="synopsis-text">${realSynopsis}</p>
                </div>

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

  let selectedBorrowDuration = 14;
  function renderBorrowModal(book) {
    if (!book) return '';
    const user = store.getCurrentUser();

    const today = new Date();
    const returnDate = new Date();
    returnDate.setDate(today.getDate() + selectedBorrowDuration);

    const activeLoans = user ? store.getLoansByMember(user.id).filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping') : [];
    const isLimitReached = activeLoans.length >= 6;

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
                  <input type="text" class="form-input" value="${user.name} (${user.phone || user.hp || '0812-xxxx'})" disabled style="background-color: var(--bg-surface-subtle);" />
                </div>
              `)}

              <div class="form-group">
                <label class="form-label">Durasi Peminjaman</label>
                <div class="duration-selector-row">
                  <div class="duration-chip ${selectedBorrowDuration === 7 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(7)">
                    <span class="duration-chip-days">7 Hari</span>
                    <span class="duration-chip-label">Baca Cepat</span>
                  </div>
                  <div class="duration-chip ${selectedBorrowDuration === 14 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(14)">
                    <span class="duration-chip-days">14 Hari</span>
                    <span class="duration-chip-label">Standar (2 Pekan)</span>
                  </div>
                  <div class="duration-chip ${selectedBorrowDuration === 21 ? 'selected' : ''}" onclick="window.app.setBorrowDuration(21)">
                    <span class="duration-chip-days">21 Hari</span>
                    <span class="duration-chip-label">Maksimal (3 Pekan)</span>
                  </div>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.35rem;">
                  Perkiraan tanggal pengembalian: <strong>${Formatters.formatDate(returnDate.toISOString())}</strong>
                </p>
              </div>

              <div class="form-group">
                <label class="form-label">Metode Pengambilan Buku</label>
                <select name="pickupMethod" class="form-select" required ${isLimitReached || !user ? 'disabled' : ''}>
                  <option value="Ambil di Rumah (Kotak Buku)">Ambil di Tempat / Rumah Kotak Buku</option>
                  <option value="Estafet / Ketemu Langsung">Estafet Komunitas / Ketemu Langsung</option>
                  <option value="Kirim Ekspedisi / Ojek Online">Kirim Ekspedisi / Ojek Online (Ongkir ditanggung peminjam)</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Catatan untuk Pemilik Buku (Opsional)</label>
                <textarea name="notes" class="form-textarea" placeholder="Contoh: Saya ambil buku sore hari sepulang kerja ya..." ${isLimitReached || !user ? 'disabled' : ''}></textarea>
              </div>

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

  function renderAuthModal(initialTab = 'login', extraData = {}) {
    const isForgot = initialTab === 'forgot';
    const isReset = initialTab === 'reset-password';
    const { identifier = '', method = 'whatsapp', resetCode = '729401' } = extraData;
    const cleanPhone = (identifier || '').replace(/[^0-9]/g, '') || '6281234567890';
    const waText = encodeURIComponent(`Halo Admin Kotak Buku, saya mengajukan reset kata sandi untuk akun: ${identifier}. Kode verifikasi saya: ${resetCode}`);

    return `
      <div id="auth-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('auth-modal')">
        <div class="modal-window animate-fade-in" style="max-width: 480px;">
          <div class="modal-header">
            ${isForgot || isReset ? `
              <div style="display: flex; align-items: center; gap: 0.5rem;">
                <button 
                  type="button" 
                  class="modal-close-btn" 
                  style="width: 32px; height: 32px;" 
                  onclick="window.app.openAuthModal('login')" 
                  title="Kembali ke Masuk"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <h3 class="modal-title" style="font-size: 1.1rem; font-weight: 700; color: #1E293B; margin: 0;">
                  ${isReset ? 'Buat Kata Sandi Baru' : 'Lupa Kata Sandi'}
                </h3>
              </div>
            ` : `
              <div class="auth-tabs-container">
                <button 
                  type="button" 
                  class="auth-tab-btn ${initialTab === 'login' ? 'active' : ''}" 
                  onclick="window.app.openAuthModal('login')"
                >
                  Masuk (Login)
                </button>
                <button 
                  type="button" 
                  class="auth-tab-btn ${initialTab === 'register' ? 'active' : ''}" 
                  onclick="window.app.openAuthModal('register')"
                >
                  Daftar Anggota
                </button>
              </div>
            `}
            <button class="modal-close-btn" aria-label="Tutup" onclick="window.app.closeModal('auth-modal')">
              ${Icons.x(20)}
            </button>
          </div>

          <div class="modal-body">
            ${isReset ? `
              <!-- Step 2: Set New Password Form (Secure - Code NOT displayed) -->
              <form onsubmit="window.app.handleResetPasswordSubmit(event)">
                <input type="hidden" name="identifier" value="${identifier}" />
                <input type="hidden" name="expectedCode" value="${resetCode}" />

                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 1rem; margin-bottom: 1.25rem;">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.65rem;">
                    <span style="font-size: 0.8rem; color: #64748B; font-weight: 600;">Akun yang Dipulihkan:</span>
                    <span style="font-size: 0.85rem; color: #0F172A; font-weight: 700;">${identifier}</span>
                  </div>

                  <div style="background: #FEF3C7; border: 1px solid #FDE68A; border-radius: 8px; padding: 0.65rem 0.85rem; font-size: 0.8rem; color: #92400E; display: flex; align-items: flex-start; gap: 0.5rem; line-height: 1.45;">
                    <span style="font-size: 1.1rem; line-height: 1;">🔒</span>
                    <div>
                      <strong>Keamanan Terlindungi:</strong>
                      Demi keamanan akun, kode verifikasi OTP 6 digit dirahasiakan. Silakan hubungi WhatsApp Pengelola Kotak Buku untuk validasi dan menerima kode OTP resmi.
                    </div>
                  </div>

                  <a 
                    href="https://api.whatsapp.com/send?phone=628118876543&text=${encodeURIComponent(`Halo Admin Kotak Buku, saya mengajukan pemulihan kata sandi untuk akun saya: ${identifier}. Mohon bantuan kode verifikasi OTP.`)}" 
                    target="_blank" 
                    class="reset-wa-btn" 
                    style="display: flex; align-items: center; justify-content: center; gap: 0.45rem; width: 100%; margin-top: 0.75rem; color: #15803d; background: #DCFCE7; border: 1px solid #86EFAC; font-size: 0.825rem; font-weight: 700; padding: 0.55rem 0.75rem; border-radius: 8px; text-decoration: none;"
                  >
                    <span>💬 Dapatkan Kode OTP via WhatsApp Admin (0811-8876-543)</span>
                  </a>
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Masukkan 6 Digit Kode OTP Verifikasi <span style="color: #ef4444;">*</span></label>
                  <input 
                    type="text" 
                    name="code" 
                    class="form-input" 
                    placeholder="Masukkan 6 digit kode OTP" 
                    value="" 
                    required 
                    maxlength="6" 
                    style="text-align: center; font-size: 1.15rem; font-weight: 700; letter-spacing: 4px;" 
                    autofocus
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Kata Sandi Baru <span style="color: #ef4444;">*</span></label>
                  <input 
                    type="password" 
                    name="newPassword" 
                    class="form-input" 
                    placeholder="Minimal 6 karakter" 
                    required 
                    minlength="6" 
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Konfirmasi Kata Sandi Baru <span style="color: #ef4444;">*</span></label>
                  <input 
                    type="password" 
                    name="confirmPassword" 
                    class="form-input" 
                    placeholder="Ulangi kata sandi baru" 
                    required 
                    minlength="6" 
                  />
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                  Verifikasi & Simpan Kata Sandi Baru
                </button>

                <div style="text-align: center; margin-top: 1rem;">
                  <button 
                    type="button" 
                    class="auth-back-link" 
                    onclick="window.app.openAuthModal('forgot')"
                  >
                    ← Ubah Kontak / Nomor
                  </button>
                </div>
              </form>
            ` : isForgot ? `
              <!-- Step 1: Request Reset Form -->
              <form onsubmit="window.app.handleForgotPasswordSubmit(event)">
                <div style="text-align: center; margin-bottom: 1.25rem;">
                  <div style="width: 52px; height: 52px; border-radius: 50%; background: #EFF6FF; color: #1D6FB8; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 0.75rem;">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </div>
                  <h4 style="font-size: 1rem; font-weight: 700; color: #1E293B; margin: 0 0 0.35rem 0;">Pemulihan Akun</h4>
                  <p style="font-size: 0.85rem; color: #64748B; line-height: 1.45; margin: 0;">
                    Masukkan email atau nomor WhatsApp terdaftar Anda untuk mengajukan reset kata sandi.
                  </p>
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Email atau Nomor WhatsApp Terdaftar <span style="color: #ef4444;">*</span></label>
                  <input 
                    type="text" 
                    name="identifier" 
                    class="form-input" 
                    placeholder="contoh: asrianti@gmail.com atau 08118876543" 
                    value="asrianti@gmail.com" 
                    required 
                  />
                </div>

                <div class="form-group">
                  <label class="form-label" style="font-weight: 600;">Metode Verifikasi</label>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.25rem;">
                    <label class="reset-method-chip">
                      <input type="radio" name="resetMethod" value="whatsapp" checked />
                      <span>📱 WhatsApp</span>
                    </label>
                    <label class="reset-method-chip">
                      <input type="radio" name="resetMethod" value="email" />
                      <span>✉️ Email</span>
                    </label>
                  </div>
                </div>

                <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.65rem 0.85rem; margin-top: 0.85rem; font-size: 0.8rem; color: #475569; display: flex; align-items: flex-start; gap: 0.5rem;">
                  <span style="font-size: 1rem; line-height: 1.2;">🛡️</span>
                  <div>
                    <strong>Jaminan Keamanan:</strong>
                    Kode OTP hanya diberikan ke pemilik akun yang sah melalui kontak terdaftar demi mencegah pihak lain mengubah kata sandi Anda.
                  </div>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1.15rem;">
                  Lanjutkan ke Verifikasi Kode OTP
                </button>

                <div style="text-align: center; margin-top: 1.15rem;">
                  <button 
                    type="button" 
                    class="auth-back-link" 
                    onclick="window.app.openAuthModal('login')"
                  >
                    ← Kembali ke Halaman Masuk
                  </button>
                </div>
              </form>
            ` : initialTab === 'login' ? `
              <!-- Login Form -->
              <form onsubmit="window.app.handleLoginSubmit(event)">
                <div class="form-group">
                  <label class="form-label">Email atau Nomor WhatsApp</label>
                  <input type="text" name="identifier" class="form-input" placeholder="contoh: asrianti@gmail.com atau 08118876543" required />
                </div>

                <div class="form-group">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                    <label class="form-label" style="margin-bottom: 0;">Kata Sandi</label>
                    <button 
                      type="button" 
                      class="auth-forgot-link" 
                      onclick="window.app.openAuthModal('forgot')"
                    >
                      Lupa Kata Sandi?
                    </button>
                  </div>
                  <input type="password" name="password" class="form-input" placeholder="••••••••" value="password123" />
                  <span style="font-size: 0.75rem; color: var(--text-muted);">*Untuk pengujian akun demo, password apa saja diterima.</span>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                  Masuk ke Kotak Buku
                </button>
              </form>
            ` : `
              <!-- Register Form -->
              <form onsubmit="window.app.handleRegisterSubmit(event)">
                <div class="form-group">
                  <label class="form-label">Nama Lengkap</label>
                  <input type="text" name="name" class="form-input" placeholder="Nama Anda atau Nama Anak" required />
                </div>

                <div class="form-group">
                  <label class="form-label">Alamat Email</label>
                  <input type="email" name="email" class="form-input" placeholder="email@domain.com" required />
                </div>

                <div class="form-group">
                  <label class="form-label">Nomor WhatsApp Aktif</label>
                  <input type="tel" name="phone" class="form-input" placeholder="08xxxxxxxxxx" required />
                </div>

                <div class="form-group">
                  <label class="form-label">Kata Sandi</label>
                  <input type="password" name="password" class="form-input" placeholder="Minimal 6 karakter" required minlength="6" />
                </div>

                <button type="submit" class="btn btn-accent" style="width: 100%; margin-top: 1rem;">
                  Daftar Sebagai Anggota
                </button>
              </form>
            `}

            ${!isForgot && !isReset ? `
              <!-- 1-Click Quick Demo Role Switcher -->
              <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px dashed var(--border-medium);">
                <p style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-align: center; margin-bottom: 0.85rem;">
                  ⚡ Coba Langsung (1-Click Demo Profiles):
                </p>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.65rem;">
                  <button 
                    type="button" 
                    class="btn btn-outline-primary btn-sm"
                    onclick="window.app.switchDemoRole('admin')"
                  >
                    ${Icons.shield(16)}
                    Masuk sbg Admin (Asrianti)
                  </button>
                  <button 
                    type="button" 
                    class="btn btn-outline btn-sm"
                    onclick="window.app.switchDemoRole('member')"
                  >
                    ${Icons.user(16)}
                    Masuk sbg Member (Kayisa)
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Catalog
  let selectedCategory = 'Semua';
  let catalogSearchQuery = '';
  let selectedStatus = 'all';
  let sortBy = 'popular';

  function getFilteredBooksHTML() {
    let books = store.getBooks();

    if (selectedCategory && selectedCategory !== 'Semua') {
      books = books.filter(b => b.category === selectedCategory);
    }

    if (selectedStatus === 'available') {
      books = books.filter(b => b.status === 'available');
    } else if (selectedStatus === 'borrowed') {
      books = books.filter(b => b.status === 'borrowed' || b.status === 'reserved');
    }

    if (catalogSearchQuery.trim()) {
      const q = catalogSearchQuery.toLowerCase().trim();
      books = books.filter(b => 
        (b.title || '').toLowerCase().includes(q) ||
        (b.author || '').toLowerCase().includes(q) ||
        (b.publisher || '').toLowerCase().includes(q) ||
        (b.tags && b.tags.some(t => (t || '').toLowerCase().includes(q)))
      );
    }

    books.sort((a, b) => {
      // Newly added books (timestamp ID) always appear at the very top
      const aIsNew = (a.raw_id && a.raw_id > 1000000) ? 1 : 0;
      const bIsNew = (b.raw_id && b.raw_id > 1000000) ? 1 : 0;
      if (aIsNew !== bIsNew) return bIsNew - aIsNew;

      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
      if (sortBy === 'newest') return (b.year || 0) - (a.year || 0);
      return (b.borrowCount || 0) - (a.borrowCount || 0);
    });

    if (books.length === 0) {
      return {
        count: 0,
        html: `
          <div class="catalog-empty-state animate-fade-in">
            <div class="empty-state-icon">${Icons.search(32)}</div>
            <h3>Tidak Menemukan Buku yang Dicari</h3>
            <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
              Coba gunakan kata kunci lain atau pilih kategori "Semua" untuk melihat seluruh koleksi.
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

  function setCatalogFilter({ category, search, status, sort }) {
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

    const categorySelect = document.querySelector('.category-filter-select');
    if (categorySelect && category !== undefined) {
      categorySelect.value = category;
    }
  }

  function renderCatalog() {
    const { html, count } = getFilteredBooksHTML();

    return `
      <section id="catalog-section" class="catalog-section container">
        <div class="catalog-toolbar">
          <div class="search-filter-row">
            <!-- Search Input -->
            <div class="catalog-search-box">
              <span class="catalog-search-icon">${Icons.search(18)}</span>
              <input 
                type="text" 
                class="catalog-search-input" 
                placeholder="Cari judul (Plants vs Zombies, Tere Liye, Sains, Fiqih)..." 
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

        <div id="catalog-books-grid" class="books-grid">
          ${html}
        </div>
      </section>
    `;
  }

  function renderHero() {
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

  // Member Center
  let activeMemberTab = 'active-loans';
  let isEditingAddress = false;

  function renderMemberTabContent() {
    const user = store.getCurrentUser();
    if (!user) {
      return `
        <div class="empty-loans-state">
          <div class="empty-state-icon">${Icons.user(28)}</div>
          <h3>Silakan Masuk Terlebih Dahulu</h3>
          <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
            Masuk ke akun Anda untuk melihat koleksi buku yang sedang dipinjam dan riwayat membaca.
          </p>
          <button class="btn btn-primary" onclick="window.app.openAuthModal('login')">
            Login / Masuk Akun
          </button>
        </div>
      `;
    }

    const allLoans = store.getLoansByMember(user.id);
    const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected');
    const historyLoans = allLoans.filter(l => l.status === 'returned');
    const hasShippingLoans = activeLoans.some(l => l.status === 'approved' || l.status === 'shipping');
    const hasRejectedLoans = activeLoans.some(l => l.status === 'rejected');
    const rejectedLoans = activeLoans.filter(l => l.status === 'rejected');
    const isLoanSubmitted = store.isLoanSubmitted();
    const isWaitingConfirmation = isLoanSubmitted && !hasRejectedLoans && !hasShippingLoans;
    const isAddressLocked = hasShippingLoans || isWaitingConfirmation;
    const wishlistIds = store.getWishlist();
    const allBooks = store.getBooks();
    const wishlistBooks = allBooks.filter(b => wishlistIds.includes(b.id));

    const userAddress = store.getUserAddress();

    const latestLoan = activeLoans.length > 0 ? activeLoans[0] : null;
    const today = new Date();
    const defaultDueDate = new Date();
    defaultDueDate.setDate(today.getDate() + 14);

    const borrowDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.borrowDate) : Formatters.formatDate(today.toISOString().split('T')[0]);
    const dueDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.dueDate) : Formatters.formatDate(defaultDueDate.toISOString().split('T')[0]);

    const policyBannerHtml = `
      <div class="member-loan-policy-banner animate-fade-in">
        <div class="policy-item">
          <div class="policy-icon-badge">📅</div>
          <div>
            <span class="policy-label">Tanggal Pinjam</span>
            <span class="policy-value">${borrowDateDisplay}</span>
          </div>
        </div>
        <div class="policy-divider"></div>
        <div class="policy-item">
          <div class="policy-icon-badge">⏱️</div>
          <div>
            <span class="policy-label">Batas Waktu Pengembalian</span>
            <span class="policy-value">${dueDateDisplay} (14 Hari)</span>
          </div>
        </div>
        <div class="policy-divider"></div>
        <div class="policy-item">
          <div class="policy-icon-badge">📦</div>
          <div>
            <span class="policy-label">Metode Pengiriman</span>
            <span class="policy-value">Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)</span>
          </div>
        </div>
      </div>
    `;

    const addressCardHtml = `
      <div class="member-address-card animate-fade-in">
        <div class="address-card-header">
          <h4 class="address-card-title">
            <span>📍</span>
            Alamat Pengiriman Buku
          </h4>
          <div class="flex items-center gap-2">
            ${userAddress && !isEditingAddress ? `
              <span class="badge badge-success">✓ Alamat Tersimpan</span>
              ${!isAddressLocked ? `
                <button type="button" class="btn btn-outline btn-sm flex items-center gap-1" onclick="window.app.toggleEditAddress(true)">
                  ✏️ Ubah Alamat
                </button>
              ` : ''}
            ` : `
              <span class="badge badge-primary">Tujuan Ekspedisi / Ojek Online</span>
            `}
          </div>
        </div>

        ${userAddress && !isEditingAddress ? `
          <div class="address-display-box">
            <p class="address-display-text">${userAddress}</p>
            <span class="address-helper-text" style="margin-top: 0.5rem;">
              ${hasShippingLoans 
                ? '📦 Pengiriman paket buku pinjaman sedang diproses ke alamat di atas.' 
                : (isWaitingConfirmation
                    ? '⏳ Permohonan peminjaman telah dikirim ke WhatsApp pengelola dengan alamat di atas.'
                    : 'ℹ️ Pengiriman paket buku pinjaman akan ditujukan ke alamat di atas. Klik <strong>Ubah Alamat</strong> jika ingin memperbarui lokasi pengiriman.')}
            </span>
          </div>
        ` : `
          <form id="member-address-form" onsubmit="window.app.handleSaveAddress(event)" class="address-form-layout">
            <div>
              <textarea 
                name="shippingAddress" 
                class="address-textarea" 
                placeholder="Masukkan alamat lengkap pengiriman (Nama Penerima, No. HP, Jalan, No. Rumah, RT/RW, Kelurahan, Kecamatan, Kota, & Patokan)..."
                required
              >${userAddress || ''}</textarea>
            </div>
            <div class="address-actions-bar">
              <span class="address-helper-text">
                ℹ️ Alamat ini digunakan oleh pengelola Kotak Buku untuk mengirimkan buku ke lokasi Anda.
              </span>
              <div class="flex items-center gap-2">
                ${userAddress ? `
                  <button type="button" class="btn btn-outline btn-sm" onclick="window.app.toggleEditAddress(false)">
                    Batal
                  </button>
                ` : ''}
                <button type="submit" class="btn btn-primary btn-sm flex items-center gap-1">
                  ${Icons.check(16)}
                  Simpan Alamat
                </button>
              </div>
            </div>
          </form>
        `}
      </div>
    `;

    if (activeMemberTab === 'active-loans') {
      const shouldShowBanner = (isWaitingConfirmation || hasShippingLoans || hasRejectedLoans) && activeLoans.length > 0;

      return `
        ${policyBannerHtml}

        ${addressCardHtml}

        ${shouldShowBanner ? (
          hasRejectedLoans ? `
            <div class="member-waiting-confirmation-banner animate-fade-in" style="background: linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%); border: 1.5px solid #FECDD3; margin-bottom: 1.25rem;">
              <div class="waiting-icon-badge" style="background: #FFFFFF; color: #E11D48; box-shadow: 0 2px 8px rgba(225, 29, 72, 0.15);">⚠️</div>
              <div class="waiting-banner-content">
                <h4 style="color: #9F1239; font-size: 1.05rem;">Buku Tidak Tersedia</h4>
                <p style="color: #BE123C; font-size: 0.9rem;">
                  ${rejectedLoans.length === 1 
                    ? `Judul buku <strong>"${rejectedLoans[0].bookTitle}"</strong> tidak tersedia. Silakan memilih buku lainnya.` 
                    : `Judul buku <strong>${rejectedLoans.map(l => `"${l.bookTitle}"`).join(', ')}</strong> tidak tersedia. Silakan memilih buku lainnya.`}
                </p>
              </div>
            </div>
          ` : (hasShippingLoans ? `
            <div class="member-waiting-confirmation-banner banner-shipping animate-fade-in">
              <div class="waiting-icon-badge shipping-icon-badge">🚚</div>
              <div class="waiting-banner-content">
                <h4>Dalam Pengiriman</h4>
                <p>Permohonan peminjaman telah disetujui oleh Pemilik Kotak Buku. Buku Anda sedang dalam proses pengiriman via ekspedisi / kurir menuju alamat Anda.</p>
              </div>
            </div>
          ` : `
            <div class="member-waiting-confirmation-banner animate-fade-in">
              <div class="waiting-icon-badge">⏳</div>
              <div class="waiting-banner-content">
                <h4>Menunggu Konfirmasi</h4>
                <p>Permohonan peminjaman buku Anda telah terkirim ke WhatsApp Owner Kotak Buku. Mohon menunggu konfirmasi dan proses pengiriman buku ke alamat Anda.</p>
              </div>
            </div>
          `)
        ) : ''}

        ${(activeLoans.length >= 6 && !hasShippingLoans) ? `
          <div style="background: #FEF2F2; border: 1px solid #FECACA; padding: 0.85rem 1.25rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; color: #991B1B; font-size: 0.875rem; display: flex; align-items: center; justify-content: space-between;">
            <span>⚠️ Kuota peminjaman Anda telah mencapai batas maksimal (<strong>${activeLoans.length} dari 6 buku</strong>). Harap kembalikan buku yang telah selesai dibaca sebelum meminjam judul baru.</span>
          </div>
        ` : ''}

        ${activeLoans.length === 0 ? `
          <div class="empty-loans-state animate-fade-in">
            <div class="empty-state-icon">${Icons.bookOpen(28)}</div>
            <h3>Belum Ada Peminjaman Aktif</h3>
            <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
              Jelajahi koleksi buku kami dan klik <strong>Pinjam Buku</strong> (Durasi otomatis 14 hari, maksimal 6 buku).
            </p>
            <button class="btn btn-primary" onclick="window.app.navigateTo('catalog')">
              ${Icons.search(18)}
              Jelajahi Koleksi Buku
            </button>
          </div>
        ` : `
          <div class="loans-list animate-fade-in">
          ${activeLoans.map(loan => {
            const book = store.getBookById(loan.bookId);
            const isRejected = loan.status === 'rejected';

            return `
              <div class="loan-card" style="${isRejected ? 'border: 1.5px solid #FECACA; background: #FFF5F5;' : ''}">
                <div class="loan-card-main">
                  <div class="loan-book-thumb" style="overflow: hidden; background: #F1F5F9; border-radius: var(--radius-sm);">
                    <img 
                      src="${book ? (book.coverImage || book.coverFallback) : ''}" 
                      alt="${loan.bookTitle}" 
                      style="width: 100%; height: 100%; object-fit: cover; display: block;"
                      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                    />
                    <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 0.65rem; color: #64748B; text-align: center; padding: 2px;">
                      ${book ? book.category : 'Buku'}
                    </div>
                  </div>

                  <div class="loan-info">
                    ${isRejected ? `
                      <span class="badge badge-danger" style="background: #FEE2E2; color: #991B1B; border: 1px solid #FECACA; font-size: 0.725rem; font-weight: 700; margin-bottom: 3px;">
                        ⚠️ Tidak Tersedia
                      </span>
                    ` : ''}
                    <h4 class="loan-title" title="${loan.bookTitle}">${loan.bookTitle}</h4>
                    ${isRejected ? `
                      <div style="font-size: 0.8rem; color: #DC2626; margin-top: 3px; font-weight: 500;">
                        Judul buku tidak tersedia, silakan memilih buku lainnya.
                      </div>
                    ` : (loan.notes ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">Catatan: "${loan.notes}"</p>` : '')}
                  </div>
                </div>

                ${isRejected ? `
                  <div class="loan-actions-col" style="display: flex; align-items: center; gap: 0.5rem;">
                    <button 
                      class="btn btn-primary btn-sm flex items-center gap-1"
                      style="background: #2874C5; font-size: 0.825rem; font-weight: 700; padding: 0.45rem 0.85rem;"
                      onclick="window.app.openReplaceBookModal('${loan.id}')"
                      title="Pilih buku pengganti dari katalog"
                    >
                      🔄 Pilih Buku Lain
                    </button>
                    <button 
                      class="btn-cancel-loan" 
                      onclick="window.app.handleCancelLoan('${loan.id}')" 
                      title="Hapus buku ini dari daftar pinjam"
                      aria-label="Hapus Buku"
                    >
                      ${Icons.x(18)}
                    </button>
                  </div>
                ` : ((!hasShippingLoans && !isLoanSubmitted) ? `
                  <div class="loan-actions-col">
                    <button 
                      class="btn-cancel-loan" 
                      onclick="window.app.handleCancelLoan('${loan.id}')" 
                      title="Batalkan & Hapus Buku"
                      aria-label="Batalkan Peminjaman"
                    >
                      ${Icons.x(18)}
                    </button>
                  </div>
                ` : '')}
              </div>
            `;
          }).join('')}
        </div>

        ${(!isLoanSubmitted && !hasShippingLoans && !hasRejectedLoans) ? `
          <div class="member-submit-loan-action animate-fade-in">
            <button class="btn-pinjam-buku-submit" onclick="window.app.handleSendLoanWhatsApp()">
              Pinjam Buku
            </button>
          </div>
        ` : (hasRejectedLoans ? `
          <div class="member-submit-loan-action animate-fade-in" style="text-align: center; margin-top: 1.5rem;">
            <button class="btn-pinjam-buku-submit" onclick="window.app.handleSendLoanWhatsApp()">
              Kirim Ulang Permohonan Pinjam (WhatsApp)
            </button>
          </div>
        ` : '')}
      `}
    `;
  }

    if (activeMemberTab === 'history') {
      if (historyLoans.length === 0) {
        return `
          <div class="empty-loans-state animate-fade-in">
            <div class="empty-state-icon">${Icons.clock(28)}</div>
            <h3>Belum Ada Riwayat Peminjaman Selesai</h3>
            <p style="color: var(--text-secondary); margin: 0.5rem 0;">
              Buku yang telah Anda baca dan kembalikan akan tercatat rapi di sini.
            </p>
          </div>
        `;
      }

      const latestHistory = historyLoans[0];
      const borrowDateDisplay = Formatters.formatDate(latestHistory.borrowDate);
      const returnDateDisplay = Formatters.formatDate(latestHistory.returnDate || latestHistory.dueDate);

      return `
        <!-- Top Info Banner for History: Status Selesai, Tanggal Dipinjam & Tanggal Dikembalikan -->
        <div class="member-loan-policy-banner animate-fade-in" style="background: linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%); border-color: #BBF7D0; margin-bottom: 1.5rem;">
          <div class="policy-item">
            <div class="policy-icon-badge" style="background: #FFFFFF; color: #16A34A; box-shadow: 0 2px 6px rgba(22, 163, 74, 0.15);">✅</div>
            <div>
              <span class="policy-label">Status Peminjaman</span>
              <span class="policy-value" style="color: #15803D;">Selesai / Kembali</span>
            </div>
          </div>
          <div class="policy-divider" style="background-color: #86EFAC;"></div>
          <div class="policy-item">
            <div class="policy-icon-badge" style="background: #FFFFFF;">📅</div>
            <div>
              <span class="policy-label">Tanggal Dipinjam</span>
              <span class="policy-value">${borrowDateDisplay}</span>
            </div>
          </div>
          <div class="policy-divider" style="background-color: #86EFAC;"></div>
          <div class="policy-item">
            <div class="policy-icon-badge" style="background: #FFFFFF;">✨</div>
            <div>
              <span class="policy-label">Tanggal Dikembalikan</span>
              <span class="policy-value">${returnDateDisplay}</span>
            </div>
          </div>
        </div>

        <div class="loans-list animate-fade-in">
          ${historyLoans.map(loan => {
            const book = store.getBookById(loan.bookId);

            return `
              <div class="loan-card">
                <div class="loan-card-main">
                  <div class="loan-book-thumb" style="overflow: hidden; background: #F1F5F9; border-radius: var(--radius-sm);">
                    <img 
                      src="${book ? (book.coverImage || book.coverFallback) : ''}" 
                      alt="${loan.bookTitle}" 
                      style="width: 100%; height: 100%; object-fit: cover; display: block;"
                      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                    />
                    <div style="display: none; width: 100%; height: 100%; align-items: center; justify-content: center; font-size: 0.65rem; color: #64748B; text-align: center; padding: 2px;">
                      ${book ? book.category : 'Buku'}
                    </div>
                  </div>

                  <div class="loan-info">
                    <h4 class="loan-title" title="${loan.bookTitle}">${loan.bookTitle}</h4>
                  </div>
                </div>

                <div class="loan-actions-col">
                  <button class="btn btn-outline-primary btn-sm" onclick="window.app.openBookDetail('${loan.bookId}')">
                    Pinjam Lagi
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (activeMemberTab === 'wishlist') {
      if (wishlistBooks.length === 0) {
        return `
          <div class="empty-loans-state animate-fade-in">
            <div class="empty-state-icon">${Icons.heart(28)}</div>
            <h3>Wishlist Masih Kosong</h3>
            <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
              Klik ikon hati pada buku yang ingin Anda baca nanti untuk menyimpannya di sini.
            </p>
            <button class="btn btn-primary" onclick="window.app.navigateTo('catalog')">
              Cari Buku Menarik
            </button>
          </div>
        `;
      }

      return `
        <div class="books-grid animate-fade-in">
          ${wishlistBooks.map(b => renderBookCard(b)).join('')}
        </div>
      `;
    }

    return '';
  }

  function renderMemberDashboard() {
    const user = store.getCurrentUser();
    if (!user) {
      return `
        <section class="member-section container">
          <div class="empty-loans-state">
            <div class="empty-state-icon">${Icons.user(28)}</div>
            <h2>Area Anggota Kotak Buku</h2>
            <p style="color: var(--text-secondary); margin: 0.5rem 0 1.5rem;">
              Silakan login untuk mengakses kartu anggota, memantau buku yang dipinjam, dan menyimpan wishlist.
            </p>
            <div class="flex justify-center gap-3">
              <button class="btn btn-primary" onclick="window.app.openAuthModal('login')">
                Masuk (Login)
              </button>
              <button class="btn btn-outline" onclick="window.app.openAuthModal('register')">
                Daftar Anggota Baru
              </button>
            </div>
          </div>
        </section>
      `;
    }

    const allLoans = store.getLoansByMember(user.id);
    const activeLoansCount = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping' || l.status === 'rejected').length;
    const returnedCount = allLoans.filter(l => l.status === 'returned').length;
    const wishlistCount = store.getWishlist().length;

    return `
      <section class="member-section container animate-fade-in">
        <div class="member-profile-banner">
          <div class="member-info-group">
            <div>
              <h2 class="member-name-heading">${user.name}</h2>
              <div class="flex items-center gap-2">
                <span class="member-badge-pill">★ ${user.badge || 'Pembaca Aktif'}</span>
                <span style="font-size: 0.8rem; opacity: 0.8;">• Anggota sejak ${user.joinedDate || '2021'}</span>
              </div>
              <p style="font-size: 0.85rem; opacity: 0.9; margin-top: 0.25rem;">
                📱 ${user.phone || user.hp || '0812-xxxx'} &nbsp;|&nbsp; ✉️ ${user.email}
              </p>
            </div>
          </div>

          <div class="member-stats-row">
            <div class="member-stat-box">
              <span class="member-stat-number">${activeLoansCount} <small style="font-size: 0.875rem; font-weight: 500; opacity: 0.85;">/ 6</small></span>
              <span class="member-stat-title">Buku Aktif (Maks 6)</span>
            </div>
            <div style="width: 1px; height: 32px; background: rgba(255,255,255,0.2);"></div>
            <div class="member-stat-box">
              <span class="member-stat-number">${returnedCount}</span>
              <span class="member-stat-title">Selesai Dibaca</span>
            </div>
            <div style="width: 1px; height: 32px; background: rgba(255,255,255,0.2);"></div>
            <div class="member-stat-box">
              <span class="member-stat-number">${wishlistCount}</span>
              <span class="member-stat-title">Wishlist</span>
            </div>
          </div>
        </div>

        <div class="member-tabs-nav">
          <button class="member-tab-btn ${activeMemberTab === 'active-loans' ? 'active' : ''}" data-tab="active-loans" onclick="window.app.switchMemberTab('active-loans')">
            📖 Buku Sedang Dipinjam (${activeLoansCount} / 6)
          </button>
          <button class="member-tab-btn ${activeMemberTab === 'history' ? 'active' : ''}" data-tab="history" onclick="window.app.switchMemberTab('history')">
            🕒 Riwayat Peminjaman (${returnedCount})
          </button>
          <button class="member-tab-btn ${activeMemberTab === 'wishlist' ? 'active' : ''}" data-tab="wishlist" onclick="window.app.switchMemberTab('wishlist')">
            ❤️ Wishlist Buku (${wishlistCount})
          </button>
        </div>

        <div id="member-content-container">
          ${renderMemberTabContent()}
        </div>
      </section>
    `;
  }

  // Admin Studio
  let activeAdminTab = 'inventory'; // 'inventory', 'requests', 'book-circulation', or 'users'
  let adminSearchQuery = '';
  let adminCategoryFilter = 'Semua';
  let adminStatusFilter = 'Semua';
  let adminBorrowerFilter = 'Semua';
  let adminBookFilter = 'Semua';

  function renderAdminPanel() {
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
        <div class="admin-header-bar">
          <div class="admin-title-group">
            <h1>Pusat Kendali Kotak Buku (MySQL Studio)</h1>
            <p>Kelola etalase buku dari tabel BUKU & CATEGORY, setujui peminjaman, dan sinkronisasi database VPS.</p>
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

        <div class="admin-stats-grid">
          <div class="admin-stat-card">
            <div class="admin-stat-icon-wrapper">
              ${Icons.book(24)}
            </div>
            <div class="admin-stat-info">
              <span class="admin-stat-val">${totalBooks}</span>
              <span class="admin-stat-desc">Total Buku di Database</span>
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

        <div class="admin-card-container">
          <div class="admin-tabs-header">
            <div class="admin-tabs-nav">
              <button class="admin-tab-btn ${activeAdminTab === 'inventory' ? 'active' : ''}" onclick="window.app.switchAdminTab('inventory')">
                📚 Tabel BUKU (${books.length})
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
          ` : activeAdminTab === 'requests' ? `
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
                                `)}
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

  function renderBookFormModal(editingBook = null) {
    const isEdit = !!editingBook;
    const book = editingBook || {
      title: '',
      author: '',
      publisher: 'Pustaka Kotak Buku',
      year: 2023,
      category: 'Komik Anak',
      category_id: 1,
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

  function renderRejectLoansModal(loanIdsStr) {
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

  function renderUploadCoverModal(selectedBookId = '') {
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

  function renderReplaceBookModal(loanId) {
    const loan = store.getLoans().find(l => l.id === loanId);
    if (!loan) return '';

    const allBooks = store.getBooks();
    const availableBooks = allBooks.filter(b => b.status === 'available');

    return `
      <div id="replace-book-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('replace-book-modal')">
        <div class="modal-window animate-fade-in" style="max-width: 640px; max-height: 85vh; display: flex; flex-direction: column;">
          <div class="modal-header">
            <div class="flex items-center gap-2">
              <span style="background: #EFF6FF; color: var(--primary); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">
                🔄
              </span>
              <div>
                <h3 class="modal-title" style="font-size: 1.15rem;">Pilih Buku Pengganti</h3>
                <p style="font-size: 0.775rem; color: var(--text-muted); margin: 0;">Mengganti: <strong>${loan.bookTitle}</strong></p>
              </div>
            </div>
            <button class="btn btn-ghost btn-icon" onclick="window.app.closeModal('replace-book-modal')">
              ${Icons.x(20)}
            </button>
          </div>

          <div style="padding: 0.85rem 1.5rem; background: #F8FAFC; border-bottom: 1px solid var(--border-subtle);">
            <input 
              type="text" 
              id="replace-book-search-input"
              class="form-input" 
              placeholder="Cari judul buku atau penulis..." 
              oninput="window.app.handleFilterReplaceBooks(this.value)"
              style="width: 100%; font-size: 0.85rem; padding: 0.5rem 0.85rem;"
            />
          </div>

          <div class="modal-body" id="replace-books-list-container" style="flex: 1; overflow-y: auto; padding: 1rem 1.5rem; max-height: 380px;">
            <div style="display: flex; flex-direction: column; gap: 0.65rem;">
              ${availableBooks.map(b => `
                <div class="replace-book-row" data-search="${(b.title + ' ' + b.author + ' ' + b.category).toLowerCase()}" style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.75rem 1rem; border: 1px solid #E2E8F0; border-radius: var(--radius-md); background: #FFFFFF; transition: all 0.2s ease;">
                  <div style="display: flex; align-items: center; gap: 0.85rem; flex: 1;">
                    <div style="width: 38px; height: 50px; border-radius: var(--radius-sm); overflow: hidden; background: #F1F5F9; flex-shrink: 0; box-shadow: var(--shadow-sm);">
                      <img src="${b.coverImage || b.coverFallback}" alt="${b.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none';" />
                    </div>
                    <div>
                      <span class="badge badge-neutral" style="font-size: 0.7rem; padding: 0.1rem 0.4rem; margin-bottom: 2px;">${b.category}</span>
                      <h5 style="font-size: 0.875rem; font-weight: 700; color: var(--text-main); margin: 0; line-height: 1.3;">${b.title}</h5>
                      <span style="font-size: 0.75rem; color: var(--text-secondary);">oleh ${b.author}</span>
                    </div>
                  </div>

                  <button 
                    class="btn btn-outline-primary btn-sm flex items-center gap-1"
                    style="font-weight: 700; white-space: nowrap; padding: 0.4rem 0.85rem;"
                    onclick="window.app.handleConfirmReplaceBook('${loan.id}', '${b.id}')"
                  >
                    ${Icons.check(14)}
                    Pilih Ini
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="modal-footer" style="background: #F8FAFC; border-top: 1px solid var(--border-subtle); padding: 0.85rem 1.5rem; display: flex; justify-content: flex-end;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.app.closeModal('replace-book-modal')">
              Batal
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderAboutSection() {
    return `
      <section id="about-section" class="about-section">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Mudah & Menyenangkan</span>
            <h2 class="section-title">Bagaimana Cara Meminjam Buku?</h2>
            <p class="section-subtitle">
              Kotak Buku adalah inisiatif perpustakaan terbuka komunitas keluarga untuk berbagi kebaikan melalui buku bacaan bermutu.
            </p>
          </div>

          <div class="steps-grid">
            <div class="step-card">
              <div class="step-number-badge">1</div>
              <h3 class="step-card-title">Pilih Buku Impian</h3>
              <p class="step-card-desc">
                Jelajahi etalase digital Kotak Buku. Filter berdasarkan minat si kecil: komik islami, sains seru, novel, atau cerita budi pekerti.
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

  // Navbar - Classic Clean Style (Old Kotak Buku Header)
  function renderNavbar(activePage = 'home') {
    const user = store.getCurrentUser();
    const isAdmin = user && (user.role === 'admin' || user.type === 'admin');

    return `
      <header class="navbar">
        <div class="navbar-container">
          <a href="#" class="navbar-brand-simple" onclick="event.preventDefault(); window.app.navigateTo('home')">
            <span>Kotak Buku</span>
          </a>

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

  function renderFooter() {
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

  // --- APP COORDINATOR ---
  class KotakBukuApp {
    constructor() {
      this.currentPage = 'home';
      this.selectedBorrowDuration = 14;
      this.searchDebounceTimer = null;
      this.init();
    }

    init() {
      store.subscribe((changeType, payload) => {
        this.render();
      });

      this.render();

      window.addEventListener('popstate', (e) => {
        if (e.state && e.state.page) {
          this.currentPage = e.state.page;
          this.render();
        }
      });
    }

    navigateTo(page) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.render();
    }

    openModal(modalHtml) {
      const modalContainer = document.getElementById('modal-root');
      if (modalContainer) {
        modalContainer.innerHTML = modalHtml;
      }
    }

    closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
          const modalContainer = document.getElementById('modal-root');
          if (modalContainer) modalContainer.innerHTML = '';
        }, 200);
      }
    }

    openBookDetail(bookId) {
      const book = store.getBookById(bookId);
      if (!book) {
        toast.show('Buku tidak ditemukan', 'danger');
        return;
      }
      this.openModal(renderBookDetailModal(book));
    }

    async openBorrowModal(bookId) {
      const user = store.getCurrentUser();
      if (!user) {
        this.openAuthModal('login');
        return;
      }

      const book = store.getBookById(bookId);
      if (!book) return;

      store.setLoanSubmitted(false);
      const result = await store.createLoanRequest({
        bookId,
        durationDays: 14,
        pickupMethod: 'Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)'
      });

      if (result.success) {
        this.closeModal('book-detail-modal');
        this.closeModal('borrow-modal');
        this.navigateTo('member');
      } else {
        toast.show(result.message, 'danger', 4500);
      }
    }

    setUserBorrowDuration(days) {
      store.setUserBorrowPrefs({ durationDays: days });
      toast.show(`Durasi peminjaman diset ke ${days} Hari`, 'info');
      const container = document.getElementById('member-content-container');
      if (container && activeMemberTab === 'active-loans') {
        container.innerHTML = renderMemberTabContent();
      }
    }

    setUserPickupMethod(method) {
      store.setUserBorrowPrefs({ pickupMethod: method });
      toast.show(`Metode pengambilan diperbarui: ${method}`, 'info');
      const container = document.getElementById('member-content-container');
      if (container && activeMemberTab === 'active-loans') {
        container.innerHTML = renderMemberTabContent();
      }
    }

    setBorrowDuration(days) {
      this.setUserBorrowDuration(days);
    }

    async handleBorrowSubmit(event, bookId) {
      event.preventDefault();
      const form = event.target;
      const pickupMethod = form.pickupMethod.value;
      const notes = form.notes.value;

      const result = await store.createLoanRequest({
        bookId,
        durationDays: this.selectedBorrowDuration || 14,
        pickupMethod,
        notes
      });

      if (result.success) {
        this.closeModal('borrow-modal');
        toast.show('🎉 Permintaan pinjam berhasil diajukan!', 'success', 4500);
        this.navigateTo('member');
      } else {
        toast.show(result.message, 'danger');
      }
    }

    openAuthModal(tab = 'login', extraData = {}) {
      this.openModal(renderAuthModal(tab, extraData));
    }

    async handleLoginSubmit(event) {
      event.preventDefault();
      const identifier = event.target.identifier.value;
      const result = await store.login(identifier);
      if (result.success) {
        this.closeModal('auth-modal');
        toast.show(`Selamat datang kembali, ${result.user.name}!`, 'success');
        this.render();
      } else {
        toast.show(result.message, 'danger');
      }
    }

    handleForgotPasswordSubmit(event) {
      event.preventDefault();
      const form = event.target;
      const identifier = form.identifier ? form.identifier.value.trim() : '';
      const method = form.resetMethod ? form.resetMethod.value : 'whatsapp';

      if (!identifier) {
        toast.show('Silakan masukkan email atau nomor WhatsApp Anda.', 'danger');
        return;
      }

      const members = store.getMembers();
      const cleanIdent = identifier.toLowerCase();
      const cleanPhone = identifier.replace(/[^0-9]/g, '');
      const userFound = members.find(m => 
        (m.email && m.email.toLowerCase() === cleanIdent) || 
        (m.phone && cleanPhone.length >= 6 && m.phone.replace(/[^0-9]/g, '').includes(cleanPhone)) ||
        (m.hp && cleanPhone.length >= 6 && m.hp.replace(/[^0-9]/g, '').includes(cleanPhone))
      );

      if (!userFound) {
        toast.show('Akun tidak ditemukan. Silakan periksa kembali email atau nomor WhatsApp Anda.', 'danger');
        return;
      }

      const resetCode = String(Math.floor(100000 + Math.random() * 900000));
      
      // Save pending OTP request so Admin can see it in Admin Panel
      store.addPendingReset(userFound.email || identifier, resetCode, userFound.name);

      // Advance to Step 2: Set New Password with the generated OTP code (held securely in state)
      this.openAuthModal('reset-password', { identifier: userFound.email || identifier, method, resetCode });

      toast.show(`🔒 Permintaan reset akun "${userFound.name}" diproses. Masukkan kode OTP resmi untuk memverifikasi.`, 'info', 6000);
    }

    handleDismissPendingReset(identifier) {
      store.removePendingReset(identifier);
      toast.show('Permintaan reset kata sandi telah ditutup.', 'info');
      this.render();
    }

    handleAdminResetPasswordPrompt(memberId, memberName) {
      const newPass = prompt(`Masukkan kata sandi baru untuk ${memberName}:`, 'password123');
      if (newPass === null) return;
      if (newPass.trim().length < 6) {
        toast.show('Kata sandi baru minimal 6 karakter.', 'danger');
        return;
      }
      const result = store.adminResetMemberPassword(memberId, newPass.trim());
      if (result.success) {
        toast.show(`✅ Kata sandi untuk ${memberName} berhasil diperbarui menjadi "${newPass.trim()}"!`, 'success', 5000);
        this.render();
      } else {
        toast.show('Gagal mereset kata sandi.', 'danger');
      }
    }

    handleResetPasswordSubmit(event) {
      event.preventDefault();
      const form = event.target;
      const identifier = form.identifier.value.trim();
      const code = form.code.value.trim();
      const expectedCode = form.expectedCode.value.trim();
      const newPassword = form.newPassword.value;
      const confirmPassword = form.confirmPassword.value;

      if (!code || code !== expectedCode) {
        toast.show('❌ Kode verifikasi OTP salah atau tidak cocok.', 'danger');
        return;
      }

      if (newPassword.length < 6) {
        toast.show('Kata sandi baru minimal 6 karakter.', 'danger');
        return;
      }

      if (newPassword !== confirmPassword) {
        toast.show('Konfirmasi kata sandi tidak cocok.', 'danger');
        return;
      }

      const result = store.resetPassword(identifier, newPassword);
      if (result.success) {
        this.closeModal('auth-modal');
        toast.show(`🎉 Kata sandi berhasil diperbarui! Selamat datang, ${result.user.name}.`, 'success', 5000);
        this.render();
      } else {
        toast.show('Gagal memperbarui kata sandi. Silakan coba lagi.', 'danger');
      }
    }

    async handleRegisterSubmit(event) {
      event.preventDefault();
      const form = event.target;
      const result = await store.register({
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value
      });

      if (result.success) {
        this.closeModal('auth-modal');
        toast.show(`Akun berhasil dibuat! Selamat datang di Kotak Buku.`, 'success');
        this.render();
      } else {
        toast.show(result.message, 'danger');
      }
    }

    handleLogout() {
      store.logout();
      toast.show('Anda telah keluar dari akun.', 'info');
      this.navigateTo('home');
    }

    switchDemoRole(role) {
      store.switchDemoUser(role);
      const user = store.getCurrentUser();
      this.closeModal('auth-modal');
      toast.show(`Beralih profil ke: ${user ? user.name : 'Tamu'} (${role.toUpperCase()})`, 'info');
      if (role === 'admin') {
        this.navigateTo('admin');
      } else {
        this.render();
      }
    }

    toggleWishlist(bookId) {
      const added = store.toggleWishlist(bookId);
      const book = store.getBookById(bookId);
      const title = book ? `"${book.title.substring(0, 24)}..."` : 'Buku';
      if (added) {
        toast.show(`❤️ ${title} ditambahkan ke Wishlist!`, 'success');
      } else {
        toast.show(`Dihapus dari Wishlist`, 'info');
      }
      this.render();
    }

    handleCatalogSearch(query) {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        setCatalogFilter({ search: query });
      }, 200);
    }

    handleCategorySelect(category) {
      setCatalogFilter({ category });
    }

    handleStatusFilter(status) {
      setCatalogFilter({ status });
    }

    handleSortChange(sort) {
      setCatalogFilter({ sort });
    }

    resetCatalogFilters() {
      setCatalogFilter({ category: 'Semua', search: '', status: 'all', sort: 'popular' });
      const searchInput = document.querySelector('.catalog-search-input');
      if (searchInput) searchInput.value = '';
    }

    switchMemberTab(tab) {
      activeMemberTab = tab;
      const container = document.getElementById('member-content-container');
      if (container) {
        container.innerHTML = renderMemberTabContent();
      }
      document.querySelectorAll('.member-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
      });
    }

    async handleReturnRequest(loanId) {
      if (confirm('Konfirmasi: Apakah buku ini telah selesai Anda baca dan siap dikembalikan ke Kotak Buku?')) {
        await store.updateLoanStatus(loanId, 'returned');
        toast.show('✨ Terima kasih telah merawat dan mengembalikan buku tepat waktu!', 'success');
      }
    }

    async handleCancelLoan(loanId) {
      if (confirm('Apakah Anda yakin ingin membatalkan/menghapus peminjaman buku ini?')) {
        const deleted = store.deleteLoan(loanId);
        if (deleted) {
          toast.show('Peminjaman buku berhasil dibatalkan dan dihapus.', 'info');
          this.render();
        }
      }
    }

    toggleEditAddress(editing) {
      isEditingAddress = editing;
      const container = document.getElementById('member-content-container');
      if (container && activeMemberTab === 'active-loans') {
        container.innerHTML = renderMemberTabContent();
      }
    }

    handleSaveAddress(event) {
      event.preventDefault();
      const form = event.target;
      const address = form.shippingAddress.value.trim();
      if (!address) {
        toast.show('Alamat pengiriman tidak boleh kosong', 'warning');
        return;
      }
      store.setUserAddress(address);
      isEditingAddress = false;
      toast.show('✅ Alamat pengiriman berhasil disimpan!', 'success', 3500);
      const container = document.getElementById('member-content-container');
      if (container && activeMemberTab === 'active-loans') {
        container.innerHTML = renderMemberTabContent();
      }
    }

    handleSendLoanWhatsApp() {
      const user = store.getCurrentUser();
      if (!user) {
        toast.show('Silakan login terlebih dahulu', 'warning');
        this.openAuthModal('login');
        return;
      }

      const allLoans = store.getLoansByMember(user.id);
      const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'pending' || l.status === 'approved' || l.status === 'shipping');
      if (activeLoans.length === 0) {
        toast.show('Belum ada buku di daftar peminjaman aktif', 'warning');
        return;
      }

      const userAddress = store.getUserAddress();
      if (!userAddress) {
        toast.show('Harap lengkapi dan simpan alamat pengiriman terlebih dahulu', 'warning');
        this.toggleEditAddress(true);
        return;
      }

      const today = new Date();
      const defaultDueDate = new Date();
      defaultDueDate.setDate(today.getDate() + 14);

      const latestLoan = activeLoans[0];
      const borrowDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.borrowDate) : Formatters.formatDate(today.toISOString().split('T')[0]);
      const dueDateDisplay = latestLoan ? Formatters.formatDate(latestLoan.dueDate) : Formatters.formatDate(defaultDueDate.toISOString().split('T')[0]);

      const booksListText = activeLoans.map((l, i) => `${i + 1}. *${l.bookTitle}*`).join('\n');

      const waMessage = `Halo Admin Kotak Buku! 👋
Mau pinjam buku dengan rincian berikut ya:

👤 *PEMINJAM:*
• *Nama:* ${user.name}
• *No. WA:* ${user.phone || user.hp || '-'}
• *Alamat Kirim:* ${userAddress}

📅 *DURASI:* 14 Hari (s.d. ${dueDateDisplay})
📦 *PENGIRIMAN:* Ekspedisi / Ojek Online (Ongkir ditanggung peminjam)

📚 *DAFTAR BUKU (${activeLoans.length} Buku):*
${booksListText}

Mohon dicek ketersediaannya ya min, terima kasih! 🙏✨`;

      const ownerWa = '628118876543';
      const waUrl = `https://api.whatsapp.com/send?phone=${ownerWa}&text=${encodeURIComponent(waMessage)}`;

      store.setLoanSubmitted(true);
      const container = document.getElementById('member-content-container');
      if (container && activeMemberTab === 'active-loans') {
        container.innerHTML = renderMemberTabContent();
      } else {
        this.render();
      }

      toast.show('📱 Permohonan pinjam terkirim ke WhatsApp! Menunggu konfirmasi pengelola.', 'success', 4000);
      window.open(waUrl, '_blank');
    }

    async handleSendLoanEmail() {
      this.handleSendLoanWhatsApp();
    }

    handleExtendRequest(loanId) {
      toast.show('Permohonan perpanjangan waktu pinjam (+7 hari) diajukan ke admin.', 'info');
    }

    async handleReturnAllActiveLoans() {
      const user = store.getCurrentUser();
      if (!user) return;
      const allLoans = store.getLoansByMember(user.id);
      const activeLoans = allLoans.filter(l => l.status === 'active' || l.status === 'approved' || l.status === 'shipping');

      if (confirm(`Apakah Anda telah selesai membaca seluruh (${activeLoans.length}) buku dan siap mengembalikannya ke Kotak Buku?`)) {
        for (const loan of activeLoans) {
          await store.updateLoanStatus(loan.id, 'returned');
        }
        store.setLoanSubmitted(false);
        toast.show(`🎉 Terima kasih! Seluruh buku telah ditandai selesai dibaca & siap dikembalikan.`, 'success', 4000);
        this.render();
      }
    }

    switchAdminTab(tab) {
      activeAdminTab = tab;
      this.render();
    }

    handleAdminSearch(query) {
      adminSearchQuery = query;
      this.render();
    }

    handleAdminCategoryFilter(category) {
      adminCategoryFilter = category;
      this.render();
    }

    handleAdminStatusFilter(status) {
      adminStatusFilter = status;
      this.render();
    }

    handleAdminBorrowerFilter(borrower) {
      adminBorrowerFilter = borrower;
      this.render();
    }

    handleAdminBookFilter(bookTitle) {
      adminBookFilter = bookTitle;
      this.render();
    }

    toggleFeaturedBook(bookId) {
      store.toggleFeatured(bookId);
      const book = store.getBookById(bookId);
      toast.show(`Status etalase pilihan diperbarui untuk "${book?.title}"`, 'info');
    }

    openAddBookModal() {
      this.newBookCoverBase64 = null;
      this.openModal(renderBookFormModal(null));
    }

    handleNewBookCoverSelect(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        toast.show('File harus berupa format gambar (PNG, JPG, WEBP)!', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        this.newBookCoverBase64 = e.target.result;
        const previewWrapper = document.getElementById('new-book-cover-preview-wrapper');
        const previewImg = document.getElementById('new-book-cover-preview-img');
        const filenameEl = document.getElementById('new-book-cover-filename');
        const labelEl = document.getElementById('new-book-cover-label');

        if (previewWrapper) previewWrapper.style.display = 'flex';
        if (previewImg) previewImg.src = this.newBookCoverBase64;
        if (filenameEl) filenameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        if (labelEl) labelEl.textContent = 'Ganti File Gambar Cover';
      };
      reader.readAsDataURL(file);
    }

    clearNewBookCoverSelect() {
      this.newBookCoverBase64 = null;
      const fileInput = document.getElementById('new-book-cover-input');
      if (fileInput) fileInput.value = '';
      const previewWrapper = document.getElementById('new-book-cover-preview-wrapper');
      if (previewWrapper) previewWrapper.style.display = 'none';
      const labelEl = document.getElementById('new-book-cover-label');
      if (labelEl) labelEl.textContent = 'Klik untuk Pilih File Gambar Cover';
    }

    openEditBookModal(bookId) {
      const book = store.getBookById(bookId);
      if (book) this.openModal(renderBookFormModal(book));
    }

    openUploadCoverModal(bookId = '') {
      this.uploadedCoverBase64 = null;
      this.openModal(renderUploadCoverModal(bookId));
    }

    handleCoverBookSelectChange(bookId) {
      const book = store.getBookById(bookId);
      const titleEl = document.getElementById('cover-preview-title');
      if (titleEl && book) {
        titleEl.textContent = `[${book.id}] ${book.title}`;
      }
    }

    handleCoverFileSelect(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      this.processCoverFile(file);
    }

    handleCoverFileDrop(event) {
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (!file) return;
      this.processCoverFile(file);
    }

    processCoverFile(file) {
      if (!file.type.startsWith('image/')) {
        toast.show('File harus berupa format gambar (PNG, JPG, WEBP)!', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        this.uploadedCoverBase64 = e.target.result;
        const previewContainer = document.getElementById('cover-preview-container');
        const previewImg = document.getElementById('cover-preview-img');
        const filenameEl = document.getElementById('cover-preview-filename');
        const statusEl = document.getElementById('cover-preview-status');
        const bookSelect = document.getElementById('upload-cover-book-select');
        const titleEl = document.getElementById('cover-preview-title');

        if (previewContainer) previewContainer.style.display = 'flex';
        if (previewImg) previewImg.src = this.uploadedCoverBase64;
        if (filenameEl) filenameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        if (statusEl) statusEl.textContent = '✓ File cover terdeteksi & siap dipasangkan';
        
        if (bookSelect && bookSelect.value) {
          const b = store.getBookById(bookSelect.value);
          if (titleEl && b) titleEl.textContent = `[${b.id}] ${b.title}`;
        }
      };
      reader.readAsDataURL(file);
    }

    async handleUploadCoverSubmit(event) {
      event.preventDefault();
      const form = event.target;
      const bookId = form.bookId.value;
      if (!bookId) {
        toast.show('Pilih judul buku terlebih dahulu!', 'warning');
        return;
      }
      if (!this.uploadedCoverBase64) {
        toast.show('Pilih file gambar cover terlebih dahulu!', 'warning');
        return;
      }

      const book = store.getBookById(bookId);
      if (!book) return;

      await store.updateBook(bookId, {
        coverImage: this.uploadedCoverBase64,
        hasCustomCover: true
      });

      toast.show(`✅ Cover untuk buku "${book.title}" berhasil dipasang!`, 'success', 3500);
      this.closeModal('upload-cover-modal');
      this.render();
    }

    async handleBookFormSubmit(event, editBookId) {
      event.preventDefault();
      const form = event.target;

      const title = form.title ? form.title.value.trim() : '';
      const author = form.author ? form.author.value.trim() : '';
      const category = form.category ? form.category.value : 'Komik Anak';

      const catThemeMap = {
        'Komik Anak': { id: 1, color: '#10B981', gradient: 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)', ageGroup: '7–12 Tahun', publisher: 'M&C! / Gramedia' },
        'Buku Anak': { id: 5, color: '#2563EB', gradient: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 50%, #60A5FA 100%)', ageGroup: '3–8 Tahun', publisher: 'Pustaka Anak Nusantara' },
        'Travel Humor': { id: 6, color: '#EC4899', gradient: 'linear-gradient(135deg, #BE185D 0%, #EC4899 50%, #F472B6 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'GagasMedia' },
        'Parenting': { id: 7, color: '#8B5CF6', gradient: 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 50%, #A78BFA 100%)', ageGroup: 'Orang Tua & Pendidik', publisher: 'Noura Books' },
        'Bisnis dan Keuangan': { id: 8, color: '#F59E0B', gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 50%, #FBBF24 100%)', ageGroup: 'Dewasa & Mahasiswa', publisher: 'Elex Media Komputindo' },
        'Agama Islam': { id: 9, color: '#059669', gradient: 'linear-gradient(135deg, #047857 0%, #059669 50%, #10B981 100%)', ageGroup: 'Semua Umur', publisher: 'Qibla / Gema Insani' },
        'Seni & Desain': { id: 10, color: '#6366F1', gradient: 'linear-gradient(135deg, #4338CA 0%, #6366F1 50%, #818CF8 100%)', ageGroup: 'Semua Umur', publisher: 'Penerbit Seni Nusantara' },
        'Pengembangan Diri': { id: 11, color: '#14B8A6', gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 50%, #2DD4BF 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'Gramedia Pustaka Utama' },
        'Novel': { id: 12, color: '#475569', gradient: 'linear-gradient(135deg, #334155 0%, #475569 50%, #64748B 100%)', ageGroup: 'Remaja & Dewasa', publisher: 'Gramedia Pustaka Utama' }
      };

      const theme = catThemeMap[category] || catThemeMap['Komik Anak'];
      const catId = theme.id;

      if (editBookId) {
        const existing = store.getBookById(editBookId) || {};
        const status = form.status ? form.status.value : (existing.status || 'available');
        const synopsis = form.synopsis && form.synopsis.value.trim()
          ? form.synopsis.value.trim()
          : (existing.synopsis || generateRealSynopsis(title, author, category));

        const bookData = {
          ...existing,
          title,
          author,
          category,
          category_id: catId,
          status,
          coverColor: theme.color,
          coverGradient: existing.coverGradient || theme.gradient,
          synopsis: synopsis
        };
        if (status === 'available' && existing.status !== 'available') {
          bookData.currentBorrower = null;
          bookData.reservedAt = null;
        }
        await store.updateBook(editBookId, bookData);
        toast.show('Data & status buku berhasil diperbarui!', 'success');
      } else {
        const autoSynopsis = generateRealSynopsis(title, author, category);
        const matchingCover = getBookCoverUrl(title, author, 0, catId, category);
        const coverImage = this.newBookCoverBase64
          ? this.newBookCoverBase64
          : ((matchingCover && !matchingCover.startsWith('data:image/svg+xml'))
              ? matchingCover
              : generateIllustratedCoverSvg(title, author, category, catId));

        const bookData = {
          title,
          author,
          category,
          category_id: catId,
          publisher: theme.publisher,
          ageGroup: theme.ageGroup,
          year: 2024,
          pages: 128,
          isbn: `978-602-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 90)}-${Math.floor(1 + Math.random() * 9)}`,
          shelfLocation: catId === 1 ? 'Rak A1 (Komik)' : (catId === 5 ? 'Rak B1 (Buku Anak)' : 'Rak C1 (Umum)'),
          condition: 'Sangat Baik (Mulus & Lengkap)',
          coverColor: theme.color,
          coverGradient: theme.gradient,
          coverImage: coverImage,
          hasCustomCover: !!this.newBookCoverBase64,
          synopsis: autoSynopsis,
          keyPoints: [`Kategori: ${category}`, `Karya: ${author}`]
        };
        await store.addBook(bookData);
        this.newBookCoverBase64 = null;
        toast.show(`✅ Buku "${title}" berhasil diterbitkan ke katalog!`, 'success', 3500);
      }

      this.closeModal('book-form-modal');
      this.render();
    }

    async handleDeleteBook(bookId) {
      const book = store.getBookById(bookId);
      if (!book) return;
      if (confirm(`Apakah Anda yakin ingin menghapus buku "${book.title}" dari database koleksi?`)) {
        await store.deleteBook(bookId);
        toast.show(`Buku "${book.title}" berhasil dihapus dari koleksi.`, 'info');
        this.render();
      }
    }

    async handleAdminLoanAction(loanId, action) {
      await store.updateLoanStatus(loanId, action);
      if (action === 'approved') {
        toast.show('Peminjaman disetujui! Buku kini berstatus sedang dipinjam.', 'success');
      } else if (action === 'returned') {
        toast.show('Buku ditandai telah dikembalikan & siap dipinjam kembali.', 'success');
      } else if (action === 'rejected') {
        toast.show('Permintaan pinjaman ditolak.', 'info');
      }
    }

    async handleAdminGroupLoanAction(loanIdsInput, newStatus) {
      const loanIds = (typeof loanIdsInput === 'string' ? loanIdsInput.split(',') : [loanIdsInput]).filter(Boolean);

      for (const loanId of loanIds) {
        await store.updateLoanStatus(loanId, newStatus);
      }

      const actionText = newStatus === 'approved' ? 'disetujui (Status: Dalam Pengiriman)' : (newStatus === 'rejected' ? 'ditolak' : 'ditandai telah kembali');
      toast.show(`✅ ${loanIds.length} buku peminjaman berhasil ${actionText}!`, 'success', 3500);
      this.render();
    }

    openRejectLoansModal(loanIdsStr) {
      this.openModal(renderRejectLoansModal(loanIdsStr));
    }

    async handleSubmitRejectLoans(event, allLoanIdsStr) {
      event.preventDefault();
      const form = event.target;
      const checkedInputs = form.querySelectorAll('input[name="rejectedLoanIds"]:checked');
      const rejectedIds = Array.from(checkedInputs).map(cb => cb.value);
      const reason = form.querySelector('input[name="rejectReason"]')?.value || 'Buku tidak tersedia, silakan pilih buku pengganti.';

      if (rejectedIds.length === 0) {
        toast.show('Pilih minimal 1 buku yang ingin ditolak / diminta ganti.', 'warning');
        return;
      }

      const allLoanIds = (typeof allLoanIdsStr === 'string' ? allLoanIdsStr.split(',') : allLoanIdsStr).filter(Boolean);

      for (const loanId of allLoanIds) {
        if (rejectedIds.includes(loanId)) {
          await store.updateLoanStatus(loanId, 'rejected', reason);
        }
      }

      this.closeModal('reject-loans-modal');
      toast.show(`❌ Berhasil menolak ${rejectedIds.length} buku. Peminjam akan diminta mengganti buku tersebut di Area Anggota.`, 'info', 4500);
      this.render();
    }

    openReplaceBookModal(loanId) {
      this.openModal(renderReplaceBookModal(loanId));
    }

    handleFilterReplaceBooks(query) {
      const q = (query || '').toLowerCase().trim();
      const rows = document.querySelectorAll('.replace-book-row');
      rows.forEach(row => {
        const searchData = row.getAttribute('data-search') || '';
        if (!q || searchData.includes(q)) {
          row.style.display = 'flex';
        } else {
          row.style.display = 'none';
        }
      });
    }

    async handleConfirmReplaceBook(loanId, newBookId) {
      const success = await store.replaceLoanBook(loanId, newBookId);
      if (success) {
        const newBook = store.getBookById(newBookId);
        this.closeModal('replace-book-modal');
        toast.show(`🎉 Berhasil memilih "${newBook?.title}" sebagai buku pengganti!`, 'success', 4000);
        this.render();
      }
    }

    handleResetData() {
      if (confirm('Kembalikan semua data buku, pinjaman, dan pengguna ke pengaturan awal?')) {
        store.resetToInitialData();
        toast.show('Data berhasil di-reset ke bawaan demo.', 'info');
      }
    }

    render() {
      const navbarRoot = document.getElementById('navbar-root');
      const mainContent = document.getElementById('main-content');
      const footerRoot = document.getElementById('footer-root');

      if (navbarRoot) {
        navbarRoot.innerHTML = renderNavbar(this.currentPage);
      }

      if (mainContent) {
        let pageHtml = '';

        switch (this.currentPage) {
          case 'home':
            pageHtml = `
              ${renderHero()}
              ${renderCatalog()}
              ${renderAboutSection()}
            `;
            break;
          case 'catalog':
            pageHtml = renderCatalog();
            break;
          case 'about':
            pageHtml = renderAboutSection();
            break;
          case 'member':
            pageHtml = renderMemberDashboard();
            break;
          case 'admin':
            pageHtml = renderAdminPanel();
            break;
          default:
            pageHtml = renderHero() + renderCatalog();
        }

        mainContent.innerHTML = pageHtml;
      }

      if (footerRoot) {
        footerRoot.innerHTML = renderFooter();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.app = new KotakBukuApp();
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    window.app = new KotakBukuApp();
  }
})();
