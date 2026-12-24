// Finds a company's logo from the link or the company name, and trims any picture to a small logo.
// Used by app.js for the Opportunities items. The logo is saved inside the item itself, so the picture never depends on another site.
(() => {
"use strict";
const get = (u, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 9000); return fetch(u, { signal: c.signal }).finally(() => clearTimeout(t)); };
const host = u => { try { return new URL(/^https?:\/\//i.test(u) ? u : "https://" + u).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } };
const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/\b(ltd|inc|llc|gmbh|corp|co|plc|limited|company)\b\.?/g, "").replace(/[^\p{L}\p{N}]/gu, "");
// Sites that host other companies' posts: their own logo would be the wrong one.
const SHARED = /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|fb\.me|instagram\.com|x\.com|twitter\.com|t\.co|youtube\.com|youtu\.be|whatsapp\.com|t\.me|luma\.com|lu\.ma|meetup\.com|eventbrite\.[a-z.]+|google\.com|forms\.gle|goo\.gl|bit\.ly|tinyurl\.com|scienceabroad\.org\.il|alljobs\.co\.il|drushim\.co\.il|jobmaster\.co\.il|indeed\.com|glassdoor\.[a-z.]+|comeet\.(com|co)|greenhouse\.io|lever\.co|ashbyhq\.com|myworkdayjobs\.com|smartrecruiters\.com|breezy\.hr|bamboohr\.com|workable\.com|notion\.(site|so)|medium\.com|substack\.com|qualtrics\.com|typeform\.com|jotform\.com|tally\.so|airtable\.com|monday\.com|github\.io|wixsite\.com|canva\.(com|site)|linktr\.ee|office\.com|sharepoint\.com|dropbox\.com)$/;
const words = s => decodeURIComponent(s || "").replace(/[-_+]+/g, " ").trim();
// Job sites that carry the company in the address, e.g. jobs.lever.co/acme
function fromAddress(u) { try { const x = new URL(u), h = x.hostname.toLowerCase(), p = x.pathname.split("/").filter(Boolean);
  if (/(greenhouse\.io|lever\.co|ashbyhq\.com|workable\.com|smartrecruiters\.com)$/.test(h) && p[0]) return words(p[0]);
  if (/comeet\.(com|co)$/.test(h) && p[0] === "jobs" && p[1]) return words(p[1]);
  if (/(myworkdayjobs\.com|breezy\.hr|bamboohr\.com)$/.test(h)) return words(h.split(".")[0]);
  if (/linkedin\.com$/.test(h) && /^(company|school)$/.test(p[0]) && p[1]) return words(p[1]); } catch { } return ""; }
// "System Engineer at Eitan Medical — Netanya | LinkedIn Jobs" → "Eitan Medical"
function fromTitle(t) { t = String(t || "").replace(/\s*\|\s*LinkedIn.*$/i, "").replace(/\s+/g, " ").trim(); let m;
  if ((m = /^(.{2,60}?) (?:is )?hiring\b/i.exec(t)) && !/^(we|we're|we’re|now|who|#)/i.test(m[1])) return m[1].trim();
  if ((m = /\bat ([\p{Lu}\p{N}][^|–—,(]{1,50}?)(?=\s*(?:$|[|–—,(]| - | in ))/u.exec(t))) return m[1].trim(); return ""; }

// "Alagene - Lab technician": a part of the title that is a company on our map
async function inTitle(t) { const ours = await ourMap(); for (const p of String(t || "").split(/\s*[|–—:·]\s*|\s-\s/)) { const q = norm(p); if (q.length >= 4 && p.length <= 40 && ours.some(c => c.n === q || (c.n.length >= 5 && q.startsWith(c.n) && q.length <= c.n.length + 14))) return p.trim(); } return ""; }

let mapP = null;   // the companies on our own ecosystem map: names and websites we already checked
const ourMap = () => mapP || (mapP = get("israel-biotech.json").then(r => r.json()).then(d => d.companies.map(c => ({ n: norm(c.name), name: c.name, url: c.url || "" }))).catch(() => { mapP = null; return []; }));
async function siteOf(name) { const q = norm(name); if (q.length < 2) return null;
  const ours = (await ourMap()).filter(c => c.url); const a = ours.find(c => c.n === q) || (q.length >= 4 && ours.find(c => c.n.startsWith(q) || (c.n.length >= 5 && q.startsWith(c.n)))); if (a) return { name, domain: host(a.url) };
  try { const l = await get("https://autocomplete.clearbit.com/v1/companies/suggest?query=" + encodeURIComponent(name.replace(/[\s,]+(ltd|inc|llc|gmbh|corp|plc|limited)\.?\s*$/i, "").trim())).then(r => r.json()); const b = l.filter(x => norm(x.name) === q); const c = b.find(x => /\.il$/.test(x.domain)) || b[0]; if (c) return { name, domain: c.domain }; } catch { }
  return null; }

// Website → proper company name ("eitanmedical.com" → "Eitan Medical")
async function nameOf(domain) { const a = (await ourMap()).find(c => c.url && host(c.url) === domain); if (a) return a.name;
  try { const l = await get("https://autocomplete.clearbit.com/v1/companies/suggest?query=" + encodeURIComponent(domain)).then(r => r.json()); const b = l.find(x => x.domain === domain); if (b && !/^home/i.test(b.name)) return b.name; } catch { } return ""; }

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("not a picture")); i.src = src; });
// Any picture → the same picture, only without the empty edges around it and small enough to save (320 px at most).
async function tidy(blob) { const u = URL.createObjectURL(blob);
  try { const im = await load(u), M = 320, w0 = im.naturalWidth || 256, h0 = im.naturalHeight || 256, vector = /svg/.test(blob.type || ""), k = vector ? M / Math.max(w0, h0) : Math.min(1, 1200 / Math.max(w0, h0)); const w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k));
    const a = document.createElement("canvas"); a.width = w; a.height = h; const g = a.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data;
    const at = (x, y) => (y * w + x) * 4, cs = [at(0, 0), at(w - 1, 0), at(0, h - 1), at(w - 1, h - 1)], near = (p, q) => Math.abs(d[p] - d[q]) + Math.abs(d[p + 1] - d[q + 1]) + Math.abs(d[p + 2] - d[q + 2]) < 30;
    const white = cs.every(c => d[c + 3] > 200 && d[c] + d[c + 1] + d[c + 2] > 735), empty = p => d[p + 3] < 16 || (white && near(p, cs[0]));   // edges to trim: see-through or white
    let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0, light = 0, clear = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = at(x, y); if (d[p + 3] < 200) clear++; if (empty(p)) continue; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; n++; if (d[p] > 235 && d[p + 1] > 235 && d[p + 2] > 235) light++; } if (!n) throw new Error("empty picture");
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1, s = Math.min(1, M / Math.max(cw, ch)), onDark = clear && light / n > .97, pad = onDark ? Math.round(Math.max(cw, ch) * s * .14) : 0;   // a white logo made for dark pages gets a dark background, or nobody would see it
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(cw * s)) + pad * 2; c.height = Math.max(1, Math.round(ch * s)) + pad * 2; const o = c.getContext("2d"); o.imageSmoothingQuality = "high"; if (onDark) { o.fillStyle = "#10223B"; o.fillRect(0, 0, c.width, c.height); }
    o.drawImage(a, x0, y0, cw, ch, pad, pad, c.width - pad * 2, c.height - pad * 2); let out = c.toDataURL("image/png"); if (out.length > 90000 && !clear) out = c.toDataURL("image/jpeg", .88);
    return { logo: out, ratio: +(c.width / c.height).toFixed(3), size: Math.max(cw, ch) };
  } finally { URL.revokeObjectURL(u); } }
