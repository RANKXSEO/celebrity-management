// Internal links, anchor texts, hubs and keyword overlap, read from the built HTML in dist/. Exits with 1 if a rule is broken.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative } from "node:path";
const D = "dist", MAP = JSON.parse(readFileSync("scripts/keyword-map.json", "utf8"));
const LEGAL = ["/privacy-policy", "/terms-of-service"], SKIP = ["/404", "/thank-you"];
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => f.isDirectory() ? walk(join(d, f.name)) : f.name.endsWith(".html") ? [join(d, f.name)] : []);
const text = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();
const pages = {};
for (const f of walk(D)) { const p = "/" + relative(D, f).replace(/\.html$/, "").replace(/^index$/, ""); if (!SKIP.includes(p)) pages[p] = readFileSync(f, "utf8"); }
const links = [];
for (const [from, h] of Object.entries(pages)) {
  const a0 = h.indexOf("<main"), a1 = h.indexOf("</main>"), foot = h.lastIndexOf("<footer");
  for (const m of h.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const to = (m[1].match(/href="(\/[^"#]*)/) || [])[1]; if (!to || /\.\w+$/.test(to)) continue;
    const before = h.slice(0, m.index), nav = before.lastIndexOf("<nav") > before.lastIndexOf("</nav>") ? before.slice(before.lastIndexOf("<nav"), before.lastIndexOf("<nav") + 200) : "";
    const zone = /Related topic guides/.test(nav) ? "topic" : /readcrumb/.test(nav) ? "breadcrumb" : m.index > foot ? "footer" : m.index > a0 && m.index < a1 ? "text" : "menu";
    links.push({ from, to, zone, anchor: text(m[2]) || (m[1].match(/aria-label="([^"]*)/) || [])[1] || "" });
  }
}
const bad = [], fail = (x) => bad.push(x), P = Object.keys(pages), content = links.filter((l) => l.zone === "text" || l.zone === "topic");
const kw = {};
for (const p of P) if (!LEGAL.includes(p)) {
  const k = MAP[p]; if (!k) { fail(`no main keyword: ${p}`); continue; }
  if (kw[k]) fail(`same keyword "${k}": ${p} and ${kw[k]}`); kw[k] = p;
  const head = (text((pages[p].match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]) + " " + text((pages[p].match(/<h1[\s\S]*?<\/h1>/) || [])[0])).toLowerCase();
  const miss = k.split(" ").filter((w) => !["for", "by", "do", "to", "a", "of", "from"].includes(w) && !head.includes(w)); if (miss.length) fail(`title and H1 miss "${miss.join(" ")}": ${p}`);
}
const titles = {}; for (const p of P) { const t = text(pages[p].match(/<title[^>]*>([\s\S]*?)<\/title>/)[1]); if (titles[t]) fail(`same title: ${p}, ${titles[t]}`); titles[t] = p; }
for (const l of links) if (!pages[l.to]) fail(`link to a redirect or missing page: ${l.from} -> ${l.to} "${l.anchor}"`);
for (const l of content) if (/^(click here|here|read more|learn more|more|view our services|this page|link)\W*$/i.test(l.anchor) || !l.anchor) fail(`empty anchor text: ${l.from} -> ${l.to} "${l.anchor}"`);
for (const l of content) if (l.from === l.to) fail(`links to itself: ${l.from} "${l.anchor}"`);
const byA = {}; for (const l of content) (byA[l.anchor.toLowerCase()] ??= new Set()).add(l.to);
for (const [a, s] of Object.entries(byA)) if (s.size > 1) fail(`one anchor, several pages: "${a}" -> ${[...s].join(", ")}`);
const rows = [];
for (const p of P) if (!LEGAL.includes(p)) {
  const inn = content.filter((l) => l.to === p && l.from !== p), src = new Set(inn.map((l) => l.from)).size, t = inn.filter((l) => l.zone === "text"), c = {};
  t.forEach((l) => (c[l.anchor.toLowerCase()] = (c[l.anchor.toLowerCase()] || 0) + 1));
  const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0] || ["", 0], share = t.length ? top[1] / t.length : 0;
  if (src < 3) fail(`only ${src} pages link to ${p}`);
  if (new Set(t.map((l) => l.from)).size < 2) fail(`fewer than 2 links from texts to ${p}`);
  if (t.length >= 10 && share > 0.6 && !["/blog", "/about"].includes(p)) /* back link and byline of each article */ fail(`one anchor makes up ${Math.round(share * 100)}% of ${t.length} text links: ${p} "${top[0]}"`);
  rows.push([p, MAP[p], src, t.length, Object.keys(c).length, `${top[0]} (${Math.round(share * 100)}%)`]);
}
const HUBS = { "/services": /^\/services\//, "/solutions": /^\/solutions\//, "/who-we-serve": /^\/who-we-serve\//, "/blog": /^\/blog\// };
const body = new Set(links.filter((l) => l.zone !== "menu" && l.zone !== "footer").map((l) => `${l.from}>${l.to}`)), hubs = [];
for (const [hub, re] of Object.entries(HUBS)) { const sp = P.filter((p) => re.test(p)); for (const s of sp) { if (!body.has(`${hub}>${s}`)) fail(`hub ${hub} does not link to ${s}`); if (!body.has(`${s}>${hub}`)) fail(`${s} does not link to its hub ${hub}`); } hubs.push([hub, sp.length]); }
mkdirSync("docs", { recursive: true });
writeFileSync("docs/internal-links.md", `# Keywords, hubs and internal links\n\nWritten by \`npm run links\` from the built pages. Do not edit by hand.\n\n${P.length} pages, ${links.length} internal links, of these ${content.length} in texts and topic blocks. Broken rules: ${bad.length}.\n\n## Hubs\n\n| Hub | Pages below it, linked both ways |\n|---|---|\n${hubs.map((h) => `| ${h.join(" | ")} |`).join("\n")}\n\n## One main keyword per page\n\n| Page | Main keyword | Pages linking to it | Links from texts | Different anchor texts | Most used anchor |\n|---|---|---|---|---|---|\n${rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}\n`);
console.log(bad.join("\n")); console.log(`\n${P.length} pages, ${links.length} internal links, ${bad.length} broken rules`);
process.exit(bad.length ? 1 : 0);
