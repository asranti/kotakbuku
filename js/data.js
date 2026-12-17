// Kotak Buku - Database dump with Authentic Book Synopses

export const INITIAL_CATEGORIES = [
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

function getCatName(id) {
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
  return map[id] || 'Komik Anak';
}

function getCoverGrad(catId) {
  const grads = {
    1: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    5: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    6: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
    7: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
    8: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    9: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    10: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
    11: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)',
    12: 'linear-gradient(135deg, #475569 0%, #334155 100%)'
  };
  return grads[catId] || 'linear-gradient(135deg, #2874C5 0%, #1A5493 100%)';
}

export function generateRealSynopsis(title = '', author = '', category = '') {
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

  // Kategori Umum Berdasarkan Kategori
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

export const RAW_BOOKS_DUMP = [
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
  [289,'Jejak Sains dalam Al Qur\'an 2','Mu’ammar Abdullah At-Tamimi, Lc.','[\"jejaksains2.png\"]','masuk',1],
  [272,'The Yummy Science 1 - Perubahan Fisika dan Kimia dalam Makanan','Jin-sub Um dan Dong-su Lee','[\"ys1.png\"]','masuk',1],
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

export function generateIllustratedCoverSvg(title = '', author = '', category = '', catId = 1) {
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

export function getBookCoverUrl(title = '', author = '', id = 0, catId = 1, category = '') {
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

export const INITIAL_BOOKS = RAW_BOOKS_DUMP.map(([id, title, author, filename, rawStatus, catId]) => {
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
    synopsis: generateRealSynopsis(title, author, catName),
    keyPoints: ['Edukasi dan literasi bermutu', 'Cocok dibaca bersama keluarga', 'Koleksi asli Kotak Buku'],
    borrowCount: (id % 25) + 5,
    tags: [catName, 'Koleksi Asli', 'Edukasi']
  };
});

export const INITIAL_MEMBERS = [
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
    joinedDate: '2021-08-05',
    badge: 'Sahabat Buku'
  }
];
