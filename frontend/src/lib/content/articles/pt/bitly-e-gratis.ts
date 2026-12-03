import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "bitly-gratis",
  slug: "bitly-e-gratis",
  category: "comparativas",
  title: "O Bitly é grátis? O que o plano gratuito inclui, como encurtar um link no Bitly e um encurtador grátis sem limites",
  seoTitle: "O Bitly é grátis? Limites do plano gratuito (2026)",
  description:
    "O Bitly tem plano grátis, mas limitado: 5 links curtos, 2 QR codes e 3 links personalizados por mês. Como encurtar no Bitly e um encurtador grátis sem limites.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "bitly é grátis",
    "bitly grátis",
    "encurtador gratis",
    "encurtador de link bitly",
    "bitly encurtar link",
    "link personalizado bitly",
    "encurtador de links grátis",
    "preços bitly",
    "planos bitly",
  ],
  tldr:
    "**Sim, o Bitly tem um plano grátis, mas com cotas pequenas**: segundo a página de preços, o plano Free permite **5 links curtos, 2 QR codes e 3 links personalizados (back-halves) por mês**, sem histórico de cliques nem construtor de UTMs. Para encurtar no Bitly você precisa de conta. Se quiser um **encurtador grátis** sem cotas, o **Bitlink** (bitlink.click, que não é o Bitly) encurta links **sem limite e sem cadastro**.",
  takeaways: [
    "Bitly Free: 5 links, 2 QR codes e 3 back-halves personalizados por mês.",
    "O plano pago mais barato do Bitly é o Core (US$ 10/mês, cobrança anual).",
    "“Bilty” é um erro de digitação comum: o serviço se chama Bitly (bit.ly).",
    "O Bitlink é um encurtador grátis, sem cotas e sem cadastro.",
  ],
  cover: { src: "/landing/1460925895917-afdab827c52f-360x440.webp", alt: "Laptop mostrando um painel de análise com gráficos de cliques" },
  body: [
    {
      type: "callout",
      tone: "note",
      title: "Transparência",
      text: "Somos o Bitlink, um encurtador independente: **não somos o Bitly** nem temos afiliação. Os números do Bitly vêm da página de preços dele (bitly.com/pages/pricing), consultada em 12 de novembro de 2026. Os planos mudam: confira antes de pagar.",
    },
    { type: "h2", text: "O Bitly é grátis? A resposta curta" },
    {
      type: "p",
      text: "O Bitly oferece um **plano gratuito pensado para testar**, não para campanhas reais. Todo mês você pode criar uma quantidade fixa de links e QR codes; ao chegar no limite, precisa esperar o mês seguinte ou assinar um plano pago.",
    },
    {
      type: "table",
      caption: "Plano gratuito do Bitly segundo a página de preços (consultada em 2026-11-12)",
      head: ["O que o Bitly Free inclui", "Limite"],
      rows: [
        ["Links curtos", "5 por mês"],
        ["QR codes", "2 por mês"],
        ["Links personalizados (back-half)", "3 por mês"],
        ["Histórico de cliques", "Não incluído"],
        ["Construtor de UTMs", "Não incluído"],
        ["Próximo plano", "Core: US$ 10/mês com cobrança anual"],
      ],
    },
    { type: "h2", text: "Preços do Bitly 2026: todos os planos" },
    {
      type: "table",
      caption: "Fonte: bitly.com/pages/pricing, consultada em 2026-11-12 (preços com cobrança anual)",
      head: ["", "Free", "Core", "Growth", "Premium"],
      rows: [
        ["Preço", "US$ 0", "US$ 10/mês", "US$ 29/mês", "US$ 199/mês"],
        ["Links curtos por mês", "5", "100", "500", "3.000"],
        ["QR codes por mês", "2", "5", "10", "200"],
        ["Links personalizados por mês", "3", "100", "500", "3.000"],
        ["Histórico de cliques", "Nenhum", "30 dias", "4 meses", "1 ano"],
        ["Domínio próprio", "Não", "Não", "Sim", "Sim"],
      ],
    },
    { type: "h2", text: "Como encurtar um link no Bitly" },
    {
      type: "steps",
      name: "Como encurtar um link no Bitly",
      items: [
        { title: "Crie uma conta", text: "Acesse bitly.com e cadastre-se. Hoje o Bitly pede uma conta para criar links curtos." },
        { title: "Create new → Link", text: "No painel, clique em **Create new** e escolha **Link**." },
        { title: "Cole a URL longa", text: "Cole o endereço que você quer encurtar." },
        { title: "Personalize o final (opcional)", text: "Troque o código aleatório por uma palavra, por exemplo `bit.ly/promo`. No plano grátis isso conta nas 3 personalizações do mês." },
        { title: "Crie e copie", text: "Clique em **Create** e copie o link `bit.ly`." },
      ],
    },
    { type: "h2", text: "Encurtador grátis sem limites: Bitly Free vs Bitlink" },
    {
      type: "table",
      head: ["", "Bitly Free", "Bitlink (grátis)"],
      rows: [
        ["Encurtar sem criar conta", "Não", "Sim"],
        ["Links curtos por mês", "5", "Ilimitados"],
        ["Links personalizados", "3 / mês", "Ilimitados (com conta grátis)"],
        ["QR codes", "2 / mês", "Ilimitados, PNG e SVG"],
        ["Estatísticas de cliques", "Sem histórico", "Cliques por dia, país, dispositivo e origem"],
        ["Preço", "US$ 0", "US$ 0, sem planos pagos"],
      ],
    },
    {
      type: "p",
      text: "Quer comparar em detalhe? Veja [Bitlink vs Bitly](/pt/blog/bitlink-vs-bitly) e as [alternativas grátis ao Bitly](/pt/blog/alternativas-gratis-ao-bitly).",
    },
    {
      type: "cta",
      title: "Encurte um link grátis agora",
      text: "Sem cadastro e sem cotas. Crie uma conta grátis para links personalizados e estatísticas.",
      href: "/encurtador-de-links",
      label: "Abrir o encurtador",
    },
  ],
  faqs: [
    { q: "O Bitly é grátis?", a: "O Bitly tem um plano gratuito com limites mensais: segundo a página de preços, 5 links curtos, 2 QR codes e 3 links personalizados por mês, sem histórico de cliques. Os planos pagos começam em US$ 10/mês (cobrança anual)." },
    { q: "Dá para usar o Bitly sem cadastro?", a: "Hoje o Bitly pede uma conta para criar links curtos. Para encurtar sem cadastro, use o encurtador grátis do Bitlink em bitlink.click/encurtador-de-links." },
    { q: "Qual é o melhor encurtador grátis sem limites?", a: "Se o problema são as cotas, o Bitlink: links curtos, links personalizados e QR codes ilimitados, com UTMs e estatísticas de cliques, grátis." },
    { q: "Bilty e Bitly são a mesma coisa?", a: "Sim, “bilty” é um erro de digitação comum de Bitly. Já o Bitlink é um serviço diferente e independente." },
  ],
  related: ["bitlink-vs-bitly", "alternativas-gratis-ao-bitly", "encurtador-de-links-gratis-sem-limite"],
};

export default article;