// Any picture → a square picture that looks right inside a circle. Used for the logos the site finds.
async function badge(blob) { const u = URL.createObjectURL(blob);
  try { const im = await load(u), S = 192, w = im.naturalWidth || S, h = im.naturalHeight || S; const c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high";
    const put = k => { const s = Math.min(S / w, S / h) * k; g.drawImage(im, (S - w * s) / 2, (S - h * s) / 2, w * s, h * s); };
    put(1); const d = g.getImageData(0, 0, S, S).data; let n = 0, light = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { n++; if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) light++; } if (!n) throw new Error("empty picture");
    const at = (x, y) => (y * S + x) * 4, cor = [at(3, 3), at(S - 4, 3), at(3, S - 4), at(S - 4, S - 4)], solid = cor.every(i => d[i + 3] > 200), tinted = solid && cor.every(i => d[i] + d[i + 1] + d[i + 2] < 720);
    g.clearRect(0, 0, S, S); g.fillStyle = !solid && light / n > .97 ? "#10223B" : tinted ? `rgb(${d[cor[0]]},${d[cor[0] + 1]},${d[cor[0] + 2]})` : "#fff"; g.fillRect(0, 0, S, S); put(tinted ? .86 : .72);
    return { logo: c.toDataURL("image/png"), size: Math.min(w, h) };
  } finally { URL.revokeObjectURL(u); } }
