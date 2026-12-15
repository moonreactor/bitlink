import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "fijar-links-whatsapp",
  slug: "fixar-varios-links-em-um-grupo-do-whatsapp",
  category: "guias",
  title: "Como compartilhar vários links em um grupo do WhatsApp com uma única mensagem fixada",
  seoTitle: "Fixar vários links em um grupo do WhatsApp (um só link)",
  description: "Reúna seus links em uma página Bitlink, envie esse único link a um grupo do WhatsApp e fixe para ficar no topo da conversa.",
  published: "2026-12-15",
  keywords: [
    "links em grupo do whatsapp",
    "fixar link whatsapp",
    "fixar mensagem grupo whatsapp",
    "vários links em um só whatsapp"
  ],
  tldr: "O WhatsApp permite fixar **até quatro mensagens** em uma conversa por **24 horas, 7 dias ou sempre**. Em vez de fixar dez links, coloque todos em uma **página Bitlink**, envie esse único link ao grupo e fixe. Os membros tocam uma vez e veem tudo.",
  takeaways: [
    "Um link fixado rende mais do que uma lista que some na conversa.",
    "A fixação dura 24 horas, 7 dias ou sempre, até quatro mensagens.",
    "Em grupos, os administradores decidem se os membros podem fixar.",
    "Quem entra depois não vê mensagens fixadas antes de entrar."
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
      text: "Por que um só link"
    },
    {
      type: "p",
      text: "Grupos de aulas, equipes, comunidades ou vendas enchem rápido e uma lista de links se perde. Um link que abre uma página com formulário, catálogo, horários e redes continua útil, e você edita a página sem mandar outra mensagem."
    },
    {
      type: "h2",
      text: "Passo a passo"
    },
    {
      type: "steps",
      name: "Como fixar um só link para um grupo",
      items: [
        {
          title: "Crie sua página Bitlink",
          text: "Adicione links por seções: horários, formulário, catálogo, mapa e redes. Comece no [Bitlink](/register)."
        },
        {
          title: "Copie seu link para o WhatsApp",
          text: "No painel use o botão de WhatsApp, ou adicione `?src=whatsapp` ao endereço. Assim as estatísticas mostram essas visitas como “whatsapp”."
        },
        {
          title: "Envie ao grupo",
          text: "Cole o link na conversa com uma explicação de uma linha."
        },
        {
          title: "Fixe a mensagem",
          text: "Pressione e segure (ou passe o cursor no computador), escolha Fixar e selecione 24 horas, 7 dias ou Sempre."
        },
        {
          title: "Atualize a página, não a mensagem",
          text: "Mude os links da página Bitlink quando algo mudar."
        }
      ]
    },
    {
      type: "h2",
      text: "Quem pode fixar"
    },
    {
      type: "p",
      text: "Administradores podem permitir que membros fixem mensagens: abra o grupo, vá em Permissões do grupo e ative ou desative Editar configurações do grupo. O WhatsApp também mostra a todos uma mensagem do sistema dizendo quem fixou o quê."
    },
    {
      type: "callout",
      tone: "warn",
      title: "Quem entra depois",
      text: "Pessoas que entram depois do envio não veem a mensagem fixada. Reenvie o link de tempos em tempos."
    },
    {
      type: "h2",
      text: "Ideias por tipo de grupo"
    },
    {
      type: "table",
      head: [
        "Grupo",
        "O que vai na página"
      ],
      rows: [
        [
          "Aula ou curso",
          "Horários, materiais, formulário, contato de suporte"
        ],
        [
          "Negócio local",
          "Catálogo, horários, mapa, formulário de pedido, Instagram"
        ],
        [
          "Comunidade",
          "Regras, eventos, link de doações, outros canais"
        ],
        [
          "Equipe",
          "Documentos compartilhados, agenda, ferramentas"
        ]
      ]
    },
    {
      type: "cta",
      title: "Crie sua página",
      text: "Um link para o grupo todo. Grátis.",
      href: "/pt/solucoes/whatsapp",
      label: "Bitlink para WhatsApp"
    }
  ],
  faqs: [
    {
      q: "Quantas mensagens posso fixar?",
      a: "Até quatro em uma conversa, segundo a central de ajuda do WhatsApp."
    },
    {
      q: "Quanto tempo dura uma mensagem fixada?",
      a: "24 horas, 7 dias ou sempre, conforme a sua escolha."
    },
    {
      q: "Os membros podem fixar mensagens?",
      a: "Só se os administradores permitirem em Permissões do grupo."
    }
  ],
  related: [
    "como-criar-um-link-do-whatsapp",
    "medir-cliques-do-whatsapp",
    "o-que-e-link-na-bio"
  ]
};

export default article;
