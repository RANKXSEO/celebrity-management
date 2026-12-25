// Checks the finished HTML in dist/. Exits with an error if something blocking is found.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
const D = "dist", SITE = "https://celebrity-reputation-management.com";
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") && files.push(p); } })(D);
const ht = readFileSync(join(D, ".htaccess"), "utf8");
const redirected = new Set([...ht.matchAll(/^RewriteRule \^([a-z0-9/-]+)\/\?\$ /gm)].map((m) => "/" + m[1]));
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<");
const issues = [], titles = {}, descs = {}, inl = {}, rows = [];
const add = (lvl, p, m) => issues.push([lvl, p, m]);
for (const f of files) {
  const t = readFileSync(f, "utf8"), p = "/" + relative(D, f).replace(/(index)?\.html$/, "");
  if (p === "/404") continue;
  const noindex = /name="robots" content="noindex/.test(t);
  const all = (re) => [...t.matchAll(re)].map((m) => dec(m[1]));
  const title = all(/<title[^>]*>([^<]*)/g), desc = all(/<meta[^>]*name="description" content="([^"]*)"/g), can = all(/rel="canonical" href="([^"]*)"/g), h1 = all(/<h1[^>]*>([\s\S]*?)<\/h1>/g);
  const body = t.slice(t.indexOf('<div id="root">'));
  const words = body.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).length;
  if (title.length !== 1) add("P0", p, `${title.length} titles`);
  if (desc.length !== 1) add("P0", p, `${desc.length} descriptions`);
  if (can.length !== 1 || can[0].replace(/\/$/, "") !== (SITE + p).replace(/\/$/, "")) add("P0", p, `canonical ${can}`);
  const twice = (re) => { const c = {}; for (const m of t.matchAll(re)) c[m[1]] = (c[m[1]] || 0) + 1; return Object.keys(c).filter((k) => c[k] > 1); };
  for (const id of twice(/\sid="([^"]+)"/g)) add("P1", p, `id used twice: ${id}`);
  for (const m of twice(/<meta[^>]*(?:name|property)="(viewport|robots|description|og:title|og:url|og:description|google-site-verification)"/g)) add("P1", p, `meta tag twice: ${m}`);
  if (!h1[0]?.replace(/<[^>]+>/g, "").trim()) add("P0", p, "empty H1");
  // Claims that need proof from the owner
  for (const m of body.replace(/<[^>]+>/g, " ").matchAll(/(we've helped|we have helped|our experience managing|we have run this|hundreds of (celebrity|public figures|times\b)|dozens of public figures|roughly 10x|\b40% of|24\/7|\d+\+ (clients|campaigns|cases))/gi)) if (!/hundreds of times a (week|day)/i.test(m.input.slice(m.index, m.index + 30))) add("P1", p, `claim without proof: ${m[0]}`);
  if (h1.length !== 1) add("P1", p, `${h1.length} H1`);
  if (!noindex) {
    if (/…/.test(title[0] + desc[0])) add("P1", p, "title or description cut off");
    if (p !== "/" && !t.includes('"BreadcrumbList"')) add("P1", p, "no breadcrumb schema");
    if (/\]\((\/|http)/.test(t.replace(/<style[\s\S]*?<\/style>/g, ""))) add("P1", p, "raw markdown link in page or schema");
    (titles[title[0]] ??= []).push(p); (descs[desc[0]] ??= []).push(p);
    if (title[0]?.length > 60) add("P2", p, `title ${title[0].length}: ${title[0]}`);
    if (desc[0]?.length > 160 || desc[0]?.length < 70) add("P2", p, `description ${desc[0]?.length}: ${desc[0]}`);
  }
  if (/<div hidden="" id="S:/.test(t)) add("P1", p, "content appended out of order");
  for (const m of t.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { add("P0", p, "invalid JSON-LD"); } }
  const n = {}; for (const m of t.matchAll(/"@type":"(FAQPage|BreadcrumbList|Article|LocalBusiness)","?/g)) n[m[1]] = (n[m[1]] || 0) + 1;
  for (const k of ["FAQPage", "BreadcrumbList", "Article"]) if (n[k] > 1) add("P1", p, `${n[k]}x ${k}`);
  for (const m of body.matchAll(/<img(?![^>]*\balt[=\s>])[^>]*>/g)) add("P1", p, "image without alt");
  for (const m of body.matchAll(/<a[^>]*href="([^"]*)"/g)) {
    let h = dec(m[1]).replace(SITE, "").split(/[?#]/)[0]; if (!m[1] || m[1] === "#") { add("P2", p, `empty link`); continue; }
    if (!h.startsWith("/")) continue; if (h !== "/") h = h.replace(/\/$/, "");
    if (redirected.has(h)) add("P1", p, `link to redirect ${h}`);
    else if (h !== "/" && !existsSync(join(D, h + ".html")) && !existsSync(join(D, h))) add("P0", p, `broken link ${h}`);
    if (h !== p) (inl[h] ??= new Set()).add(p);
  }
  rows.push([p, words]);
}
for (const [k, v] of Object.entries(titles)) if (v.length > 1) add("P1", v.join(" "), `duplicate title: ${k}`);
for (const [k, v] of Object.entries(descs)) if (v.length > 1) add("P1", v.join(" "), `duplicate description: ${k}`);
for (const [p] of rows) if (p !== "/" && p !== "/thank-you" && (inl[p]?.size || 0) < 2) add("P1", p, `only ${inl[p]?.size || 0} internal links in`);
const uniq = [...new Set(issues.map((i) => i.join(" | ")))].sort();
console.log(uniq.join("\n")); console.log(`\n${rows.length} pages, words min ${Math.min(...rows.map((r) => r[1]))} median ${rows.map((r) => r[1]).sort((a, b) => a - b)[rows.length >> 1]}, P0 ${uniq.filter((x) => x.startsWith("P0")).length}, P1 ${uniq.filter((x) => x.startsWith("P1")).length}, P2 ${uniq.filter((x) => x.startsWith("P2")).length}`);
process.exit(uniq.some((x) => x.startsWith("P0") || x.startsWith("P1")) ? 1 : 0);
