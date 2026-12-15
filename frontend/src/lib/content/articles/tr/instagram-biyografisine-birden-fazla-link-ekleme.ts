import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "como-poner-varios-links-en-instagram",
  slug: "instagram-biyografisine-birden-fazla-link-ekleme",
  category: "guias",
  title: "Instagram biyografisine birden fazla link nasıl eklenir (hikâyeler dahil) adım adım",
  seoTitle: "Instagram biyografisine birden fazla link ekleme rehberi",
  description:
    "Instagram biyografine birden fazla link ekleme: profilde 5 yerel link, hikâyelerde link çıkartması ve bio linki sayfası. Hangisi ne zaman işe yarar.",
  published: "2026-12-15",
  keywords: ["instagram biyografisine birden fazla link", "instagram bio link ekleme", "instagram kaç link", "instagram link çıkartması", "bio linki oluşturma"],
  tldr:
    "**Instagram biyografine en fazla 5 link ekleyebilirsin.** Profilde yalnızca ilki görünür, diğerleri bir menünün arkasında kalır. En etkili yol, tüm linklerini toplayan **tek bir bio linki sayfası** koymak; böylece sıra, başlıklar ve istatistikler senin elinde olur.",
  takeaways: [
    "Profil: Profili düzenle → Linkler → Harici link ekle.",
    "Hikâyeler: “Link” çıkartması tüm hesaplarda kullanılabilir.",
    "Reels ve gönderi açıklamalarında yazılan linkler tıklanmaz; “link biyografide” yaz.",
    "Bir bio linki sayfası her şeyi toplar ve istatistik verir.",
  ],
  cover: { src: "/landing/1589561454226-796a8aa89b05-360x440.webp", alt: "İstanbul’da Boğaz’da vapur ve şehir silueti" },
  body: [
    { type: "h2", text: "Instagram’da linki nereye koyabilirsin" },
    {
      type: "table",
      head: ["Yer", "Tıklanır mı?", "Notlar"],
      rows: [
        ["Profil biyografisi", "Evet", "En fazla 5 link; biyografide ilki ve “ve X diğer” görünür"],
        ["Hikâyeler", "Evet", "“Link” çıkartmasıyla; öne çıkanlara kaydetmezsen 24 saat kalır"],
        ["Gönderi ve Reels açıklamaları", "Hayır", "Metne yazılan URL’ler tıklanmaz"],
        ["Doğrudan mesajlar", "Evet", "Otomatik yanıtlar ve sorular için kullanışlı"],
        ["Eylem butonları (işletme hesabı)", "Evet", "Rezervasyon, sipariş vb., uyumlu iş ortaklarıyla"],
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Instagram özelliklerini sık değiştirir ve ülkeye veya hesap türüne göre farklılık gösterebilir. Farklı bir şey görüyorsan uygulamada kontrol et.",
    },
    { type: "h2", text: "Seçenek 1: profilin yerel linkleri" },
    {
      type: "p",
      text: "Uygulamada: **Profili düzenle → Linkler → Harici link ekle**. Birden fazla ekleyebilirsin ama biyografide yalnızca ilki görünür; diğerlerini görmek için ziyaretçinin dokunması gerekir. Az sayıda link için yeterli, ama sıra, tasarım ve ayrıntılı istatistik konusunda sınırlıdır.",
    },
    { type: "h2", text: "Seçenek 2: bir bio linki sayfası (en etkilisi)" },
    {
      type: "p",
      text: "Biyografine **tek bir link** koyarsın ve o link, istediğin sırayla tüm butonlarını içeren bir sayfa açar. Çoğu içerik üreticisi ve marka bunu yapar. Konuya yeniysen önce [bio linki nedir](/tr/blog/bio-linki-nedir) yazısına bak.",
    },
    {
      type: "steps",
      name: "Bio linkiyle Instagram’da birden fazla link nasıl eklenir",
      items: [
        { title: "Sayfanı oluştur", text: "[Bitlink](/register)’e ücretsiz kaydol ve Instagram’daki adınla aynı kullanıcı adını al." },
        { title: "Linklerini ekle", text: "Mağazan, WhatsApp’ın, son videon, rezervasyon… En önemlisini en üste koy." },
        { title: "Kişiselleştir", text: "Fotoğraf, renkler ve kısa bir biyografi ekle." },
        { title: "Biyografine yapıştır", text: "Profili düzenle → Linkler → Harici link ekle ve Bitlink adresini yapıştır." },
        { title: "Hikâyelerde kullan", text: "Link çıkartmasına aynı adresi koy ve hikâye başına ayrı bir kısa link kullan." },
      ],
    },
    { type: "h2", text: "Hikâyelerde ve gönderilerde linki öne çıkarma" },
    {
      type: "ul",
      items: [
        "**Hikâye:** “Link” çıkartmasını kullan ve üzerine “buradan bak” gibi bir çağrı yaz.",
        "**Reels ve gönderi:** metne link yazma; “link biyografide” de ve videoda göster.",
        "**Ölçüm:** her hikâye veya kampanya için ayrı bir [UTM’li kısa link](/tr/blog/utm-parametreleri-nedir) kullan, hangisinin işe yaradığını gör.",
      ],
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "Instagram biyografisine kaç link ekleyebilirim?", a: "Profilde en fazla 5 link, ancak biyografide yalnızca ilki görünür. Bu sınır Instagram tarafından değiştirilebilir." },
    { q: "Hikâyelerde link çıkartması herkese açık mı?", a: "Evet, Instagram’a göre link çıkartması tüm hesaplarda kullanılabilir." },
    { q: "Gönderi açıklamasına yazdığım link tıklanır mı?", a: "Hayır. Açıklamalardaki URL’ler tıklanmaz; insanları biyografindeki linke yönlendir." },
    { q: "Bio linki sayfası ücretsiz olabilir mi?", a: "Evet. Bitlink’te sınırsız link, istatistik ve QR kodu ücretsizdir; ücretli plan yoktur." },
  ],
  related: ["bio-linki-nedir", "tiktok-biyografisine-link-ekleme", "utm-parametreleri-nedir"],
};

export default article;
