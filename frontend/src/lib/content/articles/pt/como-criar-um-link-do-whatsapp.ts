import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "link-whatsapp",
  slug: "como-criar-um-link-do-whatsapp",
  category: "guias",
  title: "Como criar um link do WhatsApp com mensagem pronta (wa.me)",
  seoTitle: "Como criar um link do WhatsApp com mensagem (wa.me)",
  description: "Monte um link de conversa com wa.me: formato do número, mensagem codificada, QR code e como contar os toques.",
  published: "2026-12-15",
  keywords: [
    "link do whatsapp",
    "link wa.me",
    "criar link do whatsapp",
    "link do whatsapp com mensagem",
    "clique para conversar"
  ],
  tldr: "Um link do WhatsApp é `https://wa.me/` mais o **número completo em formato internacional** (sem zeros, parênteses ou traços). Adicione `?text=` e uma mensagem **codificada** para deixar a conversa pronta. Use o nosso [gerador grátis](/pt/gerador-link-whatsapp) e encurte o resultado com o Bitlink para contar os toques.",
  takeaways: [
    "Formato: https://wa.me/ + código do país + número.",
    "Mensagem: adicione ?text= e codifique os espaços como %20.",
    "Sem número (wa.me/?text=) a pessoa escolhe o contato.",
    "Encurte para contar quantas pessoas tocam."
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
      text: "O formato"
    },
    {
      type: "table",
      head: [
        "Objetivo",
        "Link"
      ],
      rows: [
        [
          "Conversa com o seu número",
          "https://wa.me/55XXXXXXXXXXX"
        ],
        [
          "Conversa com mensagem pronta",
          "https://wa.me/55XXXXXXXXXXX?text=Ola%20tudo%20bem"
        ],
        [
          "Compartilhar uma mensagem (escolhe o contato)",
          "https://wa.me/?text=Olha%20isso"
        ]
      ]
    },
    {
      type: "p",
      text: "O número vai em formato internacional, sem zeros, parênteses ou traços: `https://wa.me/55XXXXXXXXXXX`, e não `https://wa.me/+0055-(XX)XXXXXXXXX`."
    },
    {
      type: "h2",
      text: "Passo a passo"
    },
    {
      type: "steps",
      name: "Como criar um link do WhatsApp",
      items: [
        {
          title: "Digite o número",
          text: "Código do país mais número, só dígitos."
        },
        {
          title: "Escreva a mensagem",
          text: "Curta e objetiva, como o produto sobre o qual perguntam."
        },
        {
          title: "Codifique",
          text: "Os espaços viram %20. O [gerador de link do WhatsApp](/pt/gerador-link-whatsapp) faz isso por você."
        },
        {
          title: "Teste",
          text: "Abra o link no celular e no WhatsApp Web antes de divulgar."
        },
        {
          title: "Encurte e meça",
          text: "Cole no [encurtador do Bitlink](/encurtador-de-links) para ver quantas pessoas tocam."
        }
      ]
    },
    {
      type: "h2",
      text: "Onde usar"
    },
    {
      type: "ul",
      items: [
        "Na bio do Instagram, TikTok ou YouTube, como botão da sua [página Bitlink](/pt/link-na-bio).",
        "Em um QR code no panfleto, na vitrine ou no cardápio.",
        "Na assinatura de e-mail e em botões do site.",
        "Em um post ou panfleto, com um link diferente por canal."
      ]
    },
    {
      type: "callout",
      tone: "tip",
      text: "Crie um link por lugar (panfleto, bio, anúncio) e encurte cada um. As estatísticas mostram qual traz conversas."
    },
    {
      type: "cta",
      title: "Crie seu link do WhatsApp",
      text: "Grátis, sem conta.",
      href: "/pt/gerador-link-whatsapp",
      label: "Abrir o gerador"
    }
  ],
  faqs: [
    {
      q: "O que é um link wa.me?",
      a: "Um link de clique para conversar: ao tocar, abre uma conversa com aquele número, mesmo que a pessoa não o tenha salvo."
    },
    {
      q: "Preciso do WhatsApp Business?",
      a: "Não. Segundo a central de ajuda do WhatsApp, o clique para conversar funciona com qualquer número."
    },
    {
      q: "Como adiciono uma mensagem?",
      a: "Adicione ?text= e a mensagem codificada depois do número."
    }
  ],
  related: [
    "link-na-bio-no-whatsapp-business",
    "medir-cliques-do-whatsapp",
    "como-criar-um-bitlink"
  ]
};

export default article;
