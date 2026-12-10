import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "insignia-verificado",
  slug: "selo-de-verificado-no-bitlink",
  category: "novedades",
  title: "Selo de verificado no Bitlink: como conseguir de graça e o que ele protege",
  seoTitle: "Verificado no Bitlink: selo grátis para o seu link na bio",
  description: "A verificação do Bitlink é grátis: requisitos, como é a análise e como protege o seu nome de contas parecidas.",
  published: "2026-12-10",
  keywords: [
    "link na bio verificado",
    "selo de verificado bitlink",
    "como verificar minha conta",
    "verificação grátis",
    "proteção contra perfil falso"
  ],
  tldr: "O Bitlink tem um **selo de verificado grátis** para criadores, figuras públicas, marcas e organizações. Para pedir, você precisa de foto de perfil, bio, pelo menos um ícone de rede social, conta com **7 dias ou mais** e sem sinalizações. **A equipe do Bitlink analisa cada pedido manualmente**; a verificação não se compra.",
  takeaways: [
    "É grátis e analisado pela equipe.",
    "Quatro tipos: criador, figura pública, marca e organização.",
    "Um código na bio, no site ou no DNS prova que a conta é sua.",
    "Nomes verificados são protegidos contra contas parecidas."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Mulher sorrindo encostada em uma parede azul"
  },
  body: [
    {
      type: "h2",
      text: "O que o selo significa"
    },
    {
      type: "p",
      text: "Ele diz a quem visita que a equipe do Bitlink analisou a conta e confirmou que é de quem diz ser. Aparece no perfil, na prévia dos seus links curtos e nos QR codes, com uma cor conforme o tipo de conta."
    },
    {
      type: "h2",
      text: "Requisitos"
    },
    {
      type: "table",
      head: [
        "Requisito",
        "Obrigatório?"
      ],
      rows: [
        [
          "Foto de perfil",
          "Sim"
        ],
        [
          "Bio",
          "Sim"
        ],
        [
          "Pelo menos um ícone de rede social",
          "Sim"
        ],
        [
          "Conta com 7 dias ou mais",
          "Sim"
        ],
        [
          "Sem sinalizações por violação",
          "Sim"
        ],
        [
          "Domínio próprio verificado",
          "Opcional, ajuda no pedido"
        ]
      ]
    },
    {
      type: "h2",
      text: "Como pedir"
    },
    {
      type: "steps",
      name: "Como pedir o selo de verificado do Bitlink",
      items: [
        {
          title: "Complete o perfil",
          text: "Foto, bio e ícones das redes."
        },
        {
          title: "Abra a verificação",
          text: "Painel → Settings → Verification."
        },
        {
          title: "Coloque o código de prova",
          text: "Na bio da rede social, no seu site ou num registro TXT do seu domínio."
        },
        {
          title: "Envie o pedido",
          text: "Escolha o tipo de conta e inclua os links que provam quem você é."
        },
        {
          title: "Aguarde a análise",
          text: "É feita por uma pessoa. Se for recusado, dá para pedir de novo em 14 dias."
        }
      ]
    },
    {
      type: "h2",
      text: "Proteção contra perfis falsos"
    },
    {
      type: "p",
      text: "Depois de verificado, nomes de usuário parecidos com o seu — com `real`, `oficial`, sublinhados a mais ou números que imitam letras — são bloqueados ou sinalizados. Marcas, organizações e figuras públicas também têm o nome de exibição protegido."
    },
    {
      type: "cta",
      title: "Garanta o seu nome",
      text: "Crie seu Bitlink grátis e peça o selo após 7 dias."
    }
  ],
  faqs: [
    {
      q: "O selo de verificado é grátis?",
      a: "Sim. Não custa nada e não pode ser comprado."
    },
    {
      q: "Quando posso pedir a verificação?",
      a: "Com a conta de 7 dias ou mais, com foto, bio e um ícone de rede social."
    },
    {
      q: "E se o pedido for recusado?",
      a: "Você pode enviar outro 14 dias depois."
    }
  ],
  related: [
    "o-que-e-link-na-bio",
    "lancamento-bitlink",
    "como-saber-para-onde-um-link-curto-leva"
  ]
};

export default article;
