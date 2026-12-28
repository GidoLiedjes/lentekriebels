// De Emotie Regenboog: tik op een kleur en het verhaaltje, liedje en de oefening bij dat gevoel verschijnen.
{
const G=[
 {id:"rood",img:"boos",kleur:"Rood",gevoel:"Boos",k:"var(--rood)",voelt:"Je wordt warm. Je handen worden vuisten. Je wilt stampen.",breintje:"boos",audio:"audio/rood-verhaal.mp3",audioOef:"audio/rood-oefening.mp3",
  verhaal:`<p>Billie bouwt een toren. Een hele hoge toren, van alle blokken die er zijn.</p>
<p>Dan rent Tim langs. <em>Boem!</em> De toren valt om.</p>
<p>Billie wordt rood vanbinnen. Haar wangen worden warm. Haar handen worden vuisten. Ze wil gillen.</p>
<p>Billie stampt. Stamp, stamp, stamp. Op de grond, niet op Tim.</p>
<p>Dan blaast ze, net een draak. <em>Ffffff.</em> Het rood wordt een beetje minder.</p>
<p>"Mijn toren!" zegt Billie. Tim kijkt naar de blokken. "Sorry," zegt hij.</p>
<p>Samen bouwen ze een nieuwe toren. Nog hoger.</p>
<p class="stil">Boos mag. Boos zegt: dit vind ik niet oké. Wanneer was jij laatst rood vanbinnen?</p>`,
  oefening:`<h3>Drakenadem</h3><ol class="stappen"><li>Sta stevig, met je voeten een beetje uit elkaar.</li><li>Stamp tien keer hard op de grond. Tel mee!</li><li>Adem diep in door je neus.</li><li>Blaas uit als een draak: <em>ffffff</em>. Zo lang als je kan.</li><li>Nog twee keer. Voel je voeten op de grond?</li></ol>`,
  kaartjes:[
 {v:"Waar woont boos in jouw lijf?",ouder:"Bij mij wordt mijn buik hard en knijp ik mijn kaken op elkaar.",tip:"Je kind mag ook aanwijzen of tekenen. Wijzen is ook een antwoord."},
 {v:"Hoe groot was je boos vandaag?",doe:"Laat het zien met je handen: ver uit elkaar is heel groot.",ouder:"Laat eerst met je handen zien hoe groot jouw boos laatst was.",tip:"Klein of groot, het is allebei goed. Je hoeft het niet kleiner te praten."},
 {v:"Wat maakte jou laatst rood vanbinnen?",ouder:"Ik werd boos toen de trein niet kwam en ik te laat was.",tip:"Luister alleen. Je hoeft het niet op te lossen of uit te leggen."},
 {v:"Wat helpt jou als je rood bent?",doe:"Stampen, in een kussen knijpen, even alleen, of een knuffel?",ouder:"Vertel wat jou helpt: een rondje lopen, even diep zuchten, muziek aan.",tip:"Maak samen een lijstje van wat helpt en hang het op een plek waar jullie het zien."},
 {v:"Wat mag ik doen als jij boos bent?",doe:"En wat liever niet?",ouder:"Vertel wat jij fijn vindt als je boos bent, bijvoorbeeld: even met rust gelaten worden.",tip:"Vraag dit op een rustig moment, niet midden in de boosheid. Spreek eventueel een teken af."},
 {v:"Hoe voelt het als ik boos ben?",ouder:"Zeg: als ik boos ben, komt dat nooit doordat jij niet goed bent.",tip:"Ben je laatst uitgevallen? Maak het nu goed: wat ging er mis, en wat doe je de volgende keer anders?"}],
  start:"Ik werd laatst boos toen …",
  vragen:["Waar in je lijf voel jij boos?","Wat helpt jou als je rood bent: stampen, in een kussen knijpen, even alleen zijn of een knuffel?","Wat mag ik doen als jij boos bent? En wat liever niet?"]},
 {id:"oranje",img:"te-veel",kleur:"Oranje",gevoel:"Te veel",k:"var(--oranje)",voelt:"Alles is te hard, te druk, te fel. Je hoofd zit vol.",breintje:"overprikkeld",
  verhaal:`<p>Billie is op een verjaardag. De muziek staat hard. Iedereen praat door elkaar. Een ballon knalt. <em>Pang!</em></p>
<p>Billie houdt haar handen op haar oren. Haar hoofd zit vol. Te vol.</p>
<p>Mama ziet het. "Wil je even naar de gang?" Billie knikt.</p>
<p>In de gang is het stil. Billie ademt in. En uit. Ze aait haar knuffel. Langzaam wordt haar hoofd wat leger.</p>
<p>Na een tijdje gaat Billie terug naar het feest. Ze mag ook nog even in de gang blijven. Allebei is goed.</p>
<p class="stil">Billie hoort en ziet heel veel. Dat is soms te veel, en soms een superkracht: zij merkt dingen die anderen missen. Wat is voor jou te veel?</p>`,
  oefening:`<h3>De schildpad</h3><ol class="stappen"><li>Kruip in je schild: maak je rug rond en leg je handen over je oren.</li><li>Doe je ogen dicht, als je wilt.</li><li>Tel langzaam tot vijf in je schild.</li><li>Kom heel langzaam weer naar buiten. Eerst je hoofd, dan je handen.</li></ol><p class="stil">Je kunt het overal doen, ook op school of in de auto.</p>`,
  start:"Ik vind het te druk als …",
  vragen:["Wat is voor jou te hard, te fel of te druk?","Waar is jouw stille plekje?","Welk teken kun je mij geven als het te veel wordt?"]},
 {id:"geel",img:"blij",kleur:"Geel",gevoel:"Blij",k:"var(--geelk)",licht:true,voelt:"Je buik kriebelt. Je wilt springen. Je lacht vanzelf.",breintje:"blij",
  verhaal:`<p>Billie mag oma helpen met pannenkoeken bakken.</p>
<p>Oma geeft Billie de pan. "Klaar? Eén, twee, drie!" <em>Flip!</em> De pannenkoek vliegt de lucht in.</p>
<p>En hij landt. Precies in de pan!</p>
<p>Billie springt. Haar buik kriebelt. Ze lacht zo hard dat oma ook moet lachen.</p>
<p>"High five!" roept Billie. <em>Klap!</em></p>
<p>'s Avonds in bed denkt Billie aan de pannenkoek. En dan voelt ze het weer een beetje: geel vanbinnen.</p>
<p class="stil">Blij kun je delen. Van welk klein ding werd jij vandaag blij?</p>`,
  oefening:`<h3>Popcorn</h3><ol class="stappen"><li>Zit op je hurken, klein als een maiskorrel.</li><li>Spring omhoog als popcorn in de pan. <em>Pop!</em> Vijf keer.</li><li>Sta stil. Leg je hand op je hart.</li><li>Voel je het bonzen? Dat is blij in je lijf.</li></ol>`,
  start:"Ik werd vandaag blij van …",
  vragen:["Waar voel jij blij in je lijf?","Van welk klein ding werd je vandaag blij?","Met wie wil je dit blije gevoel delen?"]},
 {id:"groen",img:"rustig",kleur:"Groen",gevoel:"Rustig",k:"var(--groen)",voelt:"Je lijf is zacht. Je adem gaat langzaam. Je hoofd is stil.",breintje:"rustig",
  verhaal:`<p>Billie ligt in het gras. Ze kijkt naar de wolken.</p>
<p>Die wolk lijkt op een konijn. En die op een schoen!</p>
<p>Ergens zingt een vogel. Billie hoort het heel goed, want verder is het stil.</p>
<p>Haar adem gaat langzaam. In. En uit. Haar armen worden zwaar en zacht.</p>
<p>Billie doet niks. Helemaal niks. En dat is fijn.</p>
<p>Na een tijdje springt ze op. Ze heeft weer zin om te spelen.</p>
<p class="stil">Rustig is niet saai. Het is net opladen, zoals een telefoon. Waar ben jij rustig?</p>`,
  oefening:`<h3>Knuffel op je buik</h3><ol class="stappen"><li>Ga op je rug liggen. Leg een knuffel op je buik.</li><li>Adem in door je neus. Je knuffel gaat omhoog.</li><li>Adem langzaam uit. Je knuffel gaat omlaag.</li><li>Doe het vijf keer. Kijk maar hoe je knuffel meedeint.</li></ol>`,
  start:"Ik word rustig als …",
  vragen:["Waar ben jij rustig?","Wat doe je graag als je rustig wilt worden?","Wanneer was jij vandaag een beetje groen?"]},
 {id:"blauw",img:"verdrietig",kleur:"Blauw",gevoel:"Verdrietig",k:"var(--blauw)",voelt:"Je keel doet raar. Je ogen worden nat. Je lijf voelt zwaar.",breintje:"verdrietig",
  verhaal:`<p>Op het plein speelt Noor met een ander meisje. Niet met Billie.</p>
<p>Billie staat bij het hek. Haar keel doet raar. Haar ogen prikken.</p>
<p>Thuis moet ze huilen. Hele grote tranen.</p>
<p>Papa komt naast haar zitten. Hij zegt niks. Hij is er gewoon.</p>
<p>Billie leunt tegen hem aan. Het huilen wordt zachter.</p>
<p>"Morgen vraag ik of Noor met mij wil spelen," zegt Billie.</p>
<p class="stil">Tranen zijn net regen. En weet je wanneer je een regenboog ziet? Als na de regen de zon weer schijnt. Wat helpt jou als je blauw bent?</p>`,
  oefening:`<h3>Knuffel jezelf</h3><ol class="stappen"><li>Sla je armen om jezelf heen, zo stevig als fijn is.</li><li>Tik zachtjes op je schouders. Links, rechts, links, rechts.</li><li>Wieg een beetje heen en weer.</li><li>Zeg zachtjes tegen jezelf: "Ik ben er."</li></ol>`,
  start:"Ik was laatst verdrietig toen …",
  vragen:["Wat helpt jou als je verdrietig bent: praten, samen stil zijn of een knuffel?","Wanneer was jij laatst blauw?","Wil je dat ik iets zeg, of alleen bij je ben?"]},
 {id:"paars",img:"knuffel",kleur:"Paars",gevoel:"Bang",k:"var(--violet)",voelt:"Je hart bonst. Je buik knijpt. Je wilt je verstoppen.",breintje:"bang",
  verhaal:`<p>Het is nacht. Billie ligt in bed. Op de muur ziet ze een schaduw. Een grote, met lange armen.</p>
<p>Billies hart bonst. Haar buik knijpt. Ze trekt de deken over haar hoofd.</p>
<p>"Mama!" roept ze.</p>
<p>Mama komt. Samen kijken ze naar de schaduw. Wat is het? Het is Billies jas, aan de deur.</p>
<p>Mama doet het nachtlampje aan. Billie houdt haar knuffel vast. Haar hart gaat langzamer.</p>
<p class="stil">Bang wil je beschermen. En samen kijken helpt. Wie roep jij als je bang bent?</p>`,
  oefening:`<h3>Ik ben een berg</h3><ol class="stappen"><li>Sta met je voeten stevig op de grond, een beetje uit elkaar.</li><li>Leg je handen op je buik.</li><li>Adem in. Blaas heel lang uit, alsof je een kaarsje bijna uitblaast.</li><li>Zeg: "Ik ben een berg. Ik sta stevig."</li><li>Nog twee keer.</li></ol>`,
  start:"Toen ik klein was, was ik bang voor …",
  vragen:["Waar voel jij bang in je lijf?","Wat maakt je weer een beetje veilig?","Wie kun je roepen als je bang bent?"]}
];
const LIED = { rood:["lied-boos","Boos"], geel:["lied-schijn","Schijn"], groen:["lied-storm","Kalmeer mijn storm"], blauw:["lied-druppel","Druppel"], paars:["hallo-hallo","Hallo hallo"] };
const banden = document.getElementById("banden"), vak = document.getElementById("gevoel"), praten = document.getElementById("praten");
const cx = 320, cy = 335, R = 312, B = 38;
banden.innerHTML = G.map((g, i) => {
  const ro = R - i * B, ri = ro - B, rm = ro - B / 2;
  return `<g class="band${g.licht ? " licht" : ""}" data-id="${g.id}" role="button" tabindex="0" aria-label="${g.kleur}: ${g.gevoel}" aria-pressed="false">
<path class="vlak" d="M${cx - ro} ${cy}A${ro} ${ro} 0 0 1 ${cx + ro} ${cy}L${cx + ri} ${cy}A${ri} ${ri} 0 0 0 ${cx - ri} ${cy}Z" fill="${g.k}"/><path id="t-${g.id}" d="M${cx - rm} ${cy}A${rm} ${rm} 0 0 1 ${cx + rm} ${cy}" fill="none"/>
<text dy="8"><textPath href="#t-${g.id}" startOffset="50%" text-anchor="middle">${g.gevoel.toLowerCase()}</textPath></text></g>`; }).join("");

const pakje = (n, kleur, img, soort, titel, html) => `<div class="pakje ${kleur}"><button aria-expanded="false" aria-controls="g${n}"><img src="img/${img}.webp" alt=""><span><span class="wie">${soort}</span><span class="wat">${titel}</span></span><span class="open">Open</span></button><div class="inhoud" id="g${n}"><div><div class="binnen">${html}</div></div></div></div>`;
const zelf = html => `<details><summary>Liever zelf voorlezen?</summary>${html}</details>`;
const verhaal = g => g.id === "rood"
  ? pakje(1, "c-roze", "voorlezen", "Verhaaltje", "Drake de boze draak", `<p class="stil">Kijk en luister samen. Het duurt nog geen twee minuten.</p><video class="breedvideo" controls playsinline preload="none" poster="img/drake-cover.webp" src="video/drake-verhaal.mp4"></video><details><summary>Lees ook: de toren van Billie</summary>${g.verhaal}</details>`)
  : pakje(1, "c-roze", "voorlezen", "Verhaaltje", TITEL[g.id], `<p class="stil">Lees rustig voor, met kleine pauzes.</p>${g.verhaal}`);
const TITEL = { geel:"De pannenkoek", groen:"In het gras", blauw:"Bij het hek", paars:"De schaduw op de muur" };
const oefening = g => { const t = g.oefening.match(/<h3>(.*?)<\/h3>/)[1], rest = g.oefening.replace(/<h3>.*?<\/h3>/, "");
  return pakje(3, "c-blauw", "meditatie", "Oefening", g.audioOef ? "Wat doe jij als je boos bent?" : t, g.audioOef ? `<p class="stil">Luister en doe mee. Meedoen mag, kijken ook.</p><audio controls preload="none" src="${g.audioOef}"></audio>${zelf("<p><b>" + t + "</b></p>" + rest)}` : rest); };
const lied = g => LIED[g.id] ? pakje(2, "c-geel", "zingen", "Liedje", LIED[g.id][1], `<p>Zing en beweeg mee. Alleen luisteren mag ook.</p><audio controls preload="none" src="audio/${LIED[g.id][0]}.mp3"></audio>`) : "";

const kaartjes = g => g.kaartjes
  ? `<p>Voorop staat de vraag voor je kind. Tik om het kaartje om te draaien: achterop staat hoe jij begint.</p><div class="stapel">${g.kaartjes.map((c, i) => `<button class="flip" type="button" aria-pressed="false" aria-label="Kaartje ${i + 1}: ${c.v} Tik om om te draaien."><span class="flipb"><span class="kz voor"><b>${c.v}</b>${c.doe ? `<span>${c.doe}</span>` : ""}</span><span class="kz achter"><b>Jij begint</b><span>${c.ouder}</span><b>Tip</b><span>${c.tip}</span></span></span></button>`).join("")}</div>`
  : `<div class="kader"><b>Jij begint:</b> "${g.start}"</div><ul>${g.vragen.map(v => `<li>${v}</li>`).join("")}</ul>`;
const algemeen = `<p>Tik eerst op een kleur van de regenboog. Dan staan hier vragen om samen over te praten, bij dat gevoel.</p>`;
praten.innerHTML = algemeen;

const kies = id => {
  const g = G.find(x => x.id === id);
  document.getElementById("boog").classList.add("gekozen");
  banden.querySelectorAll(".band").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  const kop = `<div class="gevoelkop"><img src="img/${g.img}.webp" alt=""><div><h2>${g.gevoel}</h2><p>${g.voelt}</p></div></div>`;
  vak.style.setProperty("--k", g.k);
  vak.innerHTML = id === "oranje"
    ? kop + `<p>Bij een vol hoofd hoort een eigen thema, met de spanningsmeter.</p><a class="knop vol luister" href="overprikkeling.html">Open Overprikkeling</a>`
    : kop + verhaal(g) + lied(g) + oefening(g);
  praten.innerHTML = kaartjes(g);
  vak.scrollIntoView({ behavior:document.documentElement.dataset.rustig || matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block:"start" });
};
banden.addEventListener("click", e => { const b = e.target.closest(".band"); if (b) kies(b.dataset.id); });
banden.addEventListener("keydown", e => { const b = e.target.closest(".band"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); kies(b.dataset.id); } });
praten.addEventListener("click", e => { const f = e.target.closest(".flip"); if (f) f.setAttribute("aria-pressed", String(f.getAttribute("aria-pressed") !== "true")); });
}
