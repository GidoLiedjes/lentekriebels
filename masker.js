// Het liedje Masker op in stukjes (idee van Nicky). Tijden in seconden, op de ondertitels gezet.
{
  const STUK = { op:[0, 11.7], af:[11.7, 20.75], heel:[0, 0] }, film = document.getElementById("lied");
  const knoppen = [...document.querySelectorAll(".kies button")], delen = [...document.querySelectorAll("[data-voor]")];
  let eind = 0;
  knoppen.forEach(b => b.addEventListener("click", () => {
    const n = b.dataset.stuk; eind = STUK[n][1];
    knoppen.forEach(k => k.setAttribute("aria-pressed", String(k === b))); delen.forEach(d => d.hidden = d.dataset.voor !== n);
    const speel = () => { film.currentTime = STUK[n][0]; film.play().catch(() => {}); };
    if (film.readyState) speel(); else { film.addEventListener("loadedmetadata", speel, { once:true }); film.load(); }
  }));
  film.addEventListener("timeupdate", () => { if (eind && film.currentTime >= eind) { film.pause(); eind = 0; } });
  document.querySelectorAll(".plekken button").forEach(b => b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))));
}
