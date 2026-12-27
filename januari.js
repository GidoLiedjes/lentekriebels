{
  // Eén tik = geluid. De speler verschijnt bij het liedje zelf.
  const speler = new Audio(); speler.controls = true; speler.preload = "none";
  let actief = null;
  const zet = aan => { if (!actief) return; actief.toggleAttribute("data-aan", aan); const w = actief.querySelector(".woord"); w.textContent = aan ? "Pauze" : actief.dataset.woord; };
  document.querySelectorAll(".speel").forEach(b => {
    b.dataset.woord = b.querySelector(".woord").textContent;
    b.addEventListener("click", () => {
      if (actief === b) { speler.paused ? speler.play().catch(() => {}) : speler.pause(); return; }
      zet(false); actief = b;
      document.getElementById(b.dataset.plek).append(speler);
      speler.src = b.dataset.src; speler.play().catch(() => zet(false));
    });
  });
  speler.addEventListener("play", () => zet(true));
  speler.addEventListener("pause", () => zet(false));

  document.querySelectorAll(".lees").forEach(b => b.addEventListener("click", () => {
    const t = document.getElementById(b.getAttribute("aria-controls")).querySelector(".leestekst");
    t.hidden = !t.hidden; b.setAttribute("aria-expanded", String(!t.hidden)); b.querySelector(".woord").textContent = t.hidden ? "Lees voor" : "Dicht";
  }));

  // Zoeken op gevoel, ook via een link zoals luisteren.html#boos
  const knoppen = [...document.querySelectorAll(".filter button")];
  if (knoppen.length) {
    const kies = f => {
      if (!knoppen.some(k => k.dataset.f === f)) f = "alles";
      knoppen.forEach(k => k.setAttribute("aria-pressed", String(k.dataset.f === f)));
      let n = 0;
      document.querySelectorAll(".stuk").forEach(s => { const z = f === "alles" || s.dataset.g.split(" ").includes(f); s.hidden = !z; if (z) n++; });
      if (actief && actief.closest(".stuk").hidden) speler.pause();
      document.getElementById("gevonden").textContent = n + (n === 1 ? " ding" : " dingen") + " om samen te doen";
    };
    knoppen.forEach(k => k.addEventListener("click", () => { kies(k.dataset.f); try { history.replaceState(null, "", "#" + k.dataset.f); } catch (e) {} }));
    const uitLink = () => kies(location.hash.slice(1) || "alles");
    addEventListener("hashchange", uitLink); uitLink();
  }

  // Een link naar een cadeautje maakt het meteen open
  const doel = location.hash && document.querySelector(".pakje" + location.hash);
  if (doel) addEventListener("load", () => { doel.querySelector("button").click(); doel.scrollIntoView(); });
  if (location.hash === "#school" && document.getElementById("wie-school")) document.getElementById("wie-school").checked = true;

  // Formulieren werken pas op de echte site (Netlify). In het voorbeeld wordt niets verstuurd.
  const echt = /(^|\.)bijzonderebreintjes\.nl$|\.netlify\.app$/.test(location.hostname);
  document.querySelectorAll("form").forEach(f => f.addEventListener("submit", e => {
    if (echt) return;
    e.preventDefault(); f.querySelector(".melding").textContent = "Dit is een voorbeeld. Er is niets verstuurd.";
  }));
}
