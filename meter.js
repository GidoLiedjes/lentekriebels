// De spanningsmeter: tik op een stap en je ziet wat kan helpen.
{
const S=[
 {id:"ontploffen",kv:"#a3191f",n:"Ontploffen",k:"#c48384",img:"",lijf:"Het gaat vanzelf: schreeuwen, slaan of schoppen.",helpt:"Grote mens: zorg dat iedereen veilig is. Zeg weinig. Praten komt later.",na:1},
 {id:"boos",kv:"#e0312b",n:"Boos",k:"#e69b92",img:"boos",lijf:"Je hoofd wordt warm. Je hart bonst. Je stem wordt hard. Je handen worden vuisten.",helpt:"Stampen, drakenadem of in een kussen knijpen.",van:"rood"},
 {id:"kriebelig",kv:"#f7c51e",n:"Kriebelig",k:"#f6dd97",img:"te-veel",licht:1,lijf:"Iets zit je dwars. Je zucht. Je wordt ongeduldig. Alles is net te veel.",helpt:"Zeg wat er is. Of beweeg even: een rondje rennen of springen.",van:"oranje"},
 {id:"rustig",kv:"#2f9e44",n:"Rustig",k:"#a1cfa6",img:"rustig",lijf:"Je lijf is zacht. Je adem gaat langzaam. Je hoofd is stil.",helpt:"Niks nodig. Lekker opladen. Nu kun je ook goed praten.",van:"groen"}];
const NA={id:"moe",kv:"#2b74c9",n:"Moe en verdrietig",k:"#a0bee0",img:"verdrietig",lijf:"Na het ontploffen ben je leeg. Soms moet je huilen, soms voel je je rot. Iedereen ontploft weleens.",helpt:"Een deken, wat drinken, een knuffel. Nog geen preek. Als je weer rustig bent, kun je samen praten en het goedmaken.",van:"blauw"};
const FRAG={rustig:{src:"groen",regel:"In het groen ik adem zacht"},kriebelig:{src:"geel",regel:"In het geel ik voel me naar"},boos:{src:"rood",regel:"Ben ik rood en ik schreeuw"},ontploffen:{src:"ontploffen",regel:"Ik stamp en brul als een leeuw"},moe:{src:"blauw",regel:"Adem in, adem uit, en kom weer rustig op m'n plek"}};
const meter = document.getElementById("meter"), uitslag = document.getElementById("uitslag"), stappen = [NA, ...S];
meter.insertAdjacentHTML("beforeend", stappen.map((s, i) => `<button type="button" data-id="${s.id}" style="--k:${s.kv};grid-row:${i + 1}"${s.licht ? ' class="licht"' : ""} aria-pressed="false">${s.n}</button>`).join(""));
const klank = new Audio();
document.addEventListener("play", () => klank.pause(), true);
meter.addEventListener("click", e => {
  const k = e.target.closest("button"); if (!k) return;
  const s = stappen.find(x => x.id === k.dataset.id), i = S.indexOf(s);
  meter.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === k)));
  meter.style.setProperty("--kk", s.kv);
  document.getElementById("kwik").style.height = i < 0 ? "100%" : (S.length - i - .5) / (S.length + 1) * 100 + "%";
  document.getElementById("bolimg").src = "img/" + (s.img || "boos") + ".webp";
  uitslag.innerHTML = `<h3>${s.n}</h3><p>${s.lijf}</p><p class="helpt"><b>Dit kan helpen</b>${s.helpt}</p>`;
  document.querySelectorAll("audio,video").forEach(a => a.pause());
  klank.src = "audio/stap/" + FRAG[s.id].src + ".mp3"; klank.play().catch(() => {});
  if (matchMedia("(max-width:760px)").matches) uitslag.scrollIntoView({ behavior:document.documentElement.dataset.rustig ? "auto" : "smooth", block:"nearest" });
});
}
