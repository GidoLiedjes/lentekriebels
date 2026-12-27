(function(){
  document.addEventListener("click",function(e){var b=e.target.closest(".pakje>button");if(!b)return;
    var p=b.parentNode,o=!p.hasAttribute("data-open");p.toggleAttribute("data-open",o);b.setAttribute("aria-expanded",String(o));b.querySelector(".open").textContent=o?"Dicht":"Open";
    if(!o)p.querySelectorAll("audio,video").forEach(function(m){m.pause()})});
  var k=[].slice.call(document.querySelectorAll(".keus button"));
  if(k.length){
    var zet=function(n){k.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.niveau===n))});
      document.querySelectorAll(".klein").forEach(function(e){e.hidden=n!=="klein"});
      document.querySelectorAll(".groot").forEach(function(e){e.hidden=n!=="groot"});
      try{localStorage.setItem("bb-niveau",n)}catch(e){}};
    k.forEach(function(b){b.addEventListener("click",function(){zet(b.dataset.niveau)})});
    var s="klein";try{s=localStorage.getItem("bb-niveau")||"klein"}catch(e){}
    zet(s==="groot"?"groot":"klein");
  }
  document.addEventListener("play",function(e){document.querySelectorAll("audio,video").forEach(function(m){if(m!==e.target&&!m.paused)m.pause()})},true);
})();
