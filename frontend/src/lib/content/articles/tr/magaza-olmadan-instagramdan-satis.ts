import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "vender-por-instagram-sin-tienda",
  slug: "magaza-olmadan-instagramdan-satis",
  category: "casos-de-uso",
  title: "Online mağaza olmadan Instagram’dan satış: bio linkiyle adım adım",
  seoTitle: "Mağaza olmadan Instagram’dan satış yapma rehberi",
  description:
    "Web sitesi veya online mağaza kurmadan Instagram’dan satış: ürün kartları, ödeme linkleri, WhatsApp ve kampanyaları ölçme. Komisyonsuz.",
  published: "2026-12-15",
  keywords: ["instagramdan satış", "mağaza olmadan satış", "instagram satış yapma", "ödeme linki", "bio linki mağaza", "instagram online satış"],
  tldr:
    "Satış yapmak için bir online mağazaya ihtiyacın yok: **ürünlerini fotoğraf ve fiyatla bir bio linki sayfasında göster** ve her ürünü, ödeme sağlayıcının (iyzico, PayTR, Shopier vb.) ödeme linkine bağla. Sorular için WhatsApp ekle. Bitlink satıştan **%0** alır ve ödemeyi işlemez.",
  takeaways: [
    "Bio linki sayfası vitrin, ödeme linki kasa görevi görür.",
    "Sorular ve siparişler için WhatsApp butonu ekle.",
    "Her kampanya için ayrı kısa link kullan ve neyin sattığını ölç.",
    "Stok ve kargo için bir e-ticaret platformu gerekirse ona yönlendir.",
  ],
  cover: { src: "/landing/1490481651871-ab68de25d43d-360x440.webp", alt: "Askıda duran kıyafetler" },
  body: [
    { type: "h2", text: "Neye ihtiyacın var" },
    {
      type: "ul",
      items: [
        "Düzgün ürün fotoğrafları ve net fiyatlar.",
        "Bir ödeme yolu: ödeme sağlayıcının verdiği ödeme linki ya da havale/EFT bilgileri.",
        "Bir bio linki sayfası ve Instagram profili.",
        "Sorular için WhatsApp.",
      ],
    },
    { type: "h2", text: "Adım adım" },
    {
      type: "steps",
      name: "Mağaza olmadan Instagram’dan nasıl satış yapılır",
      items: [
        { title: "Sayfanı oluştur", text: "[Bitlink](/register)’e kaydol ve markanın adını al." },
        { title: "Ürünlerini ekle", text: "Her ürün için fotoğraf, ad, fiyat (₺) ve ödeme linkine bir buton ekle." },
        { title: "WhatsApp’ı bağla", text: "Beden, stok ve kargo soruları için bir [WhatsApp linki](/tr/blog/whatsapp-linki-olusturma) ekle." },
        { title: "Biyografine koy", text: "Profilindeki linki Bitlink adresiyle değiştir ve gönderilerde “link biyografide” de." },
        { title: "Ölç", text: "Her kampanya için ayrı bir kısa link paylaş ve istatistiklerde kıyasla." },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Ödeme Bitlink’ten geçmez",
      text: "Bitlink ürünü gösterir ve alıcıyı senin ödeme sayfana gönderir; ödemeyi işlemez ve komisyon almaz. Ödeme sağlayıcının kendi ücretleri geçerli olabilir.",
    },
    { type: "h2", text: "Satışı artıran küçük ayrıntılar" },
    {
      type: "ol",
      items: [
        "**Fiyatı göster**: insanlar sormak yerine bakıp karar versin.",
        "**Net bir başlık**: “Sipariş ver” gibi fiyla başlayan butonlar.",
        "**Güven**: kargo süresi, iade koşulları ve müşteri yorumları ekle.",
        "**Kampanyaları ölç**: UTM’li kısa linklerle hangi paylaşımın sattığını bil ([rehber](/tr/blog/utm-parametreleri-nedir)).",
      ],
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "Instagram’dan satış için web sitesi gerekir mi?", a: "Hayır. Ürünlerini bir bio linki sayfasında gösterip ödeme linkine yönlendirmek yeterli." },
    { q: "Bitlink satıştan komisyon alıyor mu?", a: "Hayır, %0. Ödeme sağlayıcın kendi ücretlerini uygulayabilir." },
    { q: "Stok ve kargoyu Bitlink yönetiyor mu?", a: "Hayır. Stok ve kargo için bir e-ticaret platformu kullan ve ona yönlendir." },
  ],
  related: ["bio-linki-nedir", "whatsapp-linki-olusturma", "utm-parametreleri-nedir"],
};

export default article;
