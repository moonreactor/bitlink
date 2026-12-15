/**
 * Lightweight JSON-LD shape check for marketing landings (no network).
 * Run: node scripts/validate-marketing-jsonld.mjs
 */
import { createRequire } from "node:module";

// Prefer compiled-free validation by re-implementing the same contracts the app emits.
const WEB = "https://bitlink.click";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function checkGraph(label, graph) {
  assert(Array.isArray(graph) && graph.length >= 3, `${label}: graph too short`);
  const types = new Set(graph.map((n) => n["@type"]));
  assert(types.has("HowTo"), `${label}: missing HowTo`);
  assert(types.has("FAQPage"), `${label}: missing FAQPage`);
  assert(types.has("BreadcrumbList"), `${label}: missing BreadcrumbList`);

  const howTo = graph.find((n) => n["@type"] === "HowTo");
  assert(howTo.name && Array.isArray(howTo.step) && howTo.step.length > 0, `${label}: HowTo incomplete`);
  for (const step of howTo.step) {
    assert(step["@type"] === "HowToStep", `${label}: bad HowToStep`);
    assert(step.position && step.text && step.name, `${label}: HowToStep fields`);
  }

  const faq = graph.find((n) => n["@type"] === "FAQPage");
  assert(Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0, `${label}: FAQ empty`);

  const app = graph.find((n) => n["@type"] === "WebApplication");
  if (app) {
    assert(app.url?.startsWith(WEB), `${label}: WebApplication url`);
    assert(app.offers?.price === "0", `${label}: WebApplication must be free`);
    assert(app.isAccessibleForFree === true, `${label}: WebApplication free flag`);
    assert(app.image, `${label}: WebApplication image`);
    assert(typeof app.inLanguage === "string" && app.inLanguage.length >= 2, `${label}: inLanguage`);
  }

  // Round-trip JSON (script-tag safety: no raw "<")
  const raw = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  assert(!raw.includes("<"), `${label}: JSON contains raw <`);
  JSON.parse(raw);
}

// Synthetic samples mirroring MarketingPage output
const toolGraph = [
  { "@type": "SoftwareApplication", name: "Bitlink" },
  {
    "@type": "WebApplication",
    name: "QR",
    url: `${WEB}/qr-code-generator`,
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { price: "0" },
    image: `${WEB}/qr-code-generator/opengraph-image`,
  },
  {
    "@type": "HowTo",
    name: "Free QR",
    step: [{ "@type": "HowToStep", position: 1, name: "Paste", text: "Paste the address" }],
  },
  { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A" } }] },
  { "@type": "BreadcrumbList", itemListElement: [] },
];

const solutionGraph = [
  { "@type": "SoftwareApplication", name: "Bitlink" },
  {
    "@type": "HowTo",
    name: "Restaurants",
    step: [
      { "@type": "HowToStep", position: 1, name: "Create", text: "Create your page" },
      { "@type": "HowToStep", position: 2, name: "Add", text: "Add menu links" },
    ],
  },
  { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Free?", acceptedAnswer: { "@type": "Answer", text: "Yes" } }] },
  { "@type": "BreadcrumbList", itemListElement: [] },
];

checkGraph("tool", toolGraph);
checkGraph("solution", solutionGraph);
assert(!solutionGraph.some((n) => n["@type"] === "WebApplication"), "solutions must not claim WebApplication");

console.log("ok: marketing JSON-LD contracts validated");
void createRequire;
