import { founder, home, reach, site } from "../content/site";
import { NOTES } from "./notes";
import { checked } from "./tools";

/** Day the words on the home, contact and join pages last changed. Update it with the words. */
export const wordsChanged = "2026-12-28";

/** Company facts for search engines and AI assistants. Only what the pages also say. */
export const company = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#company`,
      name: site.name,
      legalName: "CloudAGI Technologies Private Limited",
      url: site.url,
      logo: `${site.url}/icon.svg`,
      description: site.description.text,
      email: reach.email,
      telephone: reach.phone.text,
      founder: {
        "@type": "Person",
        name: founder.name,
        url: `${site.url}/about`,
        sameAs: founder.links.map((l) => l.href),
      },
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      name: site.name,
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#company` },
    },
  ],
};

export const homePage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/#home`,
  url: site.url,
  name: site.title.text,
  dateModified: wordsChanged,
  isPartOf: { "@id": `${site.url}/#site` },
  about: { "@id": `${site.url}/#company` },
};

/** Pages in the sitemap. A date is given only where we know it. */
export const pages: readonly { path: string; changed?: string }[] = [
  { path: "/", changed: wordsChanged },
  { path: "/about", changed: wordsChanged },
  { path: "/work" },
  { path: "/resources", changed: checked },
  { path: "/notes" },
  ...NOTES.map((n) => ({ path: `/notes/${n.slug}` })),
  { path: "/join", changed: wordsChanged },
  { path: "/contact", changed: wordsChanged },
  { path: "/lab" },
  { path: "/facts" },
];

/** /llms.txt: the site in one short page, for AI tools that look for it (llmstxt.org). */
export function llmsText(): string {
  const at = (href: string) => (href.startsWith("/") ? site.url + href : href);
  return [
    `# ${site.name}`,
    `> ${site.description.text}`,
    ["## What we do", ...home.steps.map((s) => `- ${s.name}: ${s.what.text}`)].join("\n"),
    [
      "## Work",
      ...home.built.map((b) => `- [${b.name}](${at(b.href)}): ${b.line.text} ${b.status.text}.`),
      `- [All work](${site.url}/work)`,
    ].join("\n"),
    [
      "## Test notes",
      ...home.notes.map((n) => `- [${n.title}](${at(n.href)}): ${n.summary.text}`),
    ].join("\n"),
    ["## Common questions", ...home.faq.map((f) => `- ${f.q} ${f.a.text}`)].join("\n"),
    [
      "## Contact and sources",
      `- [About](${site.url}/about): ${founder.name}, founder`,
      `- [Contact](${site.url}/contact): WhatsApp ${reach.phone.text}, email ${reach.email}`,
      `- [Free tools](${site.url}/resources): AI tools for a business, with licence and last update date`,
      `- [Facts](${site.url}/facts): the source behind every claim on this site`,
    ].join("\n"),
  ]
    .join("\n\n")
    .concat("\n");
}
