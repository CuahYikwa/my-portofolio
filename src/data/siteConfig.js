// Konfigurasi utama website CuahD3v.
// Untuk mengganti foto latar Beranda & Tentang Saya dengan foto Anda sendiri:
// Cukup ganti file di folder `public/images/hero-bg.jpg` dan `public/images/about-photo.jpg`,
// atau ubah path di bawah ini sesuai nama file foto Anda di `public/images/`.

export const siteConfig = {
  brand: {
    prefix: 'Cuah',
    suffix: 'D3v',
    fullName: 'CuahD3v',
    tagline: 'Digital Solutions & Web Development',
    location: 'Wamena, Papua Pegunungan',
    fullLocation: 'Wamena, Papua Pegunungan, Indonesia',
  },
  contact: {
    whatsappDisplay: '082197649748',
    whatsappInternational: '6282197649748',
    defaultWhatsAppMessage:
      'Halo CuahD3v, saya ingin berkonsultasi mengenai layanan yang tersedia.',
  },
  photos: {
    // Ganti file public/images/hero-bg.jpg dengan foto Anda sendiri untuk background Beranda
    heroBackground: '/images/hero-bg.jpg',
    heroBackgroundAlt: 'Latar belakang studio pengembang CuahD3v di Wamena, Papua Pegunungan',
    // Ganti file public/images/about-photo.jpg dengan foto Anda sendiri untuk bagian Tentang Saya
    aboutBackground: '/images/about-photo.jpg',
    aboutPhotoAlt: 'Foto profil CuahD3v — Web Developer di Wamena, Papua Pegunungan',
  },
  marqueeText:
    'CuahD3v Web Developer — Wamena Papua Pegunungan — Website Development — Digital Solutions — Creative Technology',
  navLinks: [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang Saya' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'portofolio', label: 'Portofolio' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'kontak', label: 'Kontak' },
  ],
  aboutHighlights: [
    'Web Developer',
    'UI/UX Enthusiast',
    'Digital Problem Solver',
    'Technology Enthusiast',
  ],
  // Angka statistik placeholder — silakan sesuaikan dengan data proyek Anda yang sebenarnya
  aboutStats: [
    {
      id: 'projects',
      value: 12,
      suffix: '+',
      label: 'Project Development',
      note: 'Placeholder — sesuaikan dengan jumlah proyek aktual',
    },
    {
      id: 'solutions',
      value: 8,
      suffix: '+',
      label: 'Digital Solutions',
      note: 'Sistem informasi, dashboard & solusi web',
    },
    {
      id: 'technologies',
      value: 10,
      suffix: '+',
      label: 'Technologies Explored',
      note: 'Stack modern frontend, backend & database',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Konsultasi',
      description:
        'Diskusi awal mengenai tujuan proyek, fitur yang dibutuhkan, target pengguna, serta estimasi waktu pengerjaan melalui WhatsApp atau tatap muka di Wamena.',
    },
    {
      number: '02',
      title: 'Analisis Kebutuhan',
      description:
        'Pemetaan alur sistem, struktur data, kebutuhan halaman, serta penyusunan spesifikasi teknis yang jelas sebelum tahap desain dimulai.',
    },
    {
      number: '03',
      title: 'Perancangan Desain',
      description:
        'Pembuatan tata letak antarmuka (UI/UX), pemilihan tipografi, skema warna, dan alur navigasi agar mudah digunakan di desktop maupun smartphone.',
    },
    {
      number: '04',
      title: 'Pengembangan',
      description:
        'Implementasi kode frontend, sistem informasi, maupun dashboard administrasi dengan struktur yang rapi, responsif, dan terukur.',
    },
    {
      number: '05',
      title: 'Testing',
      description:
        'Pengujian fungsionalitas setiap tombol, form, responsivitas layar, hingga validasi alur kerja agar sistem berjalan stabil tanpa error.',
    },
    {
      number: '06',
      title: 'Penyelesaian Proyek',
      description:
        'Penyerahan hasil proyek, panduan penggunaan sistem atau dokumen, serta dukungan penyesuaian akhir sesuai kesepakatan.',
    },
  ],
  // Data testimoni placeholder — ganti dengan testimoni asli dari klien Anda
  testimonials: [
    {
      id: 'testi-1',
      quote:
        '[Placeholder Testimoni Klien 01] — Ruang ini disiapkan untuk ulasan asli klien setelah proyek sistem informasi atau website selesai digunakan.',
      author: 'Nama Klien / Mahasiswa',
      role: 'Mahasiswa Informatika (Placeholder)',
      project: 'Sistem Informasi Tugas Akhir',
    },
    {
      id: 'testi-2',
      quote:
        '[Placeholder Testimoni Klien 02] — Ganti teks ini dengan pengalaman nyata mitra atau instansi yang menggunakan layanan dashboard administrasi CuahD3v.',
      author: 'Nama Perwakilan Instansi',
      role: 'Pengelola Administrasi (Placeholder)',
      project: 'Dashboard Pengelolaan Data',
    },
    {
      id: 'testi-3',
      quote:
        '[Placeholder Testimoni Klien 03] — Isi dengan tanggapan asli pengguna terkait layanan instalasi, optimasi perangkat, atau pendampingan teknis.',
      author: 'Nama Pengguna Layanan',
      role: 'Klien Lokal Wamena (Placeholder)',
      project: 'Maintenance & Optimasi Sistem',
    },
  ],
};
