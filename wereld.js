// De krijtwereld van Bijzondere Breintjes. Tekent landschap en plekken met kleurpotloodstrepen.
// De breintjes zelf worden nooit getekend: dat zijn altijd de vaste plaatjes.
const Krijt = (() => {
  const K = { inkt:"#4f475c", paars:"#8f78c4", lila:"#c9b6e6", roze:"#ee9db8", rood:"#e0574f", oranje:"#f0a05c", geel:"#f3cf63",
    turq:"#5cbcb2", blauw:"#6d9bd1", nacht:"#566bab", groen:"#86bf8b", mos:"#6ba377", bruin:"#ad8a72", papier:"#fffdf8" };
  let zaad = 7; const rnd = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const ruis = v => (rnd() - .5) * 2 * v;
  const tegels = {};
  // Kleurpotlood: een tegel met gaatjes, zodat het papier erdoorheen schijnt
  const potlood = (c, kleur) => {
    if (!tegels[kleur]) {
      const t = document.createElement("canvas"); t.width = t.height = 160; const x = t.getContext("2d");
      x.fillStyle = kleur; x.fillRect(0, 0, 160, 160); const d = x.getImageData(0, 0, 160, 160);
      let z = 99; const r = () => (z = (z * 16807) % 2147483647) / 2147483647;
      for (let i = 3; i < d.data.length; i += 4) { const v = r(); d.data[i] = v < .26 ? 30 : v < .5 ? 150 : 245; }
      x.putImageData(d, 0, 0); tegels[kleur] = t;
    }
    return c.createPattern(tegels[kleur], "repeat");
  };
  // Een wereld is een lijst tekenstapjes, zodat hij zich voor je ogen kan tekenen
  const nieuw = () => {
    const st = []; let ox = 0, oy = 0, s = 1;
    const P = (x, y) => [ox + x * s, oy + y * s];
    const vloeiend = (pts, dicht = true) => { // vloeiende lijn door punten
      const p = new Path2D(), q = pts.map(([x, y]) => P(x, y)), n = q.length;
      if (dicht) { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; p.moveTo(...m(q[n - 1], q[0])); for (let i = 0; i < n; i++) p.quadraticCurveTo(...q[i], ...m(q[i], q[(i + 1) % n])); p.closePath(); }
      else { p.moveTo(...q[0]); for (let i = 1; i < n - 1; i++) p.quadraticCurveTo(...q[i], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); p.lineTo(...q[n - 1]); }
      return p; };
    const hoekig = pts => { const p = new Path2D(); pts.forEach(([x, y], i) => p[i ? "lineTo" : "moveTo"](...P(x + ruis(1.2), y + ruis(1.2)))); p.closePath(); return p; };
    const vak = pts => { const q = pts.map(([x, y]) => P(x, y)), X = q.map(v => v[0]), Y = q.map(v => v[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
    const lijn = (pts, kleur = K.inkt, b = 3, dicht = false, hoek = false) => {
      const maak = () => { const q = pts.map(([x, y]) => [x + ruis(1.3), y + ruis(1.3)]); return hoek ? hoekig(q) : vloeiend(q, dicht); };
      const a = maak(), a2 = maak(), w = b * Math.sqrt(s);
      st.push(c => { c.strokeStyle = potlood(c, kleur); c.lineCap = c.lineJoin = "round"; c.lineWidth = w; c.stroke(a); c.globalAlpha = .55; c.lineWidth = w * .6; c.stroke(a2); c.globalAlpha = 1; }); };
    const vorm = (pts, kleur, o = {}) => {
      const { schuin = -.9, gat = 6, dik = 4.4, vol = .3, dekt = true, rand = true, hoek = false, sterk = .8, randkleur = K.inkt, randdik = 3 } = o;
      const p = hoek ? hoekig(pts) : vloeiend(pts), [x0, y0, x1, y1] = vak(pts);
      st.push(c => { if (dekt) { c.fillStyle = K.papier; c.fill(p); } c.globalAlpha = vol; c.fillStyle = kleur; c.fill(p); c.globalAlpha = 1; });
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2, dx = Math.cos(schuin), dy = Math.sin(schuin), g = gat * Math.max(.75, Math.sqrt(s));
      const str = []; for (let d = -R; d < R; d += g * (.75 + rnd() * .5)) { const a = -R + ruis(12), b = R + ruis(12), k = ruis(5); str.push([cx - dy * d + dx * a, cy + dx * d + dy * a, cx - dy * d + k, cy + dx * d + k, cx - dy * (d + ruis(3)) + dx * b, cy + dx * d + dy * b]); }
      for (let i = 0; i < str.length; i += 9) { const deel = str.slice(i, i + 9), w = dik * Math.max(.75, Math.sqrt(s)) * (.8 + rnd() * .5);
        st.push(c => { c.save(); c.clip(p); c.strokeStyle = potlood(c, kleur); c.lineWidth = w; c.lineCap = "round"; c.globalAlpha = sterk; c.beginPath(); for (const t of deel) { c.moveTo(t[0], t[1]); c.quadraticCurveTo(t[2], t[3], t[4], t[5]); } c.stroke(); c.restore(); }); }
      if (rand) lijn(pts, randkleur, randdik, true, hoek); };
    const rond = (x, y, rx, ry = rx, n = 12, w = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * rx * (1.04 + ruis(w)), y + Math.sin(a) * ry * (1.04 + ruis(w))]; });
    const op = (x, y, schaal, f) => { const o = [ox, oy, s]; ox = x; oy = y; s = schaal; f(); [ox, oy, s] = o; };
    return { st, vorm, lijn, rond, op, K };
  };

  // ---- De plekken. Elk ongeveer 260 breed; (0,0) is de grond in het midden. ----
  const PLEK = {
    school(w) { const { vorm, lijn, rond } = w;
      vorm([[-95,0],[-95,-92],[95,-92],[95,0]], K.geel, { hoek:true });
      vorm([[-112,-90],[-62,-142],[62,-142],[112,-90]], K.roze, { hoek:true, schuin:1.2 });
      vorm([[-30,-90],[-30,-160],[0,-196],[30,-160],[30,-90]], K.papier, { hoek:true, vol:0, sterk:.0 });
      vorm([[-38,-158],[0,-202],[38,-158]], K.turq, { hoek:true });
      vorm(rond(0,-122,17), K.papier, { sterk:0, vol:0 }); lijn([[0,-122],[0,-133]]); lijn([[0,-122],[8,-118]]);
      vorm([[-19,0],[-19,-46],[-10,-60],[10,-60],[19,-46],[19,0]], K.paars, { hoek:true }); 
      for (const x of [-72,40]) { vorm([[x,-34],[x,-70],[x+32,-70],[x+32,-34]], K.blauw, { hoek:true, sterk:.5 }); lijn([[x+16,-34],[x+16,-70]], K.inkt, 2.4); lijn([[x,-52],[x+32,-52]], K.inkt, 2.4); }
      lijn([[0,-202],[0,-236]]); vorm([[0,-236],[34,-226],[0,-214]], K.rood, { hoek:true });
      for (let i = 0; i < 6; i++) lijn([[106+i*13,0],[106+i*13,-26]], K.bruin, 4); lijn([[100,-17],[176,-17]], K.bruin, 3); },
    boos(w) { const { vorm, lijn, rond } = w;
      vorm([[-150,4],[-108,-62],[-66,-120],[-42,-168],[42,-168],[62,-118],[104,-58],[150,4],[0,14]], K.bruin, { gat:5, schuin:-1.1 });
      vorm([[-44,-166],[-20,-176],[20,-176],[46,-166],[36,-120],[24,-88],[12,-128],[-4,-60],[-16,-122],[-32,-98]], K.rood, { schuin:1.3, gat:5, vol:.5 });
      vorm([[-30,-168],[0,-176],[30,-168],[14,-148],[2,-116],[-10,-150]], K.oranje, { rand:false, schuin:1.4 });
      lijn([[-92,-40],[-78,-52],[-66,-40]]); lijn([[62,-34],[76,-48],[90,-34]]); 
      vorm(rond(-16,-212,26,20,9,.1), K.lila, { sterk:.45 }); vorm(rond(22,-246,34,25,10,.1), K.roze, { sterk:.45 }); vorm(rond(-14,-286,22,16,9,.1), K.lila, { sterk:.4 }); },
    verdrietig(w) { const { vorm, lijn, rond } = w;
      [[K.rood,150],[K.oranje,138],[K.geel,126],[K.groen,114],[K.blauw,102],[K.paars,90]].forEach(([k,r]) => lijn(Array.from({length:12},(_,i)=>{const a=Math.PI*(1+ (.42+i/11*.58));return [30+Math.cos(a)*r,-14+Math.sin(a)*r]}), k, 9));
      vorm(rond(-6,2,118,20,14,.05), K.blauw, { schuin:.05, gat:5 }); lijn([[-60,0],[-20,4],[30,0]], K.papier, 3); lijn([[-20,10],[20,12],[60,6]], K.papier, 3);
      vorm([[-112,-150],[-104,-186],[-70,-196],[-52,-230],[-6,-236],[22,-208],[60,-206],[74,-172],[62,-144],[0,-138],[-70,-138]], K.blauw, { sterk:.6 });
      for (let i = 0; i < 9; i++) { const x = -88 + i*18, y = -118 + (i%3)*32; lijn([[x,y],[x-6,y+20]], K.blauw, 4.5); } },
    bang(w) { const { vorm, lijn, rond } = w;
      const boom = (x,h,b,k) => { vorm([[x-7,2],[x-6,-h*.35],[x+6,-h*.35],[x+7,2]], K.bruin, { hoek:true }); vorm([[x-b,-h*.24],[x-b*.45,-h*.6],[x,-h],[x+b*.45,-h*.6],[x+b,-h*.24],[x,-h*.18]], k, { schuin:1.15, gat:4.6, sterk:.95, vol:.4 }); };
      boom(-104,190,40,K.nacht); boom(104,206,42,K.nacht); boom(-46,236,46,K.paars); boom(50,226,46,K.mos); boom(4,170,38,K.nacht); boom(-138,130,30,K.mos); boom(140,136,30,K.paars);
      lijn([[-112,-96],[-60,-74],[0,-92],[60,-74],[116,-98]], K.inkt, 2.6); },
    overprikkeld(w) { const { vorm, lijn } = w;
      const kl = [K.rood,K.blauw,K.geel,K.paars,K.turq,K.roze,K.oranje];
      for (let i = 0; i < 26; i++) { const t = i/25, y = -8-t*216, r = 12+t*102; lijn(Array.from({length:11},(_,j)=>{const a=j/10*Math.PI*2.15+i*1.7;return [Math.cos(a)*r*(1+ruis(.05))+Math.sin(t*5)*16, y+Math.sin(a)*r*.2+ruis(3)]}), kl[i%7], 4.2); }
      for (const [x,y] of [[-138,-206],[142,-160],[-124,-96],[134,-60]]) lijn([[x,y],[x+12,y+14],[x-4,y+20],[x+10,y+38]], K.blauw, 4); 
      for (const [x,y] of [[118,-228],[-150,-150]]) { lijn([[x,y],[x,y+28]], K.inkt, 3); vorm([[x-12,y+26],[x-2,y+22],[x+2,y+32],[x-10,y+36]], K.inkt, {gat:3}); lijn([[x,y],[x+14,y+8]], K.inkt, 4); } },
    slapen(w) { const { vorm, lijn, rond } = w;
      vorm([[-20,-300],[32,-286],[56,-240],[40,-190],[-6,-168],[-44,-178],[2,-206],[14,-240],[4,-276]], K.geel, { gat:5, vol:.45 });
      vorm([[-172,14],[-128,-44],[-50,-82],[42,-80],[124,-42],[172,14],[0,26]], K.nacht, { schuin:-.3, sterk:.65, gat:5 });
      vorm([[-76,-70],[-76,-128],[-64,-128],[-62,-70]], K.bruin, { hoek:true }); vorm([[74,-70],[74,-108],[84,-108],[86,-70]], K.bruin, { hoek:true });
      vorm([[-64,-104],[-36,-116],[-20,-104],[-24,-88],[-64,-88]], K.papier, { vol:0, sterk:0 });
      vorm([[-64,-90],[-24,-100],[30,-104],[78,-92],[80,-62],[10,-58],[-66,-62]], K.roze, { schuin:.4 }); lijn([[-34,-96],[-38,-64]]); 
      for (const [x,y] of [[8,-84],[36,-78],[56,-88],[-8,-74]]) lijn([[x-4,y],[x+4,y],[x,y+4]], K.papier, 5); },
    rust(w) { const { vorm, lijn, rond } = w;
      vorm(rond(0,-34,172,58,16,.04), K.turq, { schuin:.04, gat:5, vol:.4 });
      for (const [x,y,b] of [[-70,-52,46],[52,-18,50],[-20,-10,34],[84,-52,28]]) lijn([[x-b,y],[x-b/3,y-5],[x+b/3,y+4],[x+b,y]], K.papier, 4);
      for (const [x,y] of [[-104,-24],[100,-34],[-44,-66]]) { vorm(rond(x,y,20,9), K.groen, { gat:4 }); vorm([[x-9,y-6],[x-10,y-18],[x-3,y-12],[x,y-24],[x+4,y-12],[x+11,y-18],[x+9,y-6]], K.roze, { gat:4, randdik:2.2 }); }
      for (const x of [-176,-166,-158,166,176]) { lijn([[x,0],[x+4,-50],[x+ruis(6),-88]], K.mos, 4); lijn([[x+1,-84],[x+2,-104]], K.bruin, 9); } },
  };
  // Los spul om de wereld te vullen
  const los = {
    boompje(w, x, y, s, k = K.groen) { w.op(x, y, s, () => { w.vorm([[-6,0],[-5,-40],[5,-40],[6,0]], K.bruin, { hoek:true }); w.vorm(w.rond(0,-64,36,34,9,.09), k); }); },
    bloem(w, x, y, k) { w.op(x, y, 1, () => { w.lijn([[0,0],[2,-10],[0,-20]], K.mos, 3); w.vorm(w.rond(0,-25,8,7,7,.15), k, { gat:3, dik:3, randdik:2 }); }); },
    gras(w, x, y) { w.lijn([[x-6,y],[x-9,y-11]], K.mos, 3); w.lijn([[x,y],[x,y-14]], K.mos, 3); w.lijn([[x+6,y],[x+10,y-10]], K.mos, 3); },
    wolk(w, x, y, s) { w.op(x, y, s, () => w.vorm([[-60,0],[-56,-24],[-28,-28],[-14,-48],[18,-46],[32,-26],[58,-22],[60,2],[0,8]], K.lila, { sterk:.35, vol:.12, randkleur:K.lila })); },
    huis(w, x, y, s) { w.op(x, y, s, () => { w.vorm([[-44,0],[-44,-54],[44,-54],[44,0]], K.papier, { hoek:true, sterk:0, vol:0 }); w.vorm([[-56,-52],[0,-104],[56,-52]], K.turq, { hoek:true }); w.vorm([[-12,0],[-12,-32],[12,-32],[12,0]], K.roze, { hoek:true }); w.vorm([[20,-22],[20,-40],[36,-40],[36,-22]], K.geel, { hoek:true }); }); },
  };
  const heuvel = (w, pts, k, o = {}) => w.vorm(pts, k, { rand:false, gat:9, dik:7, sterk:.5, vol:.2, schuin:-.25, ...o });

  // De kaart van de eenvoudige site: vier plekken, want er zijn vier thema's
  PLEK.emoties = w => { const { vorm, lijn, rond } = w;
    [[K.rood,176],[K.oranje,158],[K.geel,140],[K.groen,122],[K.blauw,104],[K.paars,86]].forEach(([k, r]) => { for (const d of [-4, 4]) lijn(Array.from({ length:15 }, (_, i) => { const a = Math.PI * (1 + i / 14); return [Math.cos(a) * (r + d), Math.sin(a) * (r + d)]; }), k, 11); });
    for (const x of [-131, 131]) vorm([[x-62,8],[x-58,-16],[x-32,-22],[x-14,-40],[x+18,-38],[x+32,-20],[x+58,-16],[x+62,8],[x,14]], K.papier, { sterk:0, vol:0, randkleur:K.lila }); };
  const MAAT = { breed:[1600, 900], hoog:[750, 1330] };
  const PLAATS = {
    breed:{ masker:[1090,372,.95], emoties:[395,520,1.12], overprikkeling:[1300,745,1], rouw:[640,770,1], thuis:[850,560] },
    hoog:{ emoties:[235,380,1.02], masker:[525,680,.95], rouw:[215,905,.98], overprikkeling:[540,1180,.98], thuis:[575,400] } };
  const TEKEN = { emoties:PLEK.emoties, masker:PLEK.school, overprikkeling:PLEK.overprikkeld, rouw:PLEK.rust };
  const wereld = vorm => {
    zaad = 7; const w = nieuw(), [B, H] = MAAT[vorm], pl = PLAATS[vorm];
    if (vorm === "breed") {
      los.wolk(w,760,110,.9); los.wolk(w,1430,150,.7);
      heuvel(w,[[-300,370],[160,270],[420,320],[700,250],[1000,300],[1260,230],[1900,330],[1900,1400],[-300,1400]],K.lila,{schuin:.2});
      heuvel(w,[[-300,480],[240,400],[560,450],[840,380],[1130,430],[1420,390],[1900,480],[1900,1400],[-300,1400]],K.groen);
      heuvel(w,[[-300,680],[260,580],[620,660],[980,580],[1330,630],[1900,590],[1900,1400],[-300,1400]],K.geel,{schuin:-.5,sterk:.45});
      for (const [x,y,s,k] of [[90,470,.8],[720,400,.6,K.mos],[1340,420,.75,K.mos],[1500,560,.95],[70,760,.95,K.mos],[960,700,.8,K.mos]]) los.boompje(w,x,y,s,k);
      for (let i=0;i<18;i++) los.gras(w,40+rnd()*1520,540+rnd()*290);
      for (const [x,y,k] of [[250,730,K.roze],[280,746,K.geel],[1010,790,K.paars],[1036,806,K.roze],[1500,800,K.roze]]) los.bloem(w,x,y,k);
    } else {
      los.wolk(w,610,130,.8);
      heuvel(w,[[-300,350],[160,260],[420,320],[640,250],[1000,330],[1000,1800],[-300,1800]],K.lila,{schuin:.2});
      heuvel(w,[[-300,540],[180,470],[430,540],[640,470],[1000,540],[1000,1800],[-300,1800]],K.groen);
      heuvel(w,[[-300,820],[180,740],[430,810],[640,750],[1000,820],[1000,1800],[-300,1800]],K.geel,{schuin:-.5,sterk:.45});
      heuvel(w,[[-300,1080],[200,1010],[430,1060],[640,1010],[1000,1070],[1000,1800],[-300,1800]],K.groen);
      for (const [x,y,s,k] of [[80,640,.75,K.mos],[690,890,.8,K.mos],[110,1180,.85]]) los.boompje(w,x,y,s,k);
      for (let i=0;i<12;i++) los.gras(w,30+rnd()*690,560+rnd()*680);
      for (const [x,y,k] of [[430,960,K.roze],[458,976,K.geel],[250,1240,K.paars]]) los.bloem(w,x,y,k);
    }
    for (const n of Object.keys(pl)) if (TEKEN[n]) w.op(...pl[n], () => TEKEN[n](w));
    return { ...w, B, H, plaats:pl };
  };
  const teken = (c, st) => st.forEach(f => f(c));
  return { K, nieuw, PLEK, los, heuvel, wereld, teken, potlood, MAAT, zaai:n => zaad = n, rnd };
})();
