import type { Article } from "../../types";

const article: Article = {
  lang: "id",
  key: "como-poner-link-en-tiktok",
  slug: "cara-memasang-link-di-bio-tiktok",
  category: "guias",
  title: "Cara memasang link di bio TikTok (dan kenapa opsinya belum muncul)",
  seoTitle: "Cara memasang link di bio TikTok",
  description:
    "Cara menambahkan link di bio TikTok, kenapa kolom Situs web belum muncul, dan apa yang bisa dilakukan sambil menunggu. Plus cara mengukur klik dari TikTok.",
  published: "2026-12-15",
  keywords: ["cara memasang link di bio tiktok", "link di bio tiktok", "cara menambahkan link di tiktok", "situs web tiktok", "link tiktok tidak muncul"],
  tldr:
    "Untuk memasang link di TikTok, buka **Profil → Edit profil → Situs web**, tempel URL, lalu simpan. Kalau opsinya tidak muncul, biasanya akunmu belum memenuhi syarat (untuk akun pribadi TikTok biasanya meminta jumlah pengikut minimum; akun bisnis biasanya sudah punya opsinya). Begitu bisa, pasang **satu link di bio** yang berisi semua tujuanmu.",
  takeaways: [
    "Jalurnya: Profil → Edit profil → Situs web.",
    "Kalau tidak muncul: cek jumlah pengikut, umur akun, dan jenis akun.",
    "Alternatif: link di Instagram/YouTube, DM, dan kode QR.",
    "Pakai link pendek dengan UTM untuk mengukur trafik dari TikTok.",
  ],
  cover: { src: "/landing/1470225620780-dba8ba36b745-360x440.webp", alt: "Tangan DJ di atas controller dengan lampu ungu" },
  body: [
    { type: "h2", text: "Cara menambahkan link di TikTok" },
    {
      type: "steps",
      name: "Cara menambahkan link di bio TikTok",
      items: [
        { title: "Buka profilmu", text: "Ketuk ikon profil di kanan bawah." },
        { title: "Edit profil", text: "Ketuk “Edit profil”." },
        { title: "Situs web", text: "Cari kolom “Situs web” dan tempel URL kamu, misalnya `bitlink.click/namakamu`." },
        { title: "Simpan", text: "Link-nya muncul dan bisa diklik di bawah deskripsimu." },
      ],
    },
    { type: "h2", text: "Kenapa opsi “Situs web” tidak muncul" },
    {
      type: "p",
      text: "TikTok tidak membuka link di bio untuk semua akun. Syaratnya berubah dari waktu ke waktu dan per negara, tapi alasan yang paling umum adalah:",
    },
    {
      type: "ul",
      items: [
        "**Pengikut masih sedikit**: untuk akun pribadi, TikTok sejak dulu meminta sekitar 1.000 pengikut.",
        "**Jenis akun**: akun bisnis biasanya mendapat kolom ini lebih dulu.",
        "**Batas usia**: akun harus milik orang dewasa.",
        "**Versi aplikasi**: perbarui TikTok; terkadang kolomnya hanya muncul di versi terbaru.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Cek syarat terbaru di pusat bantuan TikTok: platform ini menyesuaikannya secara berkala.",
    },
    { type: "h2", text: "Yang bisa dilakukan sambil menunggu" },
    {
      type: "ol",
      items: [
        "**Arahkan ke media sosial lain**: TikTok menampilkan ikon Instagram dan YouTube di profilmu. Kalau Instagram kamu punya link di bio, orang tetap bisa sampai, hanya dua langkah.",
        "**DM**: balas dengan link kamu ke orang yang berkomentar “belinya di mana?”.",
        "**Link yang mudah diingat**: sebutkan di video. `bitlink.click/namakamu` mudah diingat dan diketik.",
        "**Kode QR di layar**: tampilkan kode QR di akhir video untuk yang menonton dari perangkat lain.",
      ],
    },
    { type: "h2", text: "Apa yang dipasang di link TikTok kamu" },
    {
      type: "p",
      text: "Penonton TikTok datang dari ponsel, dengan waktu sedikit dan rasa penasaran besar. Halamanmu harus cepat dibuka dan menampilkan lebih dulu **apa yang kamu janjikan di video**. Kalau di video kamu membahas produk, produk itu harus jadi tombol pertama.",
    },
    {
      type: "table",
      head: ["Kalau TikTok kamu tentang…", "Link pertama yang disarankan"],
      rows: [
        ["Musik", "Pemutar Spotify dengan lagu terbaru"],
        ["Produk", "Kartu produk dari video, dengan harga dan tombol beli (misalnya ke Shopee atau TikTok Shop)"],
        ["Resep atau tutorial", "Resep lengkap atau tutorial panjang di YouTube"],
        ["Jasa", "Jadwal konsultasi atau WhatsApp"],
      ],
    },
    { type: "h2", text: "Cara mengukur berapa trafik yang datang dari TikTok" },
    {
      type: "p",
      text: "Di statistik Bitlink kamu bisa melihat dari media sosial mana setiap kunjungan berasal. Untuk detail per kampanye, pakai [link pendek](/pemendek-link) dengan `utm_source=tiktok` dan satu `utm_campaign` per video atau seri. Kamu bisa menyusunnya dengan [generator UTM](/id/generator-utm).",
    },
    { type: "cta", title: "Link di bio untuk TikTok kamu", text: "Cepat di ponsel, dengan embed dan statistik. Gratis." },
  ],
  faqs: [
    { q: "Berapa pengikut yang dibutuhkan untuk memasang link di TikTok?", a: "Untuk akun pribadi, TikTok sejak dulu meminta sekitar 1.000 pengikut, meski syaratnya bisa berubah. Akun bisnis biasanya mendapat opsinya lebih dulu." },
    { q: "Bisakah saya memasang link di video TikTok?", a: "Umumnya link di deskripsi video tidak bisa diklik. Pakai link di profil atau DM." },
    { q: "Apakah sebaiknya pindah ke akun bisnis untuk mendapat link?", a: "Bisa membantu, tapi akun bisnis punya batasan musik yang bisa dipakai. Pertimbangkan sesuai jenis kontenmu." },
  ],
  related: ["cara-menaruh-banyak-link-di-bio-instagram", "apa-itu-link-di-bio", "apa-itu-parameter-utm"],
};

export default article;
