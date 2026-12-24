// Nucleate Technion · Newsletter flyer.
// Turns the issue into one PNG image (A4, or longer when there is a lot of text). The links go in the WhatsApp message sent with it.
// Layout: events lead in a highlighted panel; the other sections are listed in columns below, items as rows under each heading.
// app.js builds the data; this file draws it and exports it. The image library loads only when someone exports.
(() => {
"use strict";
const W = 900, H = Math.round(900*297/210);   // A4 portrait, in CSS px
const LIBS = { img: "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js" };
const LOGO = "data:image/png;base64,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";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

// One accent colour; everything else is ink and greys.
const CSS = `
.nlf{--ink:#14181F;--mut:#5F6B78;--soft:#8A95A1;--line:#E3E7EC;--navy:#10223B;--paper:#FFFFFF;--tint:#F4F6F9;--c:#0C8C7E;--cs:#E3F3F0;
  width:${W}px;height:${H}px;display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;background:var(--paper);color:var(--ink);
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif;line-height:1.25;-webkit-font-smoothing:antialiased;text-align:start}
.nlf *{box-sizing:border-box;margin:0;text-align:inherit;float:none;max-width:none}
.nlf div,.nlf a,.nlf span{border:0;box-shadow:none;background:none;min-height:0}
.nlf a{text-decoration:none;color:inherit}
.nlf .f-hd{flex:none;display:flex;align-items:center;gap:18px;padding:20px 40px 18px;background:var(--navy);color:#EAF2FA}
.nlf .f-logo{width:58px;height:auto;display:block}
.nlf .f-name{display:flex;align-items:baseline;gap:14px;white-space:nowrap}
.nlf .f-h1{font-size:46px;font-weight:800;letter-spacing:-.03em;line-height:1}
.nlf .f-org{font-size:30px;font-weight:400;letter-spacing:-.02em;color:#8FA6BE;line-height:1}
.nlf .f-iss{margin-inline-start:auto;text-align:end}
.nlf .f-iss b{display:inline-block;font-size:20px;font-weight:800;background:#F2735E;color:#fff;border-radius:999px;padding:6px 14px}
.nlf .f-iss span{display:block;font-size:16px;color:#B9CADB;margin-top:6px}
.nlf .f-bd{flex:1;min-height:0;overflow:hidden;position:relative}
.nlf .f-bdi{padding:20px 40px 8px;transform-origin:0 0}
.nlf[dir=rtl] .f-bdi{transform-origin:100% 0}
.nlf .f-feat{background:#EEF5F4;border-radius:18px;padding:18px 22px 8px;margin-bottom:18px}
.nlf .f-fcols{display:flex;gap:28px;align-items:flex-start}
.nlf .f-rest{display:flex;gap:34px;align-items:flex-start}
.nlf .f-col{flex:1 1 0;min-width:0}
.nlf .f-start{padding-top:16px}
.nlf .f-col>.f-start:first-child{padding-top:0}
.nlf .f-sh{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.nlf .f-sh .f-tt{background:var(--c);color:#fff;font-size:15px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:7px 14px;border-radius:8px}
.nlf[dir=rtl] .f-sh .f-tt{letter-spacing:0;font-size:17px}
.nlf .f-sh .f-rule{flex:1;height:2px;background:var(--c);opacity:.35}
.nlf .f-feat .f-sh .f-tt{font-size:17px;padding:8px 16px}
.nlf .f-kind{font-size:16px;font-weight:800;color:var(--c);margin:12px 0 2px}
.nlf .f-lvl{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--soft);margin:10px 0 2px}
.nlf .f-ti{font-weight:700;overflow-wrap:anywhere;unicode-bidi:plaintext;text-align:start}
.nlf .f-ds{color:var(--mut);unicode-bidi:plaintext;text-align:start;margin-top:5px}
.nlf .f-mt{color:var(--mut);text-align:start;margin-top:5px}
.nlf .f-date{flex:none;width:74px;text-align:center;border-radius:10px;padding:8px 0 7px;background:var(--c);color:#fff}
.nlf .f-date b{display:block;font-size:30px;font-weight:800;line-height:1}
.nlf .f-date span{display:block;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-top:3px}
.nlf .f-date.f-none{background:var(--cs);color:var(--c)}
.nlf .f-wk{display:block;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--c);margin-bottom:4px}
.nlf .f-ev{display:flex;gap:20px;align-items:flex-start;padding:14px 0}
.nlf .f-ev .f-ti{font-size:24px}
.nlf .f-ev .f-ds{font-size:17px;line-height:1.38}
.nlf .f-ev .f-mt{font-size:16px}
.nlf .f-ev .f-x{flex:1;min-width:0}
.nlf .f-it{display:block;padding:10px 0}
.nlf .f-it .f-ti{font-size:18px}
.nlf .f-who{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}
.nlf .f-who .f-x{flex:1 1 130px;min-width:0}
.nlf .f-lg{flex:none;display:block;max-width:100%;object-fit:contain}
.nlf .f-lg.f-rd{border-radius:50%;object-fit:cover;aspect-ratio:1;background:var(--cs);border:1px solid var(--line)}
.nlf b.f-rd{display:flex;align-items:center;justify-content:center;width:42px;font-size:19px;font-weight:800;color:var(--c);text-transform:uppercase}
.nlf .f-co{font-size:15px;font-weight:700;color:var(--c);text-align:start}
.nlf .f-it .f-ds{font-size:15px;line-height:1.35;margin-top:3px}
.nlf .f-it .f-mt{font-size:14.5px;margin-top:3px}
.nlf.t-list .f-blk:not(.f-start) .f-ev{border-top:1px solid #D3E4E1}
.nlf.t-list .f-blk:not(.f-start) .f-it{border-top:1px solid var(--line)}
.nlf .f-ft{flex:none;display:flex;align-items:center;gap:16px;padding:14px 40px;background:var(--navy);color:#EAF2FA}
.nlf .f-ft .f-q{font-size:19px;font-weight:700;color:#fff}
.nlf .f-ft .f-org2{margin-inline-start:auto;font-size:16px;color:#8FA6BE}
.nlf-scroll{max-height:72vh;overflow:auto;border-radius:14px;border:1px solid var(--line,#D8E0E8);background:#fff}
.nlf-prev{position:relative;overflow:hidden}
.nlf-prev>.nlf{transform-origin:0 0;position:absolute;left:0;top:0;pointer-events:none}
`;
function injectCss(){ if(document.getElementById("nlf-css")) return; const s=document.createElement("style"); s.id="nlf-css"; s.textContent=CSS; document.head.append(s); }

// d = {lang:"en"|"he", ui:{labels}, title, issue, date, featured:[keys], sections:[{key,title,groups:[{kind,label,items}]}]}
// item = {title, desc, when, where, deadline, tags:[], day, mon}
// One colour per section (from the first design). Items stay neutral; the colour marks headings, dates and links.
const SEC_C = {soon:["#D9503B","#FBE7E3"], events:["#0C8C7E","#E3F3F0"], opps:["#5B5BD6","#E9E9FB"], science:["#2F7BC0","#E3EFF9"], resources:["#8A5CC2","#F0E8F8"]};
function html(d){
  const feat=new Set(d.featured||["soon","events"]); const U=d.ui||{}; const rtl=d.lang==="he";
  const meta = (i,withDate) => [withDate&&i.when, i.where, i.deadline, ...(i.tags||[])].filter(Boolean).map(esc).join("  ·  ");
  const link = (i,inner,cls) => `<div class="${cls}">${inner}</div>`;
  const ev = (i,soon) => link(i, `<div class="f-date${i.day?"":" f-none"}"><b>${esc(i.day||"–")}</b><span>${esc(i.mon||"")}</span></div><div class="f-x">${soon?`<div class="f-wk">${esc(U.thisWeek||"This week")}</div>`:""}<div class="f-ti" dir="auto">${esc(i.title)}</div>${i.desc?`<div class="f-ds" dir="auto">${esc(i.desc)}</div>`:""}${meta(i,false)?`<div class="f-mt" dir="auto">${meta(i,false)}</div>`:""}</div>`, "f-ev");
  // The company's logo next to its name (or next to the title, when the title already says the name).
  // Logos the site found sit in a circle. Logos the team uploaded (they have logoR, the shape of the picture) are shown as they are, up to 88 × 46. i.logoS makes one bigger or smaller. A very big one moves the text under it.
  const who = i => { const ti=`<div class="f-ti" dir="auto">${esc(i.title)}</div>`; if(!i.logo&&!i.company) return ti; const said=!i.company||i.title.toLowerCase().includes(i.company.toLowerCase());
    const heb=/^[^A-Za-z\u0590-\u05FF]*[\u0590-\u05FF]/.test(i.title);   // logo and name follow the title's side
    const r=+i.logoR||0, w=Math.round((r?Math.min(88,46*r):42)*(+i.logoS||1)); const img=/^data:image\//.test(i.logo||"")?`<img class="f-lg${r?"":" f-rd"}" src="${esc(i.logo)}" alt="" style="width:${w}px${r?`;aspect-ratio:${r}`:""}">`:`<b class="f-lg f-rd">${esc([...i.company.trim()][0]||"")}</b>`;
    return `<div class="f-who" dir="${heb?"rtl":"ltr"}">${img}<div class="f-x">${said?"":`<div class="f-co">${esc(i.company)}</div>`}${ti}</div></div>`; };
  const it = i => { const m=meta(i,true); return link(i, `${who(i)}${i.desc?`<div class="f-ds" dir="auto">${esc(i.desc)}</div>`:""}${m?`<div class="f-mt" dir="auto">${m}</div>`:""}`, "f-it"); };
  // Each item is a block; headings travel with the first item under them, so a heading never ends up alone at the bottom of a column.
  const blocks = s => { let head=`<div class="f-sh"><span class="f-tt">${esc(s.title)}</span><span class="f-rule"></span></div>`; let out=""; let first=true; const big=feat.has(s.key); const sc=SEC_C[s.key]||SEC_C.events;
    s.groups.forEach(g=>{ head+=(g.kind?`<div class="f-kind">${esc(g.kind)}</div>`:"")+(g.label?`<div class="f-lvl">${esc(g.label)}</div>`:"");
      g.items.forEach((i,ix)=>{ out+=`<div class="f-blk${first?" f-start":""}" style="--c:${sc[0]};--cs:${sc[1]}">${ix===0?head:""}${big?ev(i,s.key==="soon"):it(i)}</div>`; first=false; }); head=""; });
    return out; };
  const live = d.sections.filter(s=>s.groups.some(g=>g.items.length));
  const top = live.filter(s=>feat.has(s.key)).map(blocks).join(""), rest = live.filter(s=>!feat.has(s.key)).map(blocks).join("");
  return `<div class="nlf t-list" dir="${rtl?"rtl":"ltr"}" lang="${rtl?"he":"en"}"${d.zoom?` data-zoom="${+d.zoom}"`:""}>
    <div class="f-hd"><img class="f-logo" src="${LOGO}" alt="Nucleate"><div class="f-name"><span class="f-h1">${esc(d.title||"Nucletter")}</span><span class="f-org">${esc(U.org||"Nucleate Technion")}</span></div><div class="f-iss"><b>${esc(U.issue||"Issue")} #${esc(d.issue)}</b>${d.date?`<span>${esc(d.date)}</span>`:""}</div></div>
    <div class="f-bd"><div class="f-bdi">${top?`<div class="f-feat"><div class="f-fcols"><div class="f-col">${top}</div></div></div>`:""}<div class="f-rest"><div class="f-col">${rest}</div></div>${top||rest?"":`<div class="f-mt">${esc(U.empty||"Nothing in this issue yet.")}</div>`}</div></div>
    <div class="f-ft"><span class="f-q">${esc(U.foot||"All the links are in the message 👇")}</span><span class="f-org2">${esc(U.org||"Nucleate Technion")}</span></div></div>`;
}

const PADX=80, GAP=34;
// Put blocks into k equal columns, filled top to bottom in reading order, as evenly as possible.
function pack(cont, blocks, k){ if(!cont) return;
  const put=groups=>{ cont.innerHTML=""; for(let c=0;c<Math.max(k,groups.length);c++){ const col=document.createElement("div"); col.className="f-col"; (groups[c]||[]).forEach(b=>col.append(b)); cont.append(col); } };
  put([blocks]); if(k<=1||blocks.length<2) return; const h=blocks.map(b=>b.offsetHeight);
  const split=cap=>{ const g=[[]]; let used=0; blocks.forEach((b,i)=>{ if(used+h[i]>cap&&g[g.length-1].length){ g.push([]); used=0; } g[g.length-1].push(b); used+=h[i]; }); return g; };
  let lo=Math.max(...h), hi=h.reduce((a,b)=>a+b,0); while(hi-lo>2){ const m=(lo+hi)/2; split(m).length<=k? hi=m : lo=m; }
  put(split(hi)); }
// Choose the text size. Automatic: as big as fits, up to MAX. When a page of A4 can't hold the text at a comfortable size (GOOD),
// the page grows up to the shape of a phone screen (TALL); only after that does the text start to shrink.
// Set by hand (+ and − above the picture): exactly that size, and the page gets as long as it needs to be.
const MAX=1.5, GOOD=1.25, TALL=Math.round(W*16/9);
function layout(nlf){ const bd=nlf.querySelector(".f-bd"), bi=nlf.querySelector(".f-bdi"), fc=nlf.querySelector(".f-fcols"), rest=nlf.querySelector(".f-rest"); if(!bd||!bi) return;
  const fb=fc?[...fc.querySelectorAll(".f-blk")]:[], rb=rest?[...rest.querySelectorAll(".f-blk")]:[];
  nlf.style.height=""; bi.style.transform=""; const a4=bd.clientHeight, tall=a4+TALL-H;
  const setups=[]; for(const k of fb.length>=3?[1,2]:[1]) for(let n=1;n<=Math.max(1,Math.min(5,rb.length));n++) setups.push([k,n]);
  const wide=(k,n,m)=>{ const w=W/m-PADX; return (n===1||(w-(n-1)*GAP)/n>=235)&&(k===1||(w-72)/2>=330); };   // columns wide enough to read
  const apply=(k,n,m)=>{ bi.style.width=W/m+"px"; pack(fc,fb,k); pack(rest,rb,n); return bi.offsetHeight*m; };
  const biggest=(room,max)=>{ let best=null; for(const [k,n] of setups){ const ok=m=>wide(k,n,m)&&apply(k,n,m)<=room; if(best&&best.m>=max) break;
      let lo=best?best.m*1.04:.1, hi=max; if(lo>=hi||!ok(lo)) continue; if(ok(hi)){ best={k,n,m:hi}; continue; }
      for(let i=0;i<8;i++){ const m=(lo+hi)/2; ok(m)? lo=m : hi=m; } best={k,n,m:lo}; } return best||{k:1,n:1,m:.1}; };
  let b; const zoom=+nlf.dataset.zoom||0;
  if(zoom){ let least=Infinity; for(const [k,n] of setups){ if(!wide(k,n,zoom)) continue; const h=apply(k,n,zoom); if(h<least*.96){ least=h; b={k,n,m:zoom}; } } b=b||{k:1,n:1,m:zoom}; }
  else { b=biggest(a4,MAX); if(b.m<GOOD){ const t=biggest(tall,GOOD); if(t.m>b.m*1.03) b=t; } }
  const need=apply(b.k,b.n,b.m); if(need>a4) nlf.style.height=Math.ceil(H+need-a4)+"px";
  bi.style.transform=`scale(${b.m})`; nlf.dataset.scale=b.m.toFixed(3); }

// Scale a preview box (.nlf-prev holding a .nlf) to the width it has.
function fit(box){ if(!box) return; const f=box.querySelector(".nlf"); if(!f) return; layout(f); const s=box.clientWidth/W; f.style.transform=`scale(${s})`; box.style.height=Math.ceil(f.offsetHeight*s)+"px";
  if(box.id!=="flyerPrev") return; const m=+f.dataset.scale, hand=+f.dataset.zoom>0, $=id=>document.getElementById(id);
  const z=$("flyerZoom"); if(z) z.textContent=Math.round(m*100)+"%"; const au=$("flyerAuto"); if(au) au.setAttribute("aria-pressed",String(!hand));
  const h=$("flyerHint"); if(h){ const t=f.offsetHeight>W*2.2?"This picture is very long, so WhatsApp may show it small. Tap − for smaller text, or shorten some blurbs." : m<.9?"There's a lot of text, so the letters are small. Tap + for bigger letters (the picture gets longer), or tap Edit on an item and shorten its blurb." : ""; h.textContent=t; h.hidden=!t; } }
function fitAll(){ document.querySelectorAll(".nlf-prev").forEach(fit); }
window.addEventListener("resize", ()=>requestAnimationFrame(fitAll));

const loaded = {};
function load(src){ return loaded[src] || (loaded[src] = new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=src; s.async=true; s.onload=ok; s.onerror=()=>{ delete loaded[src]; s.remove(); no(new Error("Couldn't load the flyer tools. Check your connection and try again.")); }; document.head.append(s); })); }

