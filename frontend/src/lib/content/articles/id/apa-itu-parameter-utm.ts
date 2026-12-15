import type { Article } from "../../types";

const article: Article = {
  lang: "id",
  key: "que-son-los-parametros-utm",
  slug: "apa-itu-parameter-utm",
  category: "guias",
  title: "Apa itu parameter UTM dan cara memakainya di link kamu (dengan contoh)",
  seoTitle: "Apa itu parameter UTM dan cara memakainya",
  description:
    "Penjelasan parameter UTM (source, medium, campaign, term, content), contoh nyata, cara menambahkannya tanpa mengetik manual, dan kesalahan yang sering terjadi.",
  published: "2026-12-15",
  keywords: ["apa itu utm", "parameter utm", "utm source", "utm campaign", "link utm", "cara membuat link utm"],
  tldr:
    "**Parameter UTM** adalah penanda yang ditambahkan di akhir URL (`?utm_source=instagram&utm_medium=social&utm_campaign=promo`) agar Google Analytics dan alat lain tahu dari mana kunjungan berasal. Pakai minimal **source, medium, dan campaign**, selalu huruf kecil, dan gabungkan dengan link pendek agar link yang dibagikan tetap rapi.",
  takeaways: [
    "Lima parameter: source, medium, campaign, term, dan content.",
    "UTM tidak mengubah tujuan link; hanya menambah informasi untuk pengukuran.",
    "Satu link per kanal untuk membandingkan hasil.",
    "Link pendek menyembunyikan URL panjang dan UTM-nya bisa diubah nanti.",
  ],
  cover: { src: "/landing/1517836357463-d25dfeac3438-400x225.webp", alt: "Orang mengangkat barbel di pusat kebugaran" },
  body: [
    { type: "h2", text: "Apa itu UTM" },
    {
      type: "p",
      text: "UTM berasal dari *Urchin Tracking Module*, alat yang dibeli Google dan menjadi Google Analytics. Sekarang UTM adalah standar: hampir semua platform analitik membacanya. UTM tidak mengubah tujuan link; hanya menambahkan informasi untuk pengukuran.",
    },
    { type: "h2", text: "Lima parameter UTM" },
    {
      type: "table",
      head: ["Parameter", "Menunjukkan", "Contoh"],
      rows: [
        ["`utm_source`", "Sumber trafik yang spesifik", "instagram, tiktok, newsletter, google"],
        ["`utm_medium`", "Jenis kanal", "social, email, qr, cpc, referral"],
        ["`utm_campaign`", "Kampanye atau aksi", "promo-gajian, harbolnas-1212"],
        ["`utm_term`", "Kata kunci (terutama iklan pencarian)", "sepatu-lari"],
        ["`utm_content`", "Variasi konten atau materi iklan", "story-1, tombol-biru, video-a"],
      ],
    },
    { type: "h2", text: "Contoh nyata" },
    {
      type: "p",
      text: "Seorang pelatih kebugaran meluncurkan program 12 minggu dan mempromosikannya di Instagram, newsletter, dan lewat kode QR di gym. Untuk tahu kanal mana yang paling banyak menjual, ia membuat tiga link:",
    },
    {
      type: "ul",
      items: [
        "Instagram: `...?utm_source=instagram&utm_medium=social&utm_campaign=program-12-minggu`",
        "Newsletter: `...?utm_source=newsletter&utm_medium=email&utm_campaign=program-12-minggu`",
        "Kode QR di gym: `...?utm_source=gym&utm_medium=qr&utm_campaign=program-12-minggu`",
      ],
    },
    {
      type: "p",
      text: "Di Google Analytics, dengan memfilter kampanye `program-12-minggu`, ia bisa melihat berapa kunjungan dan pembelian yang datang dari setiap sumber.",
    },
    { type: "h2", text: "Cara menambahkan UTM tanpa mengetik URL manual" },
    {
      type: "p",
      text: "URL dengan UTM panjang dan kurang enak dibagikan. Solusinya adalah menggabungkannya dengan **link pendek**: link yang terlihat adalah `bitlink.click/program`, dan di belakangnya diarahkan ke URL lengkap dengan semua parameternya. Kalau hanya butuh URL-nya, pakai [generator UTM gratis](/id/generator-utm).",
    },
    {
      type: "steps",
      name: "Cara membuat link pendek dengan UTM di Bitlink",
      items: [
        { title: "Link pendek baru", text: "Di dasbor, buka Short links → New." },
        { title: "Tujuan", text: "Tempel URL halaman penjualanmu, tanpa UTM." },
        { title: "Isi UTM", text: "Source, medium, dan campaign (plus term atau content jika perlu). Bitlink menambahkannya otomatis." },
        { title: "Satu link per kanal", text: "Ulangi dengan akhiran berbeda untuk setiap kanal: `/program-ig`, `/program-email`, `/program-qr`." },
        { title: "Bandingkan", text: "Lihat klik di Bitlink dan konversi di alat analitikmu." },
      ],
    },
    { type: "h2", text: "Kesalahan umum saat memakai UTM" },
    {
      type: "ol",
      items: [
        "**Mencampur huruf besar dan kecil**: `Instagram` dan `instagram` dihitung sebagai sumber berbeda. Pakai huruf kecil semua.",
        "**Memakai UTM di link internal** situsmu sendiri: atribusi kunjungan awal jadi rusak.",
        "**Tidak punya aturan penamaan**: catat di spreadsheet nilai apa saja yang dipakai timmu.",
        "**Spasi dan simbol**: ganti dengan tanda hubung (`promo-gajian`, bukan `promo gajian`).",
        "**Lupa medium**: tanpa `utm_medium`, banyak alat mengelompokkan trafik dengan salah.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Bagaimana dengan link di bio?",
      text: "Halaman Bitlink kamu sudah mencatat dari media sosial mana setiap kunjungan berasal. UTM lebih berguna di link yang keluar dari halamanmu menuju toko atau website kamu.",
    },
    { type: "cta", title: "Link pendek dengan UTM sekaligus", text: "Isi kolomnya dan Bitlink menyusun URL-nya untukmu." },
  ],
  faqs: [
    { q: "Apakah UTM berpengaruh pada SEO?", a: "UTM tidak menaikkan atau menurunkan peringkat. Cukup hindari memakainya di link internal situsmu dan pastikan halamanmu punya URL kanonis." },
    { q: "UTM mana yang wajib?", a: "Secara teknis tidak ada, tapi dalam praktik selalu pakai utm_source, utm_medium, dan utm_campaign." },
    { q: "Di mana saya melihat hasil UTM?", a: "Di alat analitikmu, misalnya Google Analytics 4, pada laporan akuisisi trafik." },
    { q: "Bisakah UTM diubah setelah link dibagikan?", a: "Kalau kamu memakai link pendek Bitlink, bisa: kamu mengedit UTM-nya dan link yang sudah dibagikan tetap sama." },
  ],
  related: ["cara-menaruh-banyak-link-di-bio-instagram", "jualan-di-instagram-tanpa-toko-online", "cara-memasang-link-di-bio-tiktok"],
};

export default article;
