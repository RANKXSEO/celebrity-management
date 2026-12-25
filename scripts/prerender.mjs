// Writes one complete HTML file per page, plus 404.html, sitemap.xml and the redirect rules.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import Beasties from "beasties";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), ".."), DIST = join(ROOT, "dist");
const SITE = "https://celebrity-reputation-management.com";
const { renderPage, paths, redirects } = await import(pathToFileURL(join(ROOT, "dist-ssr/static-entry.js")));
const template = readFileSync(join(DIST, "index.html"), "utf8");
const organization = JSON.parse(readFileSync(join(ROOT, "scripts/organization.json"), "utf8"))["@graph"];
const known = new Set(paths);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);

// The styles a page needs go into its HTML, so it is drawn from the first response. The full file follows without blocking.
const css = new Beasties({ path: DIST, publicPath: "/", preload: "media", pruneSource: false, inlineFonts: true, preloadFonts: false, reduceInlineStyles: false, logLevel: "error" });
const assets = readdirSync(join(DIST, "assets"));
const fonts = [/^dm-sans-.*\.woff2$/, /^cormorant-(?!italic).*\.woff2$/].map((re) => assets.find((f) => re.test(f)));
if (fonts.some((f) => !f)) throw new Error("Font file missing");

async function page(path) {
  const { html, seo } = renderPage(path);
  if (!seo.title || (html.match(/<h1/g) || []).length !== 1) throw new Error(`Incomplete page: ${path}`);
  const url = SITE + path, title = esc(seo.title), desc = esc(seo.description), noindex = seo.noindex || path === "/404";
  const image = (seo.jsonLd?.["@graph"] || []).find((x) => x.image)?.image || `${SITE}/og-image.png`;
  // One graph per page. The company is described once, page data refers to it.
  const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
  const clean = (o) => (typeof o === "string" ? plain(o) : Array.isArray(o) ? o.map(clean) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, clean(v)])) : o);
  const own = clean((seo.jsonLd?.["@graph"] || []).filter((x) => x["@type"] !== "Organization"));
  if (path !== "/" && !own.some((x) => x["@type"] === "BreadcrumbList")) {
    const name = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1].replace(/<[^>]+>/g, "").trim();
    if (!own.length) own.push({ "@type": "WebPage", url, name, isPartOf: { "@id": `${SITE}/#website` } });
    own.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name, item: url }] });
  }
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}">`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"}">`,
    ...(path === "/404" ? [] : [`<link rel="canonical" href="${url}">`]),
    ...fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`),
    `<meta property="og:title" content="${title}">`, `<meta property="og:description" content="${desc}">`, `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="${seo.type || "website"}">`, `<meta property="og:image" content="${image}">`, `<meta property="og:site_name" content="Celebrity Reputation Management Agency">`, `<meta property="og:locale" content="en_US">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ...(noindex ? [] : [`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [...organization, ...own] }).replace(/</g, "\\u003c")}</script>`]),
  ].join("\n    ");
  const out = await css.process(template.replace("<!--app-head-->", () => head).replace("<!--app-html-->", () => html));
  return { out, noindex, main: html.slice(html.indexOf("<main"), html.indexOf("</main>")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") };
}

// A page gets a new date in the sitemap only when its text changes. scripts/lastmod.json keeps the state.
const stateFile = join(ROOT, "scripts/lastmod.json");
let state = {}; try { state = JSON.parse(readFileSync(stateFile, "utf8")); } catch { /* first run */ }
const today = new Date().toISOString().slice(0, 10), next = {}, sitemap = [];
for (const path of paths) {
  const { out, noindex, main } = await page(path);
  const file = join(DIST, path === "/" ? "index.html" : path.slice(1) + ".html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
  if (noindex) continue;
  const h = hash(main);
  next[path] = state[path]?.hash === h ? state[path] : { hash: h, date: today };
  sitemap.push(path);
}
writeFileSync(join(DIST, "404.html"), (await page("/404")).out);
writeFileSync(stateFile, JSON.stringify(next, null, 1) + "\n");
writeFileSync(join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${next[p].date}</lastmod></url>`).join("\n")}\n</urlset>\n`);

const rules = Object.entries(redirects).map(([from, to]) => {
  if (known.has(from) || !known.has(to)) throw new Error(`Bad redirect: ${from} -> ${to}`);
  return `RewriteRule ^${from.slice(1)}/?$ %{ENV:BASE}${to} [R=301,L]`;
});
const ht = readFileSync(join(DIST, ".htaccess"), "utf8");
if (!ht.includes("# {{REDIRECTS}}")) throw new Error("Redirect marker missing in .htaccess");
writeFileSync(join(DIST, ".htaccess"), ht.replace("# {{REDIRECTS}}", rules.join("\n")));
rmSync(join(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log(`${paths.length} pages, ${rules.length} redirects, ${sitemap.length} sitemap URLs`);