// Draw the flyer off-screen at full size, then capture it as an image.
async function capture(d){
  injectCss(); await load(LIBS.img);
  const host=document.createElement("div"); host.setAttribute("aria-hidden","true");
  host.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;pointer-events:none`;
  host.innerHTML=html(d); document.body.append(host);
  try{
    const node=host.firstElementChild; if(document.fonts&&document.fonts.ready) await document.fonts.ready;
    layout(node);
    // 2x = 1800 x 2546 px: sharp on phones; send it in WhatsApp as HD so it isn't compressed.
    return await window.htmlToImage.toCanvas(node,{pixelRatio:2,backgroundColor:"#FFFFFF",skipFonts:true,width:W,height:node.offsetHeight});
  } finally { host.remove(); }
}
const fileName = d => `nucletter-${String(d.issue).replace(/[^\w-]/g,"")||"issue"}.png`;
async function pngBlob(d){
  const canvas=await capture(d);
  const b=await new Promise(ok=>canvas.toBlob(ok,"image/png"));
  return new File([b],fileName(d),{type:"image/png"});
}
function download(file){ const a=document.createElement("a"); a.href=URL.createObjectURL(file); a.download=file.name; document.body.append(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }
const canShareFiles = () => { try{ return !!(navigator.canShare&&navigator.canShare({files:[new File(["x"],"x.png",{type:"image/png"})]})); }catch{ return false; } };

injectCss();
window.__flyer = {html, fit, fitAll, pngBlob, download, canShareFiles, injectCss};
})();
