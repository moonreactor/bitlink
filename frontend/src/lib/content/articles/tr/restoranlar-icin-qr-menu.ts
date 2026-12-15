import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "menu-qr-para-restaurantes",
  slug: "restoranlar-icin-qr-menu",
  category: "casos-de-uso",
  title: "Restoranlar için QR menü: ücretsiz ve değiştirilebilir nasıl yapılır",
  seoTitle: "Restoranlar için QR menü: ücretsiz ve değiştirilebilir",
  description:
    "Restoranın veya kafen için QR menü: menüyü ve linkleri tek sayfada topla, yeniden basmadan değiştirebileceğin bir QR kodu oluştur ve taramaları ölç.",
  published: "2026-12-15",
  keywords: ["qr menü", "restoran qr menü", "ücretsiz qr menü", "qr kod menü oluşturma", "kafe qr menü"],
  tldr:
    "**Doğru QR menü, bir kısa linke işaret eden QR koddur**: menüyü, fiyatları veya kampanyayı değiştirdiğinde QR’ı yeniden basmazsın. Menünü (PDF veya web linki), rezervasyonunu, paket servis uygulamalarını ve WhatsApp’ını Bitlink sayfasına koy; masalara tek bir QR bas.",
  takeaways: [
    "Statik QR adresi içinde taşır; değiştirilebilir QR bir kısa linke işaret eder.",
    "Baskı için SVG indir ve basmadan önce iki telefonla test et.",
    "Menü, rezervasyon ve paket servisi tek sayfada topla.",
    "Taramaları ve tıklamaları görerek neyin açıldığını öğren.",
  ],
  cover: { src: "/landing/1580069491658-8220b0e8722d-360x440.webp", alt: "Türk kahvaltısı: yumurta, peynir, zeytin ve çay" },
  body: [
    { type: "h2", text: "Neden değiştirilebilir bir QR" },
    {
      type: "p",
      text: "Statik bir QR kod, adresin kendisini taşır: menü linkini değiştirirsen yeni kod basman gerekir. Bir kısa linke işaret eden QR ise hedefi sonradan değiştirmene izin verir. Farkı [QR kod oluşturucu](/tr/qr-kod-olusturucu) sayfasında deneyebilirsin.",
    },
    { type: "h2", text: "Adım adım" },
    {
      type: "steps",
      name: "Restoran için QR menü nasıl yapılır",
      items: [
        { title: "Menünü hazırla", text: "Bir PDF veya web sayfası olarak bir yerde barındır (Drive, siten vb.). Bitlink PDF barındırmaz." },
        { title: "Sayfanı oluştur", text: "[Bitlink](/register)’te bir sayfa aç; menü, rezervasyon, paket servis ve WhatsApp linklerini ekle." },
        { title: "QR’ı oluştur", text: "Panelde bir kısa link ve QR kodu oluştur; renkleri seç ve SVG indir." },
        { title: "Test et ve bas", text: "İki farklı telefonla dene, sonra masalara ve vitrine bas." },
        { title: "Güncelle", text: "Menü değiştiğinde kısa linkin hedefini düzenle; basılı kod çalışmaya devam eder." },
      ],
    },
    { type: "h2", text: "İyi bir QR menü için ipuçları" },
    {
      type: "ul",
      items: [
        "QR’ın yanına “Menü için tara” gibi kısa bir yazı koy.",
        "Yüksek kontrast kullan ve yeterli boş alan bırak.",
        "Öğle, akşam ve bayram menüleri için linkleri zamanla.",
        "Paket servis için Yemeksepeti, Getir veya kendi sipariş linkini ekle.",
      ],
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "QR menü ücretsiz mi?", a: "Evet. Sayfa, QR kodu, kısa linkler ve istatistikler Bitlink’te ücretsizdir." },
    { q: "QR’ı yeniden basmadan menüyü değiştirebilir miyim?", a: "Evet, QR bir kısa linke işaret ettiği sürece hedefi düzenlersin." },
    { q: "Taramaları görebilir miyim?", a: "Evet, kısa linkin tıklamaları gün, ülke ve cihaza göre görünür." },
  ],
  related: ["bio-linki-nedir", "whatsapp-linki-olusturma", "utm-parametreleri-nedir"],
};

export default article;
