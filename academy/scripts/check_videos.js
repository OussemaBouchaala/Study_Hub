// Playwright snippet (author tool): opens every new video frame, reports texts outside the canvas or overlapping, saves one contact sheet per subject.
async (page) => { const b = await page.context().browser().browserType().launch({ headless: true, channel: "chrome" }); const r = {};
  try { const p = await b.newPage({ viewport: { width: 1640, height: 1000 } });
    for (const s of ["planif","conduite","iot","entrepreneuriat","mobiles","eco","arch","indexation","apprentissage","devops"]) {
      const x = await p.request.get(`http://127.0.0.1:8899/assets/content/${s}/videos.js?` + Date.now()); if (!x.ok()) continue;
      await p.goto("about:blank"); await p.setContent("<body style='margin:8px;font:12px Arial'></body>"); await p.addScriptTag({ content: await x.text() });
      const n = await p.evaluate(() => { const bad = []; let c = 0; for (const [k, v] of Object.entries(SHVideoAdd)) { const h = document.createElement("div"); h.textContent = k + " " + v.title.fr; h.style = "font-weight:700;margin-top:6px"; document.body.append(h); const g = document.createElement("div"); g.style = "display:grid;grid-template-columns:repeat(5,1fr);gap:4px"; document.body.append(g);
          v.frames.forEach((f, i) => { const d = document.createElement("div"); d.innerHTML = f.svg; g.append(d); c++; const o = d.getBoundingClientRect(), z = 800 / o.width, t = [...d.querySelectorAll("text")].map((e) => { const q = e.getBoundingClientRect(); return { s: e.textContent, l: (q.left - o.left) * z, r: (q.right - o.left) * z, t: (q.top - o.top) * z, b: (q.bottom - o.top) * z }; });
            for (const a of t) if (a.l < 2 || a.r > 798 || a.t < 0 || a.b > 450) bad.push(`${k} #${i} outside: ${a.s}`);
            for (let m = 0; m < t.length; m++) for (let j = m + 1; j < t.length; j++) { const a = t[m], e = t[j], w = Math.min(a.r, e.r) - Math.max(a.l, e.l), h = Math.min(a.b, e.b) - Math.max(a.t, e.t); if (w > 4 && h > 9) bad.push(`${k} #${i} overlap: ${a.s} / ${e.s}`); } }); } return { c, bad }; });
      r[s] = n; await p.screenshot({ path: `.playwright-mcp/sheet_${s}.png`, fullPage: true }); } } finally { await b.close(); } return r; }
