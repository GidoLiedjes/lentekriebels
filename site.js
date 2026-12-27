(function(){var k=document.getElementById("rustig");if(!k)return;var r=document.documentElement;
function zet(a){r.toggleAttribute("data-rustig",a);if(a)r.setAttribute("data-rustig","aan");k.setAttribute("aria-pressed",String(a));try{localStorage.setItem("bb-rustig",a?"aan":"uit")}catch(e){}}
k.setAttribute("aria-pressed",String(r.getAttribute("data-rustig")==="aan"));
k.addEventListener("click",function(){zet(k.getAttribute("aria-pressed")!=="true")});})();
