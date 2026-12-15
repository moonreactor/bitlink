import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "fijar-links-whatsapp",
  slug: "pin-several-links-in-a-whatsapp-group",
  category: "guias",
  title: "How to share several links in a WhatsApp group with a single pinned message",
  seoTitle: "Pin several links in a WhatsApp group (one link)",
  description: "Group your links on one Bitlink page, send that one link to a WhatsApp group and pin it so it stays at the top of the chat.",
  published: "2026-12-15",
  keywords: [
    "whatsapp group links",
    "pin link whatsapp",
    "pin message whatsapp group",
    "many links one link whatsapp"
  ],
  tldr: "WhatsApp lets you pin **up to four messages** in a chat for **24 hours, 7 days or always**. Instead of pinning ten links, put them on one **Bitlink page**, send that single link to the group and pin it. Members tap once and see everything.",
  takeaways: [
    "One pinned link beats a long list that scrolls away.",
    "Pin lasts 24 hours, 7 days or always, up to four messages.",
    "In groups, admins decide whether members can pin.",
    "Members who join later don't see messages pinned before they joined."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Person holding a phone"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink isn't affiliated with WhatsApp or Meta. WhatsApp details come from its [Help Center](https://faq.whatsapp.com/), checked on December 15, 2026; menus can change with app updates."
    },
    {
      type: "h2",
      text: "Why one link"
    },
    {
      type: "p",
      text: "Groups for classes, teams, communities or sales fill up fast. A list of links gets buried. One link that opens a page with your form, catalog, schedule and networks stays useful, and you can edit the page without sending a new message."
    },
    {
      type: "h2",
      text: "Step by step"
    },
    {
      type: "steps",
      name: "How to pin one link for a group",
      items: [
        {
          title: "Create your Bitlink page",
          text: "Add links in sections: schedule, form, catalog, map, social networks. Start at [Bitlink](/register)."
        },
        {
          title: "Copy your link for WhatsApp",
          text: "In the dashboard use the WhatsApp button, or add `?src=whatsapp` to your address. Stats then show those visits as “whatsapp”."
        },
        {
          title: "Send it to the group",
          text: "Paste the link in the chat with a one-line explanation."
        },
        {
          title: "Pin the message",
          text: "Long-press (or hover on desktop), choose Pin and pick 24 hours, 7 days or Always."
        },
        {
          title: "Update the page, not the message",
          text: "Change links on your Bitlink page whenever something changes."
        }
      ]
    },
    {
      type: "h2",
      text: "Who can pin"
    },
    {
      type: "p",
      text: "Group admins can allow members to pin messages: open the group, go to Group permissions and turn Edit group settings on or off. WhatsApp also shows everyone a system message saying who pinned what."
    },
    {
      type: "callout",
      tone: "warn",
      title: "Late joiners",
      text: "People who join after the message was sent can't see it pinned. Resend the link now and then."
    },
    {
      type: "h2",
      text: "Ideas by group type"
    },
    {
      type: "table",
      head: [
        "Group",
        "What goes on the page"
      ],
      rows: [
        [
          "Class or course",
          "Schedule, materials, form, support contact"
        ],
        [
          "Local business",
          "Catalog, hours, map, order form, Instagram"
        ],
        [
          "Community",
          "Rules, events, donation link, other channels"
        ],
        [
          "Team",
          "Shared docs, calendar, tools"
        ]
      ]
    },
    {
      type: "cta",
      title: "Make your page",
      text: "One link for the whole group. Free.",
      href: "/solutions/whatsapp",
      label: "Bitlink for WhatsApp"
    }
  ],
  faqs: [
    {
      q: "How many messages can I pin?",
      a: "Up to four in a chat, according to WhatsApp's help center."
    },
    {
      q: "How long does a pinned message stay?",
      a: "24 hours, 7 days or always, depending on what you choose."
    },
    {
      q: "Can members pin messages?",
      a: "Only if the group admins allow it in Group permissions."
    }
  ],
  related: [
    "create-a-whatsapp-link",
    "track-clicks-from-whatsapp",
    "what-is-a-link-in-bio"
  ]
};

export default article;
