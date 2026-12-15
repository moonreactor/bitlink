import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "link-whatsapp",
  slug: "whatsapp-linki-olusturma",
  category: "guias",
  title: "WhatsApp linki nasıl oluşturulur (wa.me): mesajlı ve QR kodlu",
  seoTitle: "WhatsApp linki oluşturma: wa.me, mesaj ve QR kodu",
  description:
    "wa.me formatıyla WhatsApp linki oluşturma, hazır mesaj ekleme, Türkiye numarası için doğru yazım ve QR koda çevirme. Ücretsiz araçla.",
  published: "2026-12-15",
  keywords: ["whatsapp linki oluşturma", "wa.me linki", "whatsapp link oluşturucu", "whatsapp sohbet linki", "whatsapp qr kod"],
  tldr:
    "WhatsApp linki şu biçimdedir: **`https://wa.me/<numara>`**; numara ülke koduyla, sıfır, boşluk ve işaret olmadan yazılır. Türkiye’de 0532 123 45 67 için link `https://wa.me/905321234567` olur. Hazır mesaj için sonuna `?text=` ve URL’ye uygun kodlanmış metin eklenir.",
  takeaways: [
    "Numara: ülke kodu (90) + numara, baştaki 0 olmadan.",
    "Mesaj: `?text=` ile eklenir ve kodlanmalıdır (boşluk → %20).",
    "Bir QR koduyla vitrine, menüye veya broşüre koyabilirsin.",
    "WhatsApp Business hesabı gerekmez.",
  ],
  cover: { src: "/landing/1554486855-60050042cd53-360x440.webp", alt: "Meyve tezgâhlarının olduğu açık hava pazarı" },
  body: [
    { type: "h2", text: "wa.me linki nasıl çalışır" },
    {
      type: "p",
      text: "Biri linke dokunduğunda WhatsApp seninle bir sohbet açar; numaranı rehberine eklemesi gerekmez. Bu “sohbet için tıkla” linkidir ve herhangi bir WhatsApp numarasıyla çalışır.",
    },
    { type: "h2", text: "Adım adım" },
    {
      type: "steps",
      name: "WhatsApp linki nasıl oluşturulur",
      items: [
        { title: "Numarayı hazırla", text: "0 532 123 45 67 → 905321234567. Ülke kodu 90, baştaki 0, boşluk ve + işareti yok." },
        { title: "Linki kur", text: "`https://wa.me/905321234567`" },
        { title: "İstersen mesaj ekle", text: "`?text=Merhaba,%20fiyat%20almak%20istiyorum`. Boşluklar %20 olarak yazılır." },
        { title: "Test et", text: "Linki kendi telefonundan aç ve mesajın göründüğünü doğrula." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Elle uğraşma",
      text: "[Ücretsiz WhatsApp link oluşturucu](/tr/whatsapp-link-olusturucu) numarayı ve mesajı senin için biçimlendirir ve QR kodu verir.",
    },
    { type: "h2", text: "Nerede kullanılır" },
    {
      type: "ul",
      items: [
        "Instagram ve TikTok biyografisindeki bio linki sayfasında bir buton olarak.",
        "Dükkân vitrininde veya menüde QR kod olarak.",
        "Reklamlarda ve web sitende “WhatsApp’tan yaz” butonu olarak.",
      ],
    },
    {
      type: "p",
      text: "Kaç kişinin dokunduğunu görmek istersen linki Bitlink ile kısalt ve istatistikleri izle. Daha fazlası için [WhatsApp Business ve bio linki](/tr/blog/bio-linki-nedir) yazısına da bak.",
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "WhatsApp linkinde sıfır yazılır mı?", a: "Hayır. Numara ülke koduyla başlar ve baştaki 0, boşluk ve + olmadan yazılır: Türkiye için 90 ile başlar." },
    { q: "Hazır mesajı nasıl eklerim?", a: "Linkin sonuna ?text= ve URL’ye uygun kodlanmış mesajı ekle; boşluklar %20 olur." },
    { q: "WhatsApp Business gerekli mi?", a: "Hayır. wa.me linki herhangi bir WhatsApp numarasıyla çalışır." },
    { q: "Linki QR koda çevirebilir miyim?", a: "Evet, oluşturucudan PNG veya SVG olarak indirebilirsin." },
  ],
  related: ["bio-linki-nedir", "utm-parametreleri-nedir", "instagram-biyografisine-birden-fazla-link-ekleme"],
};

export default article;
