// De Emotie Regenboog: tik op een kleur en het verhaaltje, liedje en de oefening bij dat gevoel verschijnen.
{
const G=[
 {id:"rood",img:"boos",kleur:"Rood",gevoel:"Boos",k:"var(--rood)",voelt:"Je wordt warm. Je handen worden vuisten. Je wilt stampen.",breintje:"boos",audio:"audio/rood-verhaal.mp3",audioOef:"audio/rood-oefening.mp3",
  kaartjes:[
 {v:"Waar woont boos in jouw lijf?",ouder:"Bij mij wordt mijn buik hard en knijp ik mijn kaken op elkaar.",tip:"Je kind mag ook aanwijzen of tekenen. Wijzen is ook een antwoord."},
 {v:"Hoe groot was je boos vandaag?",doe:"Laat het zien met je handen: ver uit elkaar is heel groot.",ouder:"Laat eerst met je handen zien hoe groot jouw boos laatst was.",tip:"Klein of groot, het is allebei goed. Je hoeft het niet kleiner te praten."},
 {v:"Wat maakte jou laatst rood vanbinnen?",ouder:"Ik werd boos toen de trein niet kwam en ik te laat was.",tip:"Luister alleen. Je hoeft het niet op te lossen of uit te leggen."},
 {v:"Wat helpt jou als je rood bent?",doe:"Stampen, in een kussen knijpen, even alleen, of een knuffel?",ouder:"Vertel wat jou helpt: een rondje lopen, even diep zuchten, muziek aan.",tip:"Maak samen een lijstje van wat helpt en hang het op een plek waar jullie het zien."},
 {v:"Wat mag ik doen als jij boos bent?",doe:"En wat liever niet?",ouder:"Vertel wat jij fijn vindt als je boos bent, bijvoorbeeld: even met rust gelaten worden.",tip:"Vraag dit op een rustig moment, niet midden in de boosheid. Spreek eventueel een teken af."},
 {v:"Hoe voelt het als ik boos ben?",ouder:"Zeg: als ik boos ben, komt dat nooit doordat jij niet goed bent.",tip:"Ben je laatst uitgevallen? Maak het nu goed: wat ging er mis, en wat doe je de volgende keer anders?"}],},
 {id:"oranje",img:"te-veel",kleur:"Oranje",gevoel:"Te veel",k:"var(--oranje)",voelt:"Alles is te hard, te druk, te fel. Je hoofd zit vol.",breintje:"overprikkeld",},
 {id:"geel",img:"blij",kleur:"Geel",gevoel:"Blij",k:"var(--geelk)",licht:true,voelt:"Je buik kriebelt. Je wilt springen. Je lacht vanzelf.",breintje:"blij",},
 {id:"groen",img:"rustig",kleur:"Groen",gevoel:"Rustig",k:"var(--groen)",voelt:"Je lijf is zacht. Je adem gaat langzaam. Je hoofd is stil.",breintje:"rustig",},
 {id:"blauw",img:"verdrietig",kleur:"Blauw",gevoel:"Verdrietig",k:"var(--blauw)",voelt:"Je keel doet raar. Je ogen worden nat. Je lijf voelt zwaar.",breintje:"verdrietig",},
];
const LIED = { rood:["lied-boos","Boos"], geel:["lied-schijn","Schijn"], groen:["lied-storm","Kalmeer mijn storm"], blauw:["lied-druppel","Druppel"] };
const banden = document.getElementById("banden"), vak = document.getElementById("gevoel");
const cx = 320, cy = 335, R = 312, B = 38;
banden.innerHTML = G.map((g, i) => {
  const ro = R - i * B, ri = ro - B, rm = ro - B / 2;
  return `<g class="band${g.licht ? " licht" : ""}" data-id="${g.id}" role="button" tabindex="0" aria-label="${g.kleur}: ${g.gevoel}" aria-pressed="false">
<path class="vlak" d="M${cx - ro} ${cy}A${ro} ${ro} 0 0 1 ${cx + ro} ${cy}L${cx + ri} ${cy}A${ri} ${ri} 0 0 0 ${cx - ri} ${cy}Z" fill="${g.k}"/><path id="t-${g.id}" d="M${cx - rm} ${cy}A${rm} ${rm} 0 0 1 ${cx + rm} ${cy}" fill="none"/>
<text dy="8"><textPath href="#t-${g.id}" startOffset="50%" text-anchor="middle">${g.gevoel.toLowerCase()}</textPath></text></g>`; }).join("");

const pakje = (n, kleur, img, soort, titel, html, open) => `<div class="pakje ${kleur}"${open ? " data-open" : ""}><button aria-expanded="${!!open}" aria-controls="g${n}"><img src="img/${img}.webp" alt=""><span><span class="wie">${soort}</span><span class="wat">${titel}</span></span><span class="open">${open ? "Dicht" : "Open"}</span></button><div class="inhoud" id="g${n}"><div><div class="binnen">${html}</div></div></div></div>`;
const lied = (g, open) => pakje(2, "c-geel", "zingen", "Liedje", LIED[g.id][1], `<p>Zing en beweeg mee. Alleen luisteren mag ook.</p><audio controls preload="none" src="audio/${LIED[g.id][0]}.mp3"></audio>`, open);
// Bij boos is het meest gemaakt: het hoorspel, het liedje, de oefening en de kaartjes. Bij de andere kleuren is er een liedje.
const boos = g => pakje(1, "c-roze", "voorlezen", "Verhaaltje", "Drake de boze draak", `<p class="stil">Kijk en luister samen. Het duurt nog geen twee minuten.</p><video class="breedvideo" controls playsinline preload="none" poster="img/drake-cover.webp" src="video/drake-verhaal.mp4"></video>`)
  + lied(g)
  + pakje(3, "c-blauw", "meditatie", "Oefening", "Wat doe jij als je boos bent?", `<p class="stil">Luister en doe mee. Meedoen mag, kijken ook.</p><audio controls preload="none" src="${g.audioOef}"></audio>`)
  + pakje(4, "c-perzik", "knuffel", "Kaartjes", "Samen praten over boos", `<p>Voorop staat de vraag voor je kind. Tik om het kaartje om te draaien: achterop staat hoe jij begint.</p><div class="stapel">${g.kaartjes.map((c, i) => `<button class="flip" type="button" aria-pressed="false" aria-label="Kaartje ${i + 1}: ${c.v} Tik om om te draaien."><span class="flipb"><span class="kz voor"><b>${c.v}</b>${c.doe ? `<span>${c.doe}</span>` : ""}</span><span class="kz achter"><b>Jij begint</b><span>${c.ouder}</span><b>Tip</b><span>${c.tip}</span></span></span></button>`).join("")}</div>`);

const kies = id => {
  const g = G.find(x => x.id === id);
  document.getElementById("boog").classList.add("gekozen");
  banden.querySelectorAll(".band").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  const kop = `<div class="gevoelkop"><img src="img/${g.img}.webp" alt=""><div><h2>${g.gevoel}</h2><p>${g.voelt}</p></div></div>`;
  vak.style.setProperty("--k", g.k);
  vak.innerHTML = id === "oranje"
    ? kop + `<p>Bij een vol hoofd hoort een eigen thema, met de spanningsmeter.</p><a class="knop vol luister" href="overprikkeling.html">Open Overprikkeling</a>`
    : kop + (id === "rood" ? boos(g) : lied(g, true));
  vak.scrollIntoView({ behavior:document.documentElement.dataset.rustig || matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start" });
};
banden.addEventListener("click", e => { const b = e.target.closest(".band"); if (b) kies(b.dataset.id); });
banden.addEventListener("keydown", e => { const b = e.target.closest(".band"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); kies(b.dataset.id); } });
vak.addEventListener("click", e => { const f = e.target.closest(".flip"); if (f) f.setAttribute("aria-pressed", String(f.getAttribute("aria-pressed") !== "true")); });
}
