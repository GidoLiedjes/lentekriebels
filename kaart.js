// De kaart op de homepage. Elke plek is een gewone link; Billie springt er eerst naartoe.
{
  const doos = document.getElementById("wereld"), [grond, spoor] = doos.querySelectorAll("canvas"), billie = document.getElementById("billie"), plek = document.getElementById("billie-plek");
  const stil = () => document.documentElement.getAttribute("data-rustig") === "aan" || matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W, vorm, hier, tekenaar = 0, onderweg = false;
  const zet = (x, y) => { hier = [x, y]; plek.style.left = x / W.B * 100 + "%"; plek.style.top = y / W.H * 100 + "%"; };
  const steen = (x, y) => { const s = Krijt.nieuw(); s.vorm(s.rond(x, y, 34, 12), Krijt.K[["roze","geel","turq","lila","oranje"][Math.floor(Math.random() * 5)]], { gat:4, dik:4 }); const c = spoor.getContext("2d"), k = spoor.width / W.B; c.save(); c.scale(k, k); Krijt.teken(c, s.st); c.restore(); };
  const zicht = new Promise(ja => new IntersectionObserver((r, o) => { if (r.some(x => x.isIntersecting)) { o.disconnect(); ja(); } }, { rootMargin:"0px 0px -10% 0px" }).observe(doos));
  const bouw = () => {
    const v = innerWidth < 760 ? "hoog" : "breed"; if (v === vorm) return; vorm = v;
    cancelAnimationFrame(tekenaar); W = Krijt.wereld(v); doos.style.aspectRatio = W.B + "/" + W.H;
    const s = Math.min(1.5, Math.max(1, doos.clientWidth * Math.min(devicePixelRatio, 2) / W.B));
    for (const c of [grond, spoor]) { c.width = W.B * s; c.height = W.H * s; }
    const c = grond.getContext("2d"); c.scale(s, s);
    doos.querySelectorAll("[data-plek]").forEach(k => { const [x, y] = W.plaats[k.dataset.plek]; k.style.left = x / W.B * 100 + "%"; k.style.top = (y + 26) / W.H * 100 + "%"; });
    zet(...W.plaats.thuis); steen(...hier);
    if (stil()) { Krijt.teken(c, W.st); return; }
    let i = 0; const per = Math.ceil(W.st.length / 110); // tekent zichzelf in ongeveer twee seconden
    const stap = () => { for (let n = 0; n < per && i < W.st.length; n++) W.st[i++](c); if (i < W.st.length) tekenaar = requestAnimationFrame(stap); };
    zicht.then(() => { if (vorm === v) stap(); });
  };
  const spring = async doel => {
    const van = hier, d = Math.hypot(doel[0] - van[0], doel[1] - van[1]), n = Math.max(2, Math.min(4, Math.round(d / 150)));
    for (let i = 1; i <= n; i++) {
      const x = van[0] + (doel[0] - van[0]) * i / n, y = van[1] + (doel[1] - van[1]) * i / n;
      const a = plek.animate({ left:[plek.style.left, x / W.B * 100 + "%"], top:[plek.style.top, y / W.H * 100 + "%"] }, { duration:270 });
      billie.animate([{ transform:"translate(-50%,-100%) scale(1.06,.9)" }, { transform:"translate(-50%,-145%)", easing:"ease-in" }, { transform:"translate(-50%,-100%) scale(1.07,.9)" }], { duration:270, easing:"ease-out" });
      await a.finished.catch(() => {}); zet(x, y); steen(x, y);
    }
  };
  doos.addEventListener("click", async e => {
    const k = e.target.closest("[data-plek]"); if (!k || stil() || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); if (onderweg) return; onderweg = true;
    const [x, y] = W.plaats[k.dataset.plek]; await spring([x + (x > W.B / 2 ? -1 : 1) * (vorm === "breed" ? 190 : 150), y - 6]);
    location.href = k.href;
  });
  addEventListener("pageshow", e => { if (e.persisted) { onderweg = false; spoor.getContext("2d").clearRect(0, 0, spoor.width, spoor.height); zet(...W.plaats.thuis); steen(...hier); } });
  let wacht; addEventListener("resize", () => { clearTimeout(wacht); wacht = setTimeout(bouw, 150); });
  bouw();

  // Het heuveltje bovenaan
  const K = Krijt.K, h = document.getElementById("landheuvel"), w = Krijt.nieuw(); h.width = 900; h.height = 520;
  Krijt.los.wolk(w, 170, 130, 1.3); Krijt.los.wolk(w, 740, 200, 1);
  Krijt.heuvel(w, [[-200,430],[160,350],[470,320],[760,360],[1100,430],[1100,900],[-200,900]], K.lila, { schuin:.12 }); Krijt.heuvel(w, [[-200,470],[200,420],[480,405],[800,440],[1100,480],[1100,900],[-200,900]], K.groen);
  for (const [x, y, k] of [[160,452,K.roze],[205,462,K.geel],[735,462,K.paars]]) Krijt.los.bloem(w, x, y, k); for (let i = 0; i < 7; i++) Krijt.los.gras(w, 90 + i * 118, 478);
  Krijt.teken(h.getContext("2d"), w.st);
}
