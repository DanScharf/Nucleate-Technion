// The spinning DNA in the hero. It runs across the whole width and fades behind the title, so it continues on both sides of it.
(() => {
  const cvs = [...document.querySelectorAll("canvas.dna")], reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now();
  const BEHIND = .07, FADE = 90;   // how visible the DNA is behind the text, and how many pixels it takes to fade
  // where the text is, in canvas pixels
  function gap(cv, W) {
    const box = cv.parentElement.querySelector(".in"); if (!box) return null; const c = cv.getBoundingClientRect(), rg = document.createRange(); let l = Infinity, r = -Infinity;
    [...box.children].forEach(el => { rg.selectNodeContents(el); const b = rg.getBoundingClientRect(); if (b.width) { l = Math.min(l, b.left - c.left); r = Math.max(r, b.right - c.left); } });
    if (l > r) return null; return document.documentElement.dir === "rtl" ? [W - r, W - l] : [l, r];   // Hebrew: the canvas is mirrored
  }
  function draw(cv, t) {
    const b = cv.getBoundingClientRect(), W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); if (!W || b.bottom < 0) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv._g = undefined; }
    if (cv._g === undefined || cv._n++ > 30) { cv._g = gap(cv, W); cv._n = 0; }
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const cs = getComputedStyle(cv), A = cs.getPropertyValue("--helix-a").trim(), B = cs.getPropertyValue("--helix-b").trim(), R = cs.getPropertyValue("--helix-rung").trim();
    const narrow = W < 900, cy = narrow ? Math.min(H * .17, 95) : H * .5, amp = narrow ? 38 : Math.min(H * .3, 90), k = Math.PI * 2 / (narrow ? 210 : 280), tilt = narrow ? 0 : -.05;
    const show = x => { if (narrow || !cv._g) return 1; const d = Math.max(cv._g[0] - 16 - x, x - cv._g[1] - 16) / FADE; const s = Math.max(0, Math.min(1, d)); return BEHIND + (1 - BEHIND) * s * s * (3 - 2 * s); };
    const pts = []; for (let x = -40; x <= W + 40; x += 4) { const ph = k * x + t, y = cy + tilt * (x - W / 2); pts.push({ x, v: show(x), y1: y + amp * Math.sin(ph), y2: y - amp * Math.sin(ph), z1: Math.cos(ph), z2: -Math.cos(ph) }); }
    for (let i = 0; i < pts.length; i += 6) { const p = pts[i]; g.strokeStyle = R; g.globalAlpha = p.v * .5 * (.4 + .6 * Math.abs(Math.sin(k * p.x + t))); g.lineWidth = 2; g.beginPath(); g.moveTo(p.x, p.y1); g.lineTo(p.x, p.y2); g.stroke(); }
    g.lineCap = "round";
    for (const pass of [0, 1]) for (const [key, zk, col] of [["y1", "z1", A], ["y2", "z2", B]]) for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], q = pts[i], front = q[zk] > 0; if ((pass === 1) !== front) continue; g.strokeStyle = col; g.globalAlpha = q.v * (front ? 1 : .35); g.lineWidth = front ? 5 : 3.5; if (q.v < 1) g.lineCap = "butt"; else g.lineCap = "round"; g.beginPath(); g.moveTo(a.x, a[key]); g.lineTo(q.x, q[key]); g.stroke(); }
    for (let i = 0; i < pts.length; i += 6) { const p = pts[i]; for (const [y, z, c] of [[p.y1, p.z1, A], [p.y2, p.z2, B]]) { if (z <= .2) continue; g.globalAlpha = p.v; g.fillStyle = c; g.beginPath(); g.arc(p.x, y, 3 + 2 * z, 0, Math.PI * 2); g.fill(); } }
    g.globalAlpha = 1;
  }
  const still = () => cvs.forEach(c => { c._g = undefined; draw(c, 0); });
  function loop(n) { cvs.forEach(c => draw(c, (n - t0) / 1600)); if (!reduce) requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  if (reduce) { addEventListener("resize", still); addEventListener("site-lang", still); if (document.fonts) document.fonts.ready.then(still); } else addEventListener("site-lang", () => cvs.forEach(c => { c._g = undefined; }));
})();
