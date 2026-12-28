// Het getekende heuveltje bovenaan de homepage
{
  const K = Krijt.K, h = document.getElementById("landheuvel"), w = Krijt.nieuw(); h.width = 900; h.height = 520;
  Krijt.los.wolk(w, 170, 130, 1.3); Krijt.los.wolk(w, 740, 200, 1);
  Krijt.heuvel(w, [[-200,430],[160,350],[470,320],[760,360],[1100,430],[1100,900],[-200,900]], K.lila, { schuin:.12 }); Krijt.heuvel(w, [[-200,470],[200,420],[480,405],[800,440],[1100,480],[1100,900],[-200,900]], K.groen);
  for (const [x, y, k] of [[160,452,K.roze],[205,462,K.geel],[735,462,K.paars]]) Krijt.los.bloem(w, x, y, k); for (let i = 0; i < 7; i++) Krijt.los.gras(w, 90 + i * 118, 478);
  Krijt.teken(h.getContext("2d"), w.st);
}
