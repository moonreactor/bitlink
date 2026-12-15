import type { Article } from "../../types";

const article: Article = {
  lang: "tr",
  key: "que-son-los-parametros-utm",
  slug: "utm-parametreleri-nedir",
  category: "guias",
  title: "UTM parametreleri nedir ve linklerinde nasıl kullanılır (örneklerle)",
  seoTitle: "UTM parametreleri: tanım, örnekler ve en iyi uygulamalar",
  description:
    "UTM parametreleri (source, medium, campaign, term, content) somut örneklerle, elle yazmadan nasıl eklenir ve sık yapılan hatalar.",
  published: "2026-12-15",
  keywords: ["utm parametreleri", "utm source", "utm campaign", "utm linki", "utm linki oluşturma", "utm google analytics"],
  tldr:
    "**UTM parametreleri**, bir URL’nin sonuna eklenen (`?utm_source=instagram&utm_medium=social&utm_campaign=indirim`) ve Google Analytics ile diğer araçlara bir ziyaretin nereden geldiğini söyleyen etiketlerdir. En az **source, medium ve campaign** kullan, her zaman küçük harfle, ve paylaşılan link temiz kalsın diye kısa linkle birleştir.",
  takeaways: [
    "Beş parametre: source, medium, campaign, term ve content.",
    "UTM’ler linkin hedefini değiştirmez; yalnızca ölçüm bilgisi ekler.",
    "Sonuçları karşılaştırmak için her kanala bir link.",
    "Kısa link uzun URL’yi gizler ve UTM’ler sonradan değiştirilebilir.",
  ],
  cover: { src: "/landing/1517836357463-d25dfeac3438-400x225.webp", alt: "Spor salonunda halter kaldıran kişi" },
  body: [
    { type: "h2", text: "UTM nedir" },
    {
      type: "p",
      text: "UTM, Google’ın satın aldığı ve Google Analytics’e dönüşen *Urchin Tracking Module* aracından gelir. Bugün bir standarttır: neredeyse tüm analiz platformları onları okur. UTM’ler linkin hedefini değiştirmez; yalnızca ölçüm için bilgi ekler.",
    },
    { type: "h2", text: "Beş UTM parametresi" },
    {
      type: "table",
      head: ["Parametre", "Neyi belirtir", "Örnek"],
      rows: [
        ["`utm_source`", "Trafiğin kesin kaynağı", "instagram, tiktok, bulten, google"],
        ["`utm_medium`", "Kanal türü", "social, email, qr, cpc, referral"],
        ["`utm_campaign`", "Kampanya veya eylem", "yaz-indirimi, kara-cuma-2026"],
        ["`utm_term`", "Anahtar kelime (özellikle arama reklamları için)", "kosu-ayakkabisi"],
        ["`utm_content`", "İçerik veya görsel varyantı", "hikaye-1, mavi-buton, video-a"],
      ],
    },
    { type: "h2", text: "Somut bir örnek" },
    {
      type: "p",
      text: "Bir fitness koçu 12 haftalık bir program başlatıyor ve onu Instagram’da, bültenle ve spor salonundaki bir QR kodla tanıtıyor. Hangi kanalın en çok sattığını bilmek için üç link oluşturuyor:",
    },
    {
      type: "ul",
      items: [
        "Instagram: `...?utm_source=instagram&utm_medium=social&utm_campaign=12-haftalik-program`",
        "Bülten: `...?utm_source=bulten&utm_medium=email&utm_campaign=12-haftalik-program`",
        "Salondaki QR kod: `...?utm_source=salon&utm_medium=qr&utm_campaign=12-haftalik-program`",
      ],
    },
    {
      type: "p",
      text: "Google Analytics’te `12-haftalik-program` kampanyasını filtreleyerek her kaynaktan kaç ziyaret ve satın alma geldiğini görüyor.",
    },
    { type: "h2", text: "URL’yi elle yazmadan UTM ekleme" },
    {
      type: "p",
      text: "UTM’li bir URL uzundur ve paylaşması hoş değildir. Çözüm, onu bir **kısa linkle** birleştirmek: görünen link `bitlink.click/program` olur ve arkasında tüm parametreleriyle tam URL’ye yönlendirir. Yalnızca URL’ye ihtiyacın varsa [ücretsiz UTM oluşturucuyu](/tr/utm-olusturucu) kullan.",
    },
    {
      type: "steps",
      name: "Bitlink’te UTM’li kısa link nasıl oluşturulur",
      items: [
        { title: "Yeni kısa link", text: "Panelde Short links → New’e git." },
        { title: "Hedef", text: "Satış sayfanın URL’sini UTM’siz yapıştır." },
        { title: "UTM’leri doldur", text: "Source, medium ve campaign (gerekirse term veya content da). Bitlink bunları otomatik ekler." },
        { title: "Her kanala bir link", text: "Her kanal için farklı bir uzantıyla tekrarla: `/program-ig`, `/program-eposta`, `/program-qr`." },
        { title: "Karşılaştır", text: "Tıklamalara Bitlink’te, dönüşümlere analiz aracında bak." },
      ],
    },
    { type: "h2", text: "UTM’lerde sık yapılan hatalar" },
    {
      type: "ol",
      items: [
        "**Büyük ve küçük harfi karıştırmak**: `Instagram` ve `instagram` iki farklı kaynak sayılır. Hepsini küçük harfle yaz.",
        "**Kendi sitenin iç linklerine UTM koymak**: ilk ziyaretin atfı bozulur.",
        "**Adlandırma kuralı olmaması**: ekibinin kullandığı değerleri bir tabloya not et.",
        "**Boşluk ve semboller**: tire ile değiştir (`yaz-indirimi`, `yaz indirimi` değil).",
        "**Medium’u unutmak**: `utm_medium` olmadan birçok araç trafiği yanlış sınıflandırır.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Peki ya bio linki?",
      text: "Bitlink sayfan her ziyaretin hangi sosyal ağdan geldiğini zaten kaydeder. UTM’ler, sayfandan mağazana veya sitene giden linklerde daha yararlıdır.",
    },
    { type: "cta", title: "UTM’li kısa link tek seferde", text: "Alanları doldur, Bitlink URL’yi senin için oluştursun." },
  ],
  faqs: [
    { q: "UTM’ler SEO’yu etkiler mi?", a: "UTM’ler sıralamanı ne yükseltir ne düşürür. Yalnızca sitenin iç linklerinde kullanmaktan kaçın ve sayfalarının kanonik bir URL’si olduğundan emin ol." },
    { q: "Hangi UTM’ler zorunlu?", a: "Teknik olarak hiçbiri, ama pratikte her zaman utm_source, utm_medium ve utm_campaign kullan." },
    { q: "UTM sonuçlarını nerede görürüm?", a: "Analiz aracında, örneğin Google Analytics 4’te, trafik edinme raporlarında." },
    { q: "Link paylaşıldıktan sonra UTM’ler değiştirilebilir mi?", a: "Bitlink kısa linki kullanıyorsan evet: UTM’leri düzenlersin ve zaten paylaşılan link aynı kalır." },
  ],
  related: ["bio-linki-nedir", "bitlink-vs-linktree"],
};

export default article;
