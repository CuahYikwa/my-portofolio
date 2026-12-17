// Data portofolio contoh (template proyek lokal yang dapat diganti dengan karya nyata Anda).
// Gambar disimpan di folder public/images/ agar mudah diganti.

export const portfolioCategories = [
  'Semua',
  'Website',
  'Dashboard',
  'Sistem Informasi',
  'UI/UX',
];

export const portfolioData = [
  {
    id: 'proj-academic-si',
    title: 'Sistem Informasi Akademik & Perpustakaan',
    category: 'Sistem Informasi',
    year: 'Konsep / Sampel',
    clientType: 'Kebutuhan Akademik Mahasiswa',
    summary:
      'Rancangan sistem informasi berbasis web untuk pengelolaan data mahasiswa, katalog buku perpustakaan, peminjaman, dan laporan rekapitulasi.',
    description:
      'Proyek sampel ini dirancang sebagai referensi arsitektur Sistem Informasi Tugas Akhir. Dilengkapi alur input data tervalidasi, pencarian katalog cepat, pencatatan sirkulasi peminjaman, serta ekspor laporan rekapitulasi periodik untuk administrator.',
    technologies: ['React.js', 'Tailwind CSS', 'PHP / Laravel', 'MySQL'],
    image: '/images/portfolio-academic.jpg',
    highlights: [
      'Struktur data mahasiswa, buku, dan transaksi peminjaman terrelasi rapi',
      'Pencarian & filter data instan tanpa memuat ulang halaman',
      'Tata letak siap cetak untuk kebutuhan lampiran laporan Tugas Akhir',
    ],
    isTemplateSample: true,
  },
  {
    id: 'proj-admin-dashboard',
    title: 'Dashboard Administrasi & Rekapitulasi Data',
    category: 'Dashboard',
    year: 'Konsep / Sampel',
    clientType: 'Instansi & Manajemen Usaha',
    summary:
      'Antarmuka panel kontrol untuk memantau ringkasan statistik, manajemen pengguna, dan operasi CRUD data operasional secara terpusat.',
    description:
      'Contoh rancangan dashboard administrasi modern dengan fokus pada keterbacaan tabel angka, navigasi sidebar yang ringkas, serta ringkasan statistik yang membantu pengelola mengambil keputusan dengan cepat dari perangkat desktop maupun tablet.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'MySQL'],
    image: '/images/portfolio-dashboard.jpg',
    highlights: [
      'Ringkasan metrik operasional dengan angka tabular yang sejajar',
      'Manajemen data CRUD lengkap dengan konfirmasi aksi yang aman',
      'Dukungan mode terang dan gelap untuk kenyamanan kerja jangka panjang',
    ],
    isTemplateSample: true,
  },
  {
    id: 'proj-church-portal',
    title: 'Portal Informasi Jemaat & Komunitas Lokal',
    category: 'Website',
    year: 'Konsep / Sampel',
    clientType: 'Gereja & Organisasi Kemasyarakatan',
    summary:
      'Website informasi kegiatan pelayanan, jadwal ibadah, pengumuman komunitas, serta pendataan anggota berbasis web.',
    description:
      'Dirancang untuk membantu gereja, sekolah, maupun organisasi di Papua Pegunungan menyampaikan jadwal pelayanan, arsip warta, dan informasi agenda secara rapi dan mudah diakses melalui smartphone oleh seluruh anggota.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    image: '/images/portfolio-portal.jpg',
    highlights: [
      'Jadwal kegiatan mingguan yang ringkas dan mudah diperbarui admin',
      'Tampilan mobile-friendly agar ringan dibuka pada jaringan seluler',
      'Struktur navigasi jelas untuk informasi profil, agenda, dan kontak',
    ],
    isTemplateSample: true,
  },
  {
    id: 'proj-corporate-uiux',
    title: 'Desain Landing Page & Identitas Web Jasa Digital',
    category: 'UI/UX',
    year: 'Konsep / Sampel',
    clientType: 'UMKM & Profil Bisnis',
    summary:
      'Eksplorasi desain antarmuka landing page modern dengan hirarki tipografi yang tegas dan alur konversi langsung ke WhatsApp.',
    description:
      'Konsep UI/UX landing page yang mengutamakan kejelasan pesan, ritme ruang kosong yang lega, serta tombol aksi konsultasi yang langsung terhubung dengan WhatsApp bisnis tanpa alur registrasi yang rumit.',
    technologies: ['React.js', 'Tailwind CSS', 'Framer Motion', 'UI/UX'],
    image: '/images/portfolio-landing.jpg',
    highlights: [
      'Tata letak grid asimetris dengan fokus pada proposisi nilai layanan',
      'Animasi transisi halus yang menjaga kenyamanan pembacaan',
      'Optimasi ukuran aset agar waktu muat halaman tetap cepat',
    ],
    isTemplateSample: true,
  },
];
