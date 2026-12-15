import type { Article } from "../../types";

const article: Article = {
  lang: "id",
  key: "link-whatsapp",
  slug: "cara-membuat-link-whatsapp",
  category: "guias",
  title: "Cara membuat link WhatsApp (wa.me) dengan pesan otomatis",
  seoTitle: "Cara membuat link WhatsApp wa.me dengan pesan",
  description:
    "Cara membuat link WhatsApp dengan nomor Indonesia (62) dan pesan otomatis, di mana memakainya, dan cara menghitung berapa orang yang mengetuknya.",
  published: "2026-12-15",
  keywords: ["cara membuat link whatsapp", "link wa", "wa.me", "link wa dengan pesan otomatis", "buat link whatsapp", "link wa 62"],
  tldr:
    "Link WhatsApp adalah `https://wa.me/` ditambah **nomor lengkap dalam format internasional**: untuk Indonesia, ganti angka 0 di depan dengan 62 (0812… jadi 62812…), tanpa spasi, tanda plus, atau tanda hubung. Tambahkan `?text=` dan pesan yang **dienkode** agar chat langsung terisi. Pakai [generator gratis kami](/id/buat-link-whatsapp) lalu pendekkan hasilnya dengan Bitlink untuk menghitung ketukan.",
  takeaways: [
    "Format: https://wa.me/ + kode negara + nomor (62812…).",
    "Pesan: tambahkan ?text= dan enkode spasi menjadi %20.",
    "Tanpa nomor (wa.me/?text=) orang memilih kontaknya sendiri.",
    "Pendekkan link untuk menghitung berapa orang yang mengetuk.",
  ],
  cover: { src: "/landing/1642473194881-c7425b3789f1-360x440.webp", alt: "Orang berbelanja di pasar tradisional" },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink tidak berafiliasi dengan WhatsApp maupun Meta. Informasi tentang WhatsApp diambil dari [Pusat Bantuan](https://faq.whatsapp.com/); menu bisa berubah seiring pembaruan aplikasi.",
    },
    { type: "h2", text: "Formatnya" },
    {
      type: "table",
      head: ["Tujuan", "Link"],
      rows: [
        ["Chat dengan nomor kamu", "https://wa.me/62812XXXXXXX"],
        ["Chat dengan pesan siap kirim", "https://wa.me/62812XXXXXXX?text=Halo%20kak"],
        ["Bagikan pesan (orang memilih kontak)", "https://wa.me/?text=Lihat%20ini"],
      ],
    },
    {
      type: "p",
      text: "Nomor ditulis dalam format internasional, tanpa angka 0 di depan, tanda plus, kurung, atau tanda hubung: `https://wa.me/62812XXXXXXX`, bukan `https://wa.me/+62-0812-XXXX-XXX`.",
    },
    { type: "h2", text: "Langkah demi langkah" },
    {
      type: "steps",
      name: "Cara membuat link WhatsApp",
      items: [
        { title: "Tulis nomornya", text: "Kode negara 62 lalu nomor tanpa angka 0 di depan, hanya angka." },
        { title: "Tulis pesannya", text: "Singkat dan jelas, misalnya produk yang ingin ditanyakan." },
        { title: "Enkode", text: "Spasi menjadi %20. [Generator link WhatsApp](/id/buat-link-whatsapp) melakukannya untukmu." },
        { title: "Uji coba", text: "Buka link-nya di ponsel dan di WhatsApp Web sebelum dibagikan." },
        { title: "Pendekkan dan ukur", text: "Tempel di [pemendek link Bitlink](/pemendek-link) untuk melihat berapa orang yang mengetuk." },
      ],
    },
    { type: "h2", text: "Di mana memakainya" },
    {
      type: "ul",
      items: [
        "Di bio Instagram, TikTok, atau YouTube, sebagai tombol di [halaman Bitlink](/id/link-di-bio) kamu.",
        "Di kode QR pada brosur, etalase, atau menu.",
        "Di tanda tangan email dan tombol di website.",
        "Di postingan atau brosur, dengan link berbeda untuk setiap kanal.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Buat satu link untuk setiap tempat (brosur, bio, iklan) dan pendekkan masing-masing. Statistik akan menunjukkan mana yang paling banyak mendatangkan chat.",
    },
    { type: "cta", title: "Buat link WhatsApp kamu", text: "Gratis, tanpa akun.", href: "/id/buat-link-whatsapp", label: "Buka generator" },
  ],
  faqs: [
    { q: "Apa itu link wa.me?", a: "Link klik-untuk-chat: saat diketuk, link ini membuka chat dengan nomor tersebut, walaupun orangnya belum menyimpan nomornya." },
    { q: "Apakah perlu WhatsApp Business?", a: "Tidak. Menurut pusat bantuan WhatsApp, klik untuk chat berfungsi dengan nomor apa pun." },
    { q: "Bagaimana cara menambahkan pesan?", a: "Tambahkan ?text= dan pesan yang sudah dienkode setelah nomor." },
    { q: "Nomor saya 0812…, bagaimana menulisnya?", a: "Buang angka 0 di depan dan tambahkan kode negara 62: 0812-3456-7890 menjadi wa.me/6281234567890." },
  ],
  related: ["jualan-di-instagram-tanpa-toko-online", "apa-itu-link-di-bio", "cara-menaruh-banyak-link-di-bio-instagram"],
};

export default article;
