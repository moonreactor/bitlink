import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "medir-whatsapp",
  slug: "medir-cliques-do-whatsapp",
  category: "guias",
  title: "Como saber quantas pessoas clicam nos seus links pelo WhatsApp",
  seoTitle: "Medir cliques do WhatsApp (adicione ?src=whatsapp)",
  description: "O WhatsApp não envia a origem, então os cliques parecem diretos. Marque os links com ?src=whatsapp e veja “whatsapp” nas estatísticas do Bitlink.",
  published: "2026-12-15",
  keywords: [
    "medir cliques whatsapp",
    "estatísticas link whatsapp",
    "utm whatsapp",
    "contar cliques link whatsapp"
  ],
  tldr: "As visitas que chegam do WhatsApp costumam aparecer como **diretas** porque o app não envia a origem. Adicione **`?src=whatsapp`** ao endereço do seu Bitlink, ou use o **botão de WhatsApp** do painel, e as estatísticas marcam essas visitas como **“whatsapp”**. Funciona para a sua página, os links dela e links curtos.",
  takeaways: [
    "Adicione ?src=whatsapp ao link que você compartilha.",
    "Use marcações diferentes por lugar: src=grupo-vendas, src=status.",
    "As marcações são minúsculas, números, - e _, até 24 caracteres.",
    "Veja o detalhamento de origens nas estatísticas."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Pessoa segurando um celular"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "O Bitlink não é afiliado ao WhatsApp nem à Meta. Os dados do WhatsApp vêm da [Central de Ajuda](https://faq.whatsapp.com/), consultada em 15 de dezembro de 2026; os menus podem mudar com as atualizações."
    },
    {
      type: "h2",
      text: "O problema"
    },
    {
      type: "p",
      text: "Quando alguém toca em um link dentro do WhatsApp, o app não informa ao site de onde veio a visita. A análise conta como tráfego direto, misturado com quem digitou o endereço."
    },
    {
      type: "h2",
      text: "A solução: uma marcação no link"
    },
    {
      type: "p",
      text: "Adicione `?src=` e uma palavra curta. Exemplos: `bitlink.click/seunome?src=whatsapp`, `bitlink.click/promo?src=grupo-vendas`. O Bitlink registra essa palavra como origem."
    },
    {
      type: "table",
      head: [
        "Onde você compartilha",
        "Exemplo de link"
      ],
      rows: [
        [
          "Perfil comercial",
          "bitlink.click/seunome?src=perfil"
        ],
        [
          "Grupo de clientes",
          "bitlink.click/seunome?src=grupo-clientes"
        ],
        [
          "Lista de transmissão ou conversa",
          "bitlink.click/promo?src=conversas"
        ],
        [
          "Botão de WhatsApp do painel",
          "Adiciona ?src=whatsapp para você"
        ]
      ]
    },
    {
      type: "steps",
      name: "Como medir o WhatsApp",
      items: [
        {
          title: "Crie o link",
          text: "Sua página ou um [link curto](/encurtador-de-links) por campanha."
        },
        {
          title: "Adicione a marcação",
          text: "`?src=` mais uma palavra, ou use o botão de WhatsApp do painel."
        },
        {
          title: "Compartilhe",
          text: "Cole na conversa, no grupo ou no perfil comercial."
        },
        {
          title: "Leia as estatísticas",
          text: "Abra o painel e veja o detalhamento de origens (referrers)."
        }
      ]
    },
    {
      type: "callout",
      tone: "note",
      text: "A marcação funciona para visitas à sua página Bitlink, cliques nos links dela e links curtos. O destino de um link curto não recebe a marcação. Para parâmetros UTM no Google Analytics use o [gerador de UTM](/pt/gerador-utm)."
    },
    {
      type: "cta",
      title: "Veja suas origens",
      text: "Estatísticas grátis, sem planos.",
      href: "/pt/solucoes/whatsapp",
      label: "Bitlink para WhatsApp"
    }
  ],
  faqs: [
    {
      q: "Por que os cliques do WhatsApp aparecem como diretos?",
      a: "O app não envia a origem, então o site não sabe de onde veio a visita."
    },
    {
      q: "Posso usar qualquer palavra?",
      a: "Minúsculas, números, hífens e underscores, até 24 caracteres."
    },
    {
      q: "Funciona com o Google Analytics?",
      a: "Para o Google Analytics use parâmetros UTM. A marcação ?src= é para as estatísticas do Bitlink."
    }
  ],
  related: [
    "como-criar-um-link-do-whatsapp",
    "fixar-varios-links-em-um-grupo-do-whatsapp",
    "metricas-link-na-bio"
  ]
};

export default article;
