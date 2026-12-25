// SABILI - interface text: Bahasa Indonesia
// DRAFT: hidden from visitors until a native speaker has reviewed it. Then remove "draft: true" at the end.
(() => {
  const TOTAL = 60;
  const hz = (c) => `${c} hizb`; // Indonesian nouns do not change with number
  // calculator, home page, account window
  const app = {
    title: "SABILI | Teman Anda di jalan kebaikan", langLabel: "Bahasa antarmuka", themeLabel: "Mode terang atau gelap", closeLabel: "Tutup", showPw: "Tampilkan kata sandi",
    hzn: hz,
    navCalc: "Kalkulator", navOpt: "Saran", navGroups: "Grup", eyebrow: "Teman Anda di jalan kebaikan",
    heroTitle: "Khatamkan Al-Qur’an <em>bersama</em>,<br>dengan rencana yang sesuai.", heroText: "Hitung lama khataman dalam hitungan detik, lalu buat grup dan ikuti kemajuannya secara langsung.",
    ctaCalc: "Hitung khataman", ctaGroup: "Buat grup", chip1: "2 sampai 30 orang", chip2: "Harian atau mingguan", chip3: "Kemajuan langsung",
    calcEyebrow: "Kalkulator", calcTitle: "Susun rencana Anda", people: "Jumlah orang", perLabel: "Hizb per orang", day: "Per hari", week: "Per minggu",
    doneLabel: "Hizb yang sudah selesai", reset: "Atur ulang", share: "Bagikan rencana", makeGroup: "Buat grup dengan rencana ini",
    resDur: "Lama khataman", resLeft: "Sisa waktu", resRate: "Bacaan grup", resEach: "Bagian tiap orang", progress: "Kemajuan", optEyebrow: "Saran",
    gEyebrow: "Grup", gTitle: "Khataman bersama, dipantau langsung", gSub: "Masuk, buat grup dengan rencana dari kalkulator, lalu undang teman dengan satu tautan.",
    install: "Pasang aplikasi", installStep1: "Ketuk tombol Bagikan di browser (kadang ada di menu ⋯).", installStep2: "Pilih “Tambah ke Layar Utama”.", installStep3: "Ketuk “Tambah”.", installNote: "Anda mungkin perlu masuk lagi di dalam aplikasi.", installed: "Aplikasi terpasang ✓",
    footer: "Teman Anda di jalan kebaikan", login: "Masuk", signup: "Buat akun", authSub: "Simpan grup Anda dan ikuti kemajuan dari perangkat apa pun.",
    name: "Nama tampilan", email: "Email", pw: "Kata sandi (min. 6 karakter)", d1: "hari", w1: "minggu",
    ringSub: "untuk menyelesaikan khataman", copied: "Tautan disalin ✓", shared: "Tautan rencana disalin ✓", finished: "Khataman selesai 🎉",
    hz, ppl: (c) => `${c} orang`, hzr: (lo, hi) => `${lo} sampai ${hi} hizb`,
    unit: (c, p) => `${c} ${p === "day" ? "hari" : "minggu"}`, per: (p) => (p === "day" ? "per hari" : "per minggu"),
    mo: (m) => `≈ ${m.replace(".", ",")} bulan`, last: (x) => `periode terakhir hanya ${hz(x)}`, fin: (d) => `selesai pada ${d}`,
    optTitle: (n) => `Saran untuk grup ${n} orang`
  };

  // groups
  const groups = {
    account: "Akun", invite: "Tautan undangan: masuk, lalu ketuk Gabung",
    notCfg: "Firebase belum dikonfigurasi: periksa js/firebase-config.js", loginT: "Selamat datang kembali", signupT: "Buat akun Anda", logout: "Keluar", myGroups: "Grup saya",
    lockT: "Grup khusus untuk anggota", lockP: "Masuk untuk membuat grup atau bergabung dengan grup teman Anda.", createT: "Buat grup", gname: "Nama grup", create: "Buat grup",
    or: "atau", joinT: "Gabung dengan kode", join: "Gabung", none: "Belum ada grup. Buat grup baru atau gabung dengan kode undangan.", wait: "Menunggu anggota lengkap", ready: "Grup sudah lengkap, khataman bisa dimulai",
    start: "Mulai khataman", members: "anggota", code: "Kode", copyInv: "Salin tautan undangan", done: "Selesai", hizb: "Hizb", prev: "Kembali", next: "Lanjut", you: "Anda", read: "Baca", readErr: "Halaman baca tidak dapat dibuka. Pencatatan khataman tetap berfungsi.",
    needName: "Tulis nama grup terlebih dahulu", creating: "Membuat…", del: "Hapus grup", delT: (n) => `Hapus “\u2068${n}\u2069”?`, cancel: "Batal", delNow: "Hapus permanen", deleting: "Menghapus…", deleted: "Grup dihapus ✓",
    delP: (m, d) => `Kemajuan khataman (${d} dari ${TOTAL}) akan dihapus permanen${m > 1 ? " bagi semua anggota" : ""}. Tindakan ini tidak dapat dibatalkan.`,
    plan: (n, k, p) => `Rencana: ${app.ppl(n)}, masing-masing ${hz(k)} ${app.per(p)}`,
    doneT: (d) => `${d} dari ${TOTAL} hizb selesai`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizb ${a} sampai ${b}`), period: (p) => (p === "day" ? "Hari" : "Minggu"), created: "Grup dibuat ✓", joined: "Berhasil bergabung ✓",
    errs: { "auth/email-already-in-use": "Email sudah digunakan", "auth/invalid-credential": "Email atau kata sandi salah", "auth/invalid-email": "Email tidak valid", "auth/weak-password": "Kata sandi terlalu lemah", "auth/operation-not-allowed": "Aktifkan Email/Password di Firebase", "permission-denied": "Aturan Firestore menolak tindakan ini: terbitkan aturan baru", "auth/network-request-failed": "Periksa koneksi internet Anda" },
    firstL: "Hizb pertama", splitL: "Pembagian hizb", splitAuto: "Otomatis", splitFree: "Bebas: setiap anggota memilih", pickT: "Pilih hizb Anda", pickP: "Ketuk angka untuk mengambil hizb itu atau membacanya.", free: "Tersedia", mineT: "Bagian Anda", take: "Ambil hizb ini", give: "Lepaskan hizb ini", tooLate: "Anggota lain baru saja mengambil hizb ini", colon: ":",
    by: (n) => `Diambil oleh \u2068${n}\u2069`, took: (c) => `Hizb diambil: ${c}`,
    splitOwner: "Oleh pembuat grup", shareT: "Pembagian hizb", shareP: "Pembuat grup membagi hizb. Ketuk angka untuk membaca hizb itu.", ownP: "Pilih anggota, lalu ketuk hizb bagiannya. Jangan lupa menyimpan.", save: "Simpan pembagian", rest: "Bagi sisanya secara merata", undoAll: "Batalkan perubahan", saved: "Pembagian disimpan ✓", unset: "Belum dibagikan", later: "Hizb dibagikan setelah khataman dimulai.",
    oldGroup: "Grup ini dibuat dengan versi lama SABILI dan tidak dapat dimulai lagi. Buat grup baru.",
    to: (n) => `Bagian \u2068${n}\u2069`, given: (c) => `Hizb: ${c}`, left: (c) => `Hizb belum dibagikan: ${c}`,
    nf: "Kode tidak ditemukan", st: "Khataman sudah dimulai, tidak bisa bergabung lagi", fu: "Grup sudah penuh"
  };

  // reader, "Read the Quran" section, Content Sources
  const reader = {
    hizb: (n) => `Hizb ${n}`, close: "Tutup halaman baca", settings: "Pengaturan baca", done: "Selesai",
    translation: "Terjemahan", choose: "Pilih terjemahan", back: "Kembali", loadingList: "Memuat daftar terjemahan…",
    pickNote: "Bahasa terjemahan terpisah dari bahasa antarmuka. Nama dan versi sesuai dengan yang diterbitkan QuranEnc.com.",
    someMissing: "Sebagian terjemahan tidak tampil karena datanya tidak diterima dari QuranEnc.com. Periksa koneksi Anda.",
    showArabic: "Tampilkan teks Arab", arabicSize: "Ukuran teks Arab", textSize: "Ukuran terjemahan", smaller: "Perkecil", larger: "Perbesar",
    loading: "Memuat hizb…", loadingPart: (a, b) => `Memuat: ${a} dari ${b}`, retry: "Coba lagi",
    footnotes: "Catatan kaki", resumed: (k) => `Dilanjutkan dari ayat ${k}`, fromStart: "Dari awal",
    verses: (a, b) => (a === b ? `Ayat ${a}` : `Ayat ${a} sampai ${b}`),
    hafs: "Penomoran ayat menurut Hafs", source: "Terjemahan Al-Qur’an disediakan oleh", version: "Versi", open: "Buka terjemahan ini di QuranEnc.com",
    about: "Sumber", structure: "Batas hizb dan nama surah: Tanzil.net (CC BY)",
    outdated: (v) => `Ini salinan yang tersimpan di perangkat Anda (versi ${v}). Versi yang lebih baru tidak dapat diunduh.`,
    mark: "Tandai sudah dibaca", markHint: "Membaca saja tidak menandai hizb ini. Ketuk tombol setelah Anda selesai membacanya.",
    marked: "✓ Hizb ini ditandai sudah dibaca", undoMark: "Urungkan", saving: "Menyimpan…",
    slowSave: "Belum terkonfirmasi. Periksa koneksi Anda dan biarkan SABILI tetap terbuka.",
    notShared: "Hizb ini belum dibagikan. Pembuat gruplah yang membagi hizb.",
    freeHizb: "Hizb ini belum diambil. Ambil di grup Anda agar dapat menandainya sudah dibaca.",
    notYours: (name) => `Hizb ini bagian \u2068${name}\u2069. Anda boleh membacanya, tetapi hanya dia yang dapat menandainya.`,
    suraFailed: "Surah ini tidak dapat dimuat.",
    errors: {
      offline: "Tidak dapat terhubung ke QuranEnc.com. Periksa koneksi Anda lalu coba lagi.",
      server: "QuranEnc.com sedang tidak merespons. Coba lagi sebentar lagi.",
      invalid: "Konten yang diterima tidak lengkap, sehingga tidak ditampilkan demi menjaga keutuhan teks.",
      "not-found": "Konten ini sedang tidak tersedia di QuranEnc.com.",
      "not-approved": "Terjemahan ini belum diaktifkan di SABILI."
    },
    unknown: "Terjadi kesalahan. Coba lagi.",
    hadith: {
      eyebrow: "Hadis hari ini", open: "Baca hadis dan penjelasannya", hide: "Sembunyikan", show: "Tampilkan hadis hari ini", arabic: "Teks Arab", source: "Sumber", grade: "Derajat hadis", explanation: "Penjelasan", hints: "Pelajaran", by: "Konten hadis disediakan oleh", link: "Lihat hadis ini di HadeethEnc.com", close: "Tutup"
    },
    section: {
      nav: "Al-Qur’an", eyebrow: "Bacaan", title: "Baca Al-Qur’an", all: "Tampilkan semua 60 hizb", less: "Tampilkan lebih sedikit",
      sub: "Seluruh 60 hizb dalam bahasa Arab beserta terjemahan maknanya, tanpa akun. Bacaan di sini tidak dicatat dalam khataman grup Anda.",
      failed: "Halaman baca tidak dapat dibuka. Periksa koneksi Anda lalu coba lagi."
    },
    panel: {
      title: "Sumber Konten", close: "Tutup", loading: "Memuat…", version: "Versi", open: "Buka terjemahan ini di QuranEnc.com",
      intro: "SABILI menampilkan terjemahan Al-Qur’an persis seperti yang diterbitkan, tanpa perubahan dan gratis untuk semua pengguna.",
      quranTitle: "Al-Qur’an dan terjemahannya", quranBy: "Terjemahan Al-Qur’an disediakan oleh",
      unavailable: "Nama dan versi sebagian terjemahan tidak dapat dimuat. Periksa koneksi Anda lalu buka kembali halaman ini.",
      meanings: "Terjemahan menyampaikan makna Al-Qur’an, bukan Al-Qur’an itu sendiri.",
      arabic: "Teks Arab juga berasal dari QuranEnc.com, menurut riwayat Hafs. Basmalah di awal surah adalah judul yang ditambahkan SABILI, seperti dalam mushaf.",
      errors: "Jika Anda menemukan kesalahan dalam terjemahan, sampaikan kepada QuranEnc.com melalui situsnya.",
      hadithTitle: "Hadis", hadithBy: "Konten hadis disediakan oleh", hadithNote: "SABILI hanya menampilkan hadis sahih atau hasan, beserta sumber dan derajatnya, persis seperti yang diterbitkan.",
      structureTitle: "Batas hizb dan nama surah", structure: "Dari metadata Al-Qur’an Tanzil, dengan lisensi Creative Commons Atribusi (CC BY).",
      fontTitle: "Fon", font: "Salinan Amiri Quran yang diubah dan diganti namanya, dengan SIL Open Font License. Noto Nastaliq Urdu dan Noto Sans Bengali digunakan tanpa perubahan, dengan lisensi yang sama, untuk bahasa Urdu dan Bengali.",
      licence: "Teks lisensi", independent: "SABILI adalah proyek independen. Penggunaan konten ini dengan izin tidak berarti penyedianya mendukung SABILI."
    }
  };

  (window.SABILI_I18N ||= {}).id = { name: "Bahasa Indonesia", short: "ID", dir: "ltr", locale: "id-ID", draft: true, app, groups, reader };
})();
