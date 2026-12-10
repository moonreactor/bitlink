import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "vista-previa-link-corto",
  slug: "como-saber-para-onde-um-link-curto-leva",
  category: "guias",
  title: "Como saber para onde um link curto leva antes de abrir",
  seoTitle: "Como saber para onde um link curto leva sem clicar",
  description: "Links curtos escondem o destino. Como ver antes de abrir: o truque do + no Bitlink, expansores de links e sinais de alerta.",
  published: "2026-12-10",
  keywords: [
    "para onde um link curto leva",
    "ver link encurtado sem abrir",
    "expandir link curto",
    "esse link é seguro",
    "verificar link antes de clicar"
  ],
  tldr: "Para ver para onde leva um link curto do **Bitlink**, **coloque um + no final** (`bitlink.click/codigo+`): você vê o destino e quem compartilhou sem visitá-lo. Em outros encurtadores, use um **expansor de links** ou pergunte a quem enviou. Se chegar sem você esperar e pedir senha ou pagamento, não abra.",
  takeaways: [
    "Coloque + em qualquer link curto do Bitlink para ver a prévia.",
    "Use um expansor para outros encurtadores.",
    "Olhe o domínio, não só o visual da página.",
    "Link inesperado com urgência é sinal de alerta."
  ],
  cover: {
    src: "/landing/1460925895917-afdab827c52f-360x440.webp",
    alt: "Laptop mostrando um painel de análise com gráficos de cliques"
  },
  body: [
    {
      type: "h2",
      text: "Prévia de um link do Bitlink com +"
    },
    {
      type: "steps",
      name: "Como ver para onde um link do Bitlink leva",
      items: [
        {
          title: "Copie o link curto",
          text: "Por exemplo `bitlink.click/promo`, sem tocar ainda."
        },
        {
          title: "Coloque + no final",
          text: "`bitlink.click/promo+`"
        },
        {
          title: "Leia a prévia",
          text: "Você vê o endereço de destino, a data de criação e quem compartilhou, com selo de verificado se a conta tiver."
        },
        {
          title: "Continue só se conferir",
          text: "Toque em continuar quando o destino for o esperado."
        }
      ]
    },
    {
      type: "h2",
      text: "Outros encurtadores"
    },
    {
      type: "p",
      text: "Cole o link em um expansor de links, que segue o redirecionamento e mostra o endereço final. Você também pode consultá-lo no verificador de status de sites do Google Safe Browsing."
    },
    {
      type: "h2",
      text: "Sinais de alerta"
    },
    {
      type: "ul",
      items: [
        "**Urgência:** “sua conta será encerrada hoje”.",
        "**Domínios parecidos:** uma letra a mais ou outra terminação.",
        "**Pedem senha, código ou pagamento** logo ao abrir.",
        "**Remetente desconhecido**, ou um amigo escrevendo estranho."
      ]
    },
    {
      type: "h2",
      text: "Se você compartilha links curtos"
    },
    {
      type: "p",
      text: "Deixe-os confiáveis: use um final legível, diga para onde levam e avise que dá para colocar + e conferir. O Bitlink também bloqueia destinos marcados pelo Google Safe Browsing."
    },
    {
      type: "cta",
      title: "Links curtos que dá para conferir",
      text: "Grátis, com final personalizado e prévia incluída.",
      href: "/encurtador-de-links",
      label: "Encurtar um link"
    }
  ],
  faqs: [
    {
      q: "Como ver para onde um link curto leva sem abrir?",
      a: "No Bitlink, colocando um + no final. Em outros encurtadores, com um expansor de links."
    },
    {
      q: "Links curtos são seguros?",
      a: "Tão seguros quanto o destino. Confira, olhe o domínio e não digite senhas a partir de links inesperados."
    },
    {
      q: "O que faz o + no final de um link do Bitlink?",
      a: "Abre uma prévia com o destino, a data e quem compartilhou, em vez de redirecionar."
    }
  ],
  related: [
    "por-que-o-bitly-mostra-anuncios",
    "como-ver-quantos-cliques-tem-um-link-curto",
    "como-criar-um-bitlink"
  ]
};

export default article;