// Switch a saved logo between "in a circle" and "as it is".
const blobOf = async src => (await fetch(src)).blob();
const toPlain = async src => tidy(await blobOf(src)), toCircle = async src => badge(await blobOf(src));
const viaProxy = u => "https://wsrv.nl/?w=256&h=256&fit=inside&we&output=png&url=" + encodeURIComponent(u);   // lets the browser read pictures from other sites
async function picture(u) { try { const r = await get(viaProxy(u)); return r.ok ? await badge(await r.blob()) : null; } catch { return null; } }
async function logoOf(domain) { const a = await picture(`https://www.google.com/s2/favicons?domain=${domain}&sz=128`); if (a && a.size >= 48) return a;
  let b = null; try { const r = await get(`https://unavatar.io/${domain}?fallback=false`); if (r.ok) b = await badge(await r.blob()); } catch { }
  const best = [a, b].filter(Boolean).sort((x, y) => y.size - x.size)[0]; return best || null; }

const metaCache = {};
const meta = url => metaCache[url] || (metaCache[url] = get("https://api.microlink.io/?url=" + encodeURIComponent(url), 15000).then(r => r.json()).then(j => j.status === "success" ? j.data : null).catch(() => { delete metaCache[url]; return null; }));

// What we know → {company, logo, from}. Tries the company's website, then its name, then the link. Only takes exact matches, never a lucky guess.
async function find({ site, company, title, url }) {
  const done = async (domain, name) => { const p = domain ? await logoOf(domain) : null; return p ? { company: name || company || "", logo: p.logo, from: domain } : null; };
  if (site && host(site)) return await done(host(site)) || { company: company || "", logo: "", from: "" };
  if (company) { const s = await siteOf(company); const r = s && await done(s.domain); if (r) return r; }
  const link = /^https?:\/\//i.test(url || "") ? url : ""; let guess = company || fromTitle(title) || await inTitle(title) || (link && fromAddress(link)) || "";
  // When the team typed a company, another name found in the link or title must not replace it.
  const tryName = async n => { if (!n || company) return null; const s = await siteOf(n); return s && done(s.domain, n); };
  let r = await tryName(guess); if (r) return r;
  const own = async (u, d) => { const h = host(u); if (!h || SHARED.test(h)) return null; let n = company || await nameOf(h); if (!n) { const base = h.split(".").slice(-3).find(x => x.length > 3) || h.split(".")[0]; const p = d && [d.publisher, ...String(d.title || "").split(/\s*[|–—:]\s*|\s-\s/)].find(x => x && x.length < 40 && norm(x).includes(norm(base)) && !/\.[a-z]{2,}$/i.test(x)); n = p || base[0].toUpperCase() + base.slice(1); } return done(h, n); };
  if (link) { const d = await meta(link);
    r = await own(d && d.url || link, d); if (r) return r;
    if (d) { for (const n of [fromTitle(d.title), await inTitle(d.title), d.author, fromAddress(d.url || "")]) { r = await tryName(n); if (r) return r; } guess = guess || fromTitle(d.title);
      const i = d.image; if (i && i.url && i.width && i.width <= 600 && Math.abs(i.width / i.height - 1) < .25 && !/licdn\.com/.test(i.url)) { const p = await picture(i.url); if (p) return { company: guess, logo: p.logo, from: host(link) }; } } }
  return { company: guess, logo: "", from: "" };
}
window.__logos = { find, tidy, toPlain, toCircle, fromTitle, meta };
})();
