import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "link-en-bio-whatsapp-business",
  slug: "whatsapp-business-bio-linki",
  category: "guias",
  title: "WhatsApp Business için bio linki: profilde, gruplarda ve durumda nasıl kullanılır",
  seoTitle: "WhatsApp Business için bio linki rehberi",
  description:
    "WhatsApp Business profiline, gruplara ve sohbetlere tek bir Bitlink koy: kataloğunu, haritanı ve sosyal ağlarını toplayıp tıklamaları ölç.",
  published: "2026-12-15",
  keywords: ["whatsapp business link", "whatsapp business bio linki", "whatsapp profil linki", "whatsapp grup link", "whatsapp business web sitesi"],
  tldr:
    "WhatsApp Business profilinde bir web sitesi linki için yer vardır; oraya **tüm linklerini toplayan bir Bitlink** koyabilirsin. Aynı linki gruplarda ve sohbetlerde paylaşabilir, `?src=whatsapp` ile WhatsApp’tan gelen tıklamaları istatistiklerde ayrı görebilirsin.",
  takeaways: [
    "Bitlink’i işletme profilinde web sitesi olarak kullan.",
    "Linki bir sohbete veya gruba gönderip sabitleyebilirsin (WhatsApp’a göre).",
    "WhatsApp yönlendiren bilgisi göndermez: ?src=whatsapp ile etiketle.",
    "Bitlink’in WhatsApp veya Meta ile bağlantısı yoktur.",
  ],
  cover: { src: "/landing/1589900586776-53db57559c73-360x440.webp", alt: "Lokum ve tatlıların satıldığı bir tezgâh" },
  body: [
    { type: "h2", text: "Tek link neden işe yarar" },
    {
      type: "p",
      text: "Kataloğun, formun, haritan ve sosyal ağların ayrı ayrı gönderilirse kaybolur. Hepsini bir Bitlink sayfasında toplarsan müşterilerine tek bir adres verirsin ve ne zaman bir şey değişse sayfayı bir kez güncellersin.",
    },
    { type: "h2", text: "Nerede kullanılır" },
    {
      type: "ul",
      items: [
        "**İşletme profili:** web sitesi alanına Bitlink adresini yaz.",
        "**Gruplar ve sohbetler:** linki gönder; WhatsApp’a göre grup mesajı sabitleyebilirsin.",
        "**Durum:** metne linki yaz ve “link için bana yaz” demek yerine doğrudan paylaş.",
        "**Broşür ve vitrin:** aynı sayfanın [QR kodunu](/tr/qr-kod-olusturucu) bas.",
      ],
    },
    { type: "h2", text: "WhatsApp’tan gelen tıklamaları ölç" },
    {
      type: "p",
      text: "WhatsApp bir yönlendiren bilgisi göndermediği için ziyaretler “doğrudan” görünebilir. Linkin sonuna `?src=whatsapp` ekle; Bitlink bu ziyaretleri “whatsapp” olarak etiketler. Daha fazla kampanya takibi için [UTM parametreleri](/tr/blog/utm-parametreleri-nedir) rehberine bak.",
    },
    {
      type: "steps",
      name: "WhatsApp Business için bio linki nasıl kurulur",
      items: [
        { title: "Sayfanı oluştur", text: "[Bitlink](/register)’te katalog, harita, WhatsApp ve sosyal linklerini ekle." },
        { title: "Linki etiketle", text: "Adresin sonuna ?src=whatsapp ekle." },
        { title: "Profiline yapıştır", text: "WhatsApp Business → Ayarlar → profil bölümünde web sitesi alanına koy." },
        { title: "Paylaş ve izle", text: "Gruplarda ve sohbetlerde paylaş, tıklamaları istatistiklerde kontrol et." },
      ],
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "Bitlink WhatsApp’a bağlı mı?", a: "Hayır. Bitlink’in WhatsApp veya Meta ile bağlantısı yoktur; linki kopyalayıp WhatsApp’a yapıştırırsın." },
    { q: "Linki bir gruba sabitleyebilir miyim?", a: "WhatsApp yardım merkezine göre izinlerine bağlı olarak evet; grup yöneticileri üyelerin mesaj sabitlemesine izin verebilir." },
    { q: "Neden WhatsApp tıklamaları doğrudan görünüyor?", a: "WhatsApp yönlendiren bilgisi göndermez. Linki ?src=whatsapp ile etiketle." },
  ],
  related: ["whatsapp-linki-olusturma", "bio-linki-nedir", "utm-parametreleri-nedir"],
};

export default article;
