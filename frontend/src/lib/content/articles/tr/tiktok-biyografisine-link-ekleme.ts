import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "como-poner-link-en-tiktok",
  slug: "tiktok-biyografisine-link-ekleme",
  category: "guias",
  title: "TikTok biyografisine link nasıl eklenir (ve çoğunu tek linkte toplarsın)",
  seoTitle: "TikTok biyografisine link ekleme: adım adım",
  description:
    "TikTok profiline link ekleme, link koymak için gerekenler ve birden fazla linki tek bio linki sayfasında toplama. Ücretsiz ve adım adım.",
  published: "2026-12-15",
  keywords: ["tiktok bio linki", "tiktok biyografisine link ekleme", "tiktok link ekleme", "tiktok profil linki", "tiktok bio link oluşturma"],
  tldr:
    "TikTok profilinde **tek bir web sitesi linki** için yer var; ona Profili düzenle bölümünden ulaşırsın. Linkin görünmüyorsa hesap türünü ve koşulları kontrol et; TikTok bunlar zamanla değişebilir. Birçok linki paylaşmak için o tek alana bir **bio linki sayfası** koy.",
  takeaways: [
    "Link, Profili düzenle → Web sitesi bölümünde eklenir (koşullar değişebilir).",
    "Videoların açıklamasındaki linkler tıklanmaz.",
    "Tek link için bir bio linki sayfası kullan.",
    "Her videoya ayrı bir kısa link ile hangisinin tıklama getirdiğini gör.",
  ],
  cover: { src: "/landing/1470225620780-dba8ba36b745-360x440.webp", alt: "Bir DJ’in ellerinin miksere dokunduğu an" },
  body: [
    { type: "h2", text: "TikTok’ta link nasıl eklenir" },
    {
      type: "steps",
      name: "TikTok profiline link nasıl eklenir",
      items: [
        { title: "Profilini aç", text: "Profil sekmesine git ve Profili düzenle’ye dokun." },
        { title: "Web sitesi alanını bul", text: "Link bölümünü ara (genellikle “Web sitesi”)." },
        { title: "Linkini yapıştır", text: "Bio linki sayfanın adresini yapıştır ve kaydet." },
        { title: "Kontrol et", text: "Başka bir hesaptan profilini açıp linkin göründüğünü ve çalıştığını dene." },
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "TikTok’un link koşulları (hesap türü, takipçi sayısı, bölge) değişebilir. Alanı göremiyorsan uygulamadaki güncel yardım sayfasına bak.",
    },
    { type: "h2", text: "Neden tek link yetmez" },
    {
      type: "p",
      text: "Genelde mağazanı, WhatsApp’ını, Instagram’ını ve son videonu paylaşmak istersin. Tek alana hepsini sığdırmak için bir **bio linki sayfası** kullan: ziyaretçiler tek adresi açar ve oradan istediklerine gider. Bunun ne olduğunu [bio linki nedir](/tr/blog/bio-linki-nedir) yazısında anlattık.",
    },
    { type: "h2", text: "TikTok’tan gelen tıklamaları ölç" },
    {
      type: "ul",
      items: [
        "Bitlink istatistiklerinde ziyaretlerin hangi kaynaktan geldiğini gör.",
        "Her kampanya için ayrı bir kısa link kullan: [UTM parametreleri](/tr/blog/utm-parametreleri-nedir) rehberine bak.",
        "Videonun içinde ve açıklamada “link biyografide” demeyi unutma; açıklamaya yazılan linkler tıklanmaz.",
      ],
    },
    { type: "cta" },
  ],
  faqs: [
    { q: "TikTok’ta herkes link ekleyebilir mi?", a: "TikTok’un koşulları hesap türüne ve bölgeye göre değişebilir. Alanı görmüyorsan uygulamadaki güncel yardım sayfasına bak." },
    { q: "Video açıklamasına link yazsam tıklanır mı?", a: "Hayır, açıklamadaki URL’ler tıklanmaz. İnsanları profil linkine yönlendir." },
    { q: "Birden fazla linki nasıl paylaşırım?", a: "Profildeki tek alana bir bio linki sayfası koy ve tüm linklerini oraya ekle." },
  ],
  related: ["bio-linki-nedir", "instagram-biyografisine-birden-fazla-link-ekleme", "utm-parametreleri-nedir"],
};

export default article;
