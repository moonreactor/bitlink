import type { Article } from "../../types";

const article: Article = {
  lang: "id",
  key: "menu-qr-para-restaurantes",
  slug: "menu-qr-untuk-restoran-dan-kafe",
  category: "casos-de-uso",
  title: "Menu QR untuk restoran, warung, dan kafe: cara membuat gratis dan memperbaruinya tanpa cetak ulang",
  seoTitle: "Menu QR untuk restoran dan kafe: cara buat gratis",
  description:
    "Cara membuat menu QR untuk restoran, warung, atau kafe: menu, reservasi, pesan antar, dan WhatsApp dalam satu halaman, dengan kode QR yang bisa kamu ubah.",
  published: "2026-12-15",
  keywords: ["menu qr", "menu digital", "qr code menu gratis", "menu qr restoran", "qr code menu kafe", "kode qr yang bisa diubah"],
  tldr:
    "Untuk **menu QR** yang tidak perlu dicetak ulang: buat satu halaman berisi **menu**, **reservasi**, **pesan antar**, dan **WhatsApp**, lalu buat **kode QR dinamis** yang mengarah ke halaman itu atau ke link pendek. Saat harga atau menu hari ini berubah, kamu cukup mengganti tujuannya dan kode QR di meja tetap berfungsi.",
  takeaways: [
    "Menu dalam satu halaman yang ringan, bukan PDF yang berat.",
    "Satu kode QR per lokasi (meja, kasir, etalase) supaya bisa diukur.",
    "Tambahkan reservasi, pesan antar, ulasan, dan Wi-Fi.",
    "Kode QR dengan kontras tinggi dan tulisan yang menjelaskan fungsinya.",
  ],
  cover: { src: "/landing/1680674774705-90b4904b3a7f-900x1100.webp", alt: "Sepiring nasi goreng dengan udang dan sayuran di atas meja" },
  body: [
    { type: "h2", text: "Apa saja yang ada di halaman menumu" },
    {
      type: "ul",
      items: [
        "**Menu** dengan foto dan harga: sebagai koleksi grid atau link ke menumu.",
        "**Menu atau promo hari ini** di bagian paling atas.",
        "**Reservasi**: link ke sistem reservasimu atau ke WhatsApp dengan pesan yang sudah terisi.",
        "**Pesan antar dan ambil sendiri**: link ke GoFood, GrabFood, ShopeeFood, atau sistem pesananmu sendiri.",
        "**Lokasi dan jam buka**: link ke Google Maps.",
        "**Ulasan**: link untuk memberi ulasan di Google.",
        "**Wi-Fi dan media sosial**: Instagram dan, kalau mau, kata sandi Wi-Fi di bio.",
      ],
    },
    { type: "h2", text: "Langkah demi langkah" },
    {
      type: "steps",
      name: "Cara membuat menu QR untuk restoran",
      items: [
        { title: "Buat halamannya", text: "Daftar di [Bitlink](/register) dengan nama tempatmu, misalnya `bitlink.click/kafesenja`." },
        { title: "Isi menunya", text: "Pakai koleksi grid dengan foto dan nama tiap bagian (makanan pembuka, hidangan utama, dessert, minuman), atau arahkan ke menumu." },
        { title: "Tambahkan reservasi dan pesan antar", text: "WhatsApp, sistem reservasi, dan aplikasi pesan antar sebagai tombol." },
        { title: "Buat link pendek per lokasi", text: "`/kafesenja-meja`, `/kafesenja-kasir`, `/kafesenja-etalase`, semuanya mengarah ke halamanmu." },
        { title: "Unduh kode QR dalam SVG", text: "SVG untuk percetakan: kualitasnya tidak turun di stiker, akrilik, atau vinil." },
        { title: "Cetak dengan tulisan yang jelas", text: "“Pindai untuk lihat menu” di samping kodenya." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Menu makan siang dan makan malam",
      text: "Dengan link pendek yang bisa diubah, kamu bisa memakai kode QR yang sama untuk menu makan siang atau makan malam dengan mengganti tujuannya, atau menjadwalkan link yang hanya muncul pada jam tertentu.",
    },
    { type: "h2", text: "Desain kode QR untuk meja" },
    {
      type: "table",
      head: ["Media", "Rekomendasi"],
      rows: [
        ["Stiker di meja", "Minimal 3 × 3 cm, dilaminasi agar tahan dilap"],
        ["Akrilik atau standing menu", "Kode QR besar, logo kecil, tulisan yang menjelaskan fungsinya"],
        ["Etalase", "Kode QR besar setinggi mata agar menu bisa dilihat saat tempat sedang tutup"],
        ["Struk atau kemasan", "Kode QR untuk ulasan atau Instagram-mu, untuk membangun pelanggan setia"],
      ],
    },
    { type: "h2", text: "Apa yang diukur" },
    {
      type: "p",
      text: "Setiap pemindaian dihitung sebagai satu klik di link pendek: kamu bisa melihat berapa pemindaian per hari, dari lokasi mana, dan dari jenis perangkat apa. Kalau etalase banyak dipindai di luar jam buka, taruh tombol pesan online di paling atas. Selengkapnya di [kode QR yang bisa diubah](/id/generator-kode-qr).",
    },
    { type: "cta", title: "Menu QR kamu, gratis", text: "Menu, reservasi, dan pesan antar dalam satu halaman, dengan kode QR yang bisa diubah.", href: "/id/solusi/restoran", label: "Bitlink untuk restoran" },
  ],
  faqs: [
    { q: "Lebih baik PDF atau halaman untuk menu QR?", a: "Halaman: dibuka lebih cepat di ponsel, lebih mudah dibaca, dan bisa diperbarui tanpa membuat file baru." },
    { q: "Apakah harus cetak ulang kode QR kalau harga berubah?", a: "Tidak, kalau kode QR mengarah ke link pendek atau halaman Bitlink-mu. Kamu memperbarui isinya dan kode QR-nya tetap sama." },
    { q: "Bisakah saya tahu berapa orang yang memindai kode QR?", a: "Bisa. Setiap pemindaian dihitung sebagai klik di link pendek, lengkap dengan tanggal, negara, dan perangkat." },
    { q: "Apakah ada biayanya?", a: "Tidak. Halaman, link pendek, dan kode QR gratis di Bitlink." },
  ],
  related: ["apa-itu-link-di-bio", "cara-membuat-link-whatsapp", "apa-itu-parameter-utm"],
};

export default article;
