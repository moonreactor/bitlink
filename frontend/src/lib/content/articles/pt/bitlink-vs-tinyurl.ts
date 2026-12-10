import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "bitlink-vs-tinyurl",
  slug: "bitlink-vs-tinyurl",
  category: "comparativas",
  title: "Bitlink vs TinyURL: limites grátis, preços e recursos",
  seoTitle: "Bitlink vs TinyURL (2026): limites e preços",
  description: "O plano grátis do TinyURL inclui 30 links por mês; o Pro custa US$ 9 por mês no anual. Compare com o Bitlink, que não tem planos pagos.",
  published: "2026-12-10",
  keywords: [
    "bitlink vs tinyurl",
    "alternativa ao tinyurl",
    "alternativa grátis ao tinyurl",
    "tinyurl preço"
  ],
  tldr: "O **TinyURL** tem um plano grátis com **30 links por mês** e o Pro a partir de **US$ 9 por mês** (US$ 108 por ano). O **Bitlink** é grátis, sem cota mensal de links com conta, e inclui uma página de link na bio. O TinyURL é melhor se você precisa de links curtos no **seu domínio**.",
  takeaways: [
    "Compare o limite mensal de links, não só o preço.",
    "O Bitlink não tem planos pagos.",
    "Não é preciso apagar os links antigos para mudar.",
    "Links curtos com domínio próprio são um ponto a favor do TinyURL."
  ],
  cover: {
    src: "/landing/1460925895917-afdab827c52f-360x440.webp",
    alt: "Notebook com um painel de estatísticas"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "**Aviso:** o Bitlink é o nosso produto. Os dados do TinyURL vêm da [página de preços](https://tinyurl.com/app/pricing), consultada em 10 de dezembro de 2026. Preços e limites podem mudar."
    },
    {
      type: "h2",
      text: "Lado a lado"
    },
    {
      type: "table",
      head: [
        "Recurso",
        "Bitlink",
        "TinyURL"
      ],
      rows: [
        [
          "Preço mensal",
          "Grátis, sem planos pagos",
          "Grátis; Pro US$ 9/mês no anual"
        ],
        [
          "Links por mês no grátis",
          "Sem cota mensal com conta",
          "30"
        ],
        [
          "Links curtos no seu domínio",
          "Não (bitlink.click)",
          "Sim: 1 domínio no Free, 3 no Pro"
        ],
        [
          "Página de link na bio",
          "Incluída",
          "Não aparece na página de preços"
        ],
        [
          "Uso sem conta",
          "Sim; links anônimos são excluídos após 60 dias",
          "Não verificado"
        ]
      ]
    },
    {
      type: "h2",
      text: "Quando o Bitlink é melhor"
    },
    {
      type: "ul",
      items: [
        "Você cria mais do que algumas dezenas de links por mês e não quer assinatura.",
        "Quer também link na bio, QR e UTM na mesma conta.",
        "Quer destinos por dispositivo ou país sem custo."
      ]
    },
    {
      type: "h2",
      text: "Quando o TinyURL é melhor"
    },
    {
      type: "ul",
      items: [
        "Você precisa de links curtos no seu domínio.",
        "Precisa criar dezenas de milhares de links em lote.",
        "Sua empresa exige SLA de disponibilidade (aparece no Enterprise)."
      ]
    },
    {
      type: "h2",
      text: "Como migrar seus links"
    },
    {
      type: "steps",
      name: "Como migrar seus links",
      items: [
        {
          title: "Liste os links ativos",
          text: "Anote cada destino e onde o link curto antigo está publicado."
        },
        {
          title: "Crie no Bitlink",
          text: "Escolha os finais e adicione UTM."
        },
        {
          title: "Troque o que puder",
          text: "Atualize bios, posts e novas impressões. Mantenha os antigos enquanto estiverem impressos."
        }
      ]
    },
    {
      type: "cta",
      title: "Crie um link curto",
      text: "Grátis, com ou sem conta.",
      href: "/encurtador-de-links",
      label: "Encurtar um link"
    }
  ],
  faqs: [
    {
      q: "O Bitlink é uma alternativa grátis ao TinyURL?",
      a: "Sim. O Bitlink não tem planos pagos nem cota mensal de links para contas."
    },
    {
      q: "Quantos links o plano grátis do TinyURL inclui?",
      a: "30 por mês, segundo a página de preços em 10 de dezembro de 2026."
    }
  ],
  related: [
    "alternativas-gratis-ao-bitly",
    "encurtador-de-links-gratis-sem-limite",
    "bitlink-vs-cuttly"
  ]
};

export default article;
