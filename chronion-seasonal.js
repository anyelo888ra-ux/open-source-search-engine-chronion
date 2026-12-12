/* Chronioñ Seasonal Engine — shared, dependency-free */
(() => {
  "use strict";
  const month = new Date().getMonth() + 1;
  const seasons = {
    newyear:{icon:"🎆",name:"Año Nuevo",accent:"#f6c85f",bg:"#171a2b",surface:"#252b43",border:"#8d78d6",text:"#f4f0ff",footer:"#101321"},
    valentines:{icon:"💝",name:"San Valentín",accent:"#ff78a8",bg:"#24131f",surface:"#382033",border:"#a84d77",text:"#ffeaf2",footer:"#180d16"},
    spring:{icon:"🌸",name:"Primavera",accent:"#8bd49b",bg:"#142019",surface:"#22372a",border:"#4d9565",text:"#eaffef",footer:"#0d1711"},
    summer:{icon:"☀️",name:"Verano",accent:"#56c7d9",bg:"#102126",surface:"#1d343b",border:"#32899a",text:"#e4fbff",footer:"#0a171b"},
    school:{icon:"📚",name:"Regreso a clases",accent:"#9bb7ff",bg:"#171d2c",surface:"#252f46",border:"#657eb8",text:"#edf2ff",footer:"#101522"},
    halloween:{icon:"🎃",name:"Halloween",accent:"#ff8b3d",bg:"#1d1028",surface:"#30203f",border:"#a85b35",text:"#fff0df",footer:"#12091b"},
    autumn:{icon:"🍂",name:"Otoño",accent:"#e6a34b",bg:"#211811",surface:"#38291e",border:"#94643b",text:"#fff0dc",footer:"#160f0a"},
    christmas:{icon:"🎄",name:"Navidad",accent:"#72d69a",bg:"#102019",surface:"#1e3528",border:"#b94c4c",text:"#eaffef",footer:"#09140e"}
  };
  let key="spring";
  if(month===1)key="newyear";else if(month===2)key="valentines";else if(month>=3&&month<=5)key="spring";else if(month>=6&&month<=8)key="summer";else if(month===9)key="school";else if(month===10)key="halloween";else if(month===11)key="autumn";else if(month===12)key="christmas";
  const season=seasons[key],root=document.documentElement;
  root.dataset.chronionSeason=key;
  const vars={"--accent-color":season.accent,"--blue":season.accent,"--search-border":season.border,"--border":season.border,"--bg-color":season.bg,"--bg":season.bg,"--search-bg":season.surface,"--surface":season.surface,"--surface2":season.surface,"--btn-bg":season.surface,"--text-color":season.text,"--text":season.text,"--btn-text":season.text,"--footer-bg":season.footer,"--muted":season.text};
  Object.entries(vars).forEach(([name,value])=>root.style.setProperty(name,value));
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",season.bg);
  let favicon=document.querySelector('link[rel~="icon"]');
  if(!favicon){favicon=document.createElement("link");favicon.rel="icon";document.head.appendChild(favicon);}
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="'+season.bg+'"/><text x="32" y="45" text-anchor="middle" font-size="39">'+season.icon+'</text></svg>';
  favicon.href="data:image/svg+xml,"+encodeURIComponent(svg);
  if(!document.title.startsWith(season.icon))document.title=season.icon+" "+document.title;

  const badge=document.createElement("button");
  badge.type="button";badge.className="chronion-season-badge";
  badge.setAttribute("aria-label","Temporada "+season.name+". Pulsa para descubrir un secreto.");
  badge.innerHTML='<span aria-hidden="true">'+season.icon+'</span><span>'+season.name+'</span>';
  badge.addEventListener("click",()=>showToast("✨ Chronioñ celebra "+season.name+". ¡Busca los easter eggs!"));
  document.body.appendChild(badge);

  const style=document.createElement("style");
  style.textContent=
    ".chronion-season-badge{position:fixed;right:14px;bottom:14px;z-index:9000;display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid "+season.border+";border-radius:999px;background:"+season.bg+"ef;color:"+season.text+";font:600 12px 'Segoe UI',sans-serif;box-shadow:0 5px 20px #0004;cursor:pointer;backdrop-filter:blur(8px)}"+
    ".chronion-season-badge:hover{border-color:"+season.accent+";transform:translateY(-2px)}"+
    ".chronion-quick-searches{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:18px auto 0;max-width:650px}"+
    ".chronion-quick-searches button{border:1px solid "+season.border+";background:"+season.surface+";color:"+season.text+";padding:8px 13px;border-radius:18px;font-size:13px;cursor:pointer;transition:transform .18s,border-color .18s}"+
    ".chronion-quick-searches button:hover{transform:translateY(-2px);border-color:"+season.accent+"}"+
    ".chronion-feature-links{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:18px auto 0;max-width:650px;padding:0 12px}"+
    ".chronion-feature-links a{display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border:1px solid "+season.border+";border-radius:13px;background:"+season.surface+";color:"+season.text+";text-decoration:none;font-size:13px;font-weight:700;transition:transform .18s,border-color .18s}"+
    ".chronion-feature-links a:hover{transform:translateY(-2px);border-color:"+season.accent+"}"+
    ".chronion-toast{position:fixed;left:50%;bottom:62px;transform:translate(-50%,12px);z-index:10001;max-width:min(90vw,460px);padding:12px 18px;border:1px solid "+season.border+";border-radius:12px;background:"+season.surface+";color:"+season.text+";font:14px/1.45 'Segoe UI',sans-serif;text-align:center;box-shadow:0 8px 28px #0006;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}"+
    ".chronion-toast.visible{opacity:1;transform:translate(-50%,0)}"+
    "body.chronion-secret-mode{animation:chronionSecretHue 5s linear}@keyframes chronionSecretHue{to{filter:hue-rotate(360deg)}}"+
    "@media(max-width:600px){.chronion-season-badge{right:8px;bottom:8px;padding:7px 9px;font-size:11px}.chronion-quick-searches{padding:0 12px}}"+
    "@media(prefers-reduced-motion:reduce){.chronion-season-badge,.chronion-toast,.chronion-quick-searches button{transition:none}body.chronion-secret-mode{animation:none}}";
  document.head.appendChild(style);

  let toastTimer;
  function showToast(message){
    let toast=document.querySelector(".chronion-toast");
    if(!toast){toast=document.createElement("div");toast.className="chronion-toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");document.body.appendChild(toast);}
    toast.textContent=message;toast.classList.add("visible");clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("visible"),3000);
  }
  function activateSecret(){
    document.body.classList.remove("chronion-secret-mode");void document.body.offsetWidth;
    document.body.classList.add("chronion-secret-mode");
    showToast("👾 ¡Easter egg desbloqueado! Encontraste el modo secreto de Chronioñ.");
  }

  const searchForm=document.querySelector(".search-form"),searchInput=document.getElementById("main-search-input");
  if(searchForm&&searchInput){
    const chips=document.createElement("div");chips.className="chronion-quick-searches";chips.setAttribute("aria-label","Búsquedas rápidas");
    ["Roblox","Tecnología","Videojuegos","Wikipedia","Noticias"].forEach(term=>{
      const button=document.createElement("button");button.type="button";button.textContent=term;
      button.addEventListener("click",()=>{
        searchInput.value=term;
        const target=location.pathname.toLowerCase().includes("incognito")?"incognito-search.html":"search.html";
        location.href=target+"?q="+encodeURIComponent(term);
      });
      chips.appendChild(button);
    });
    searchForm.appendChild(chips);
  }

  const konami=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let sequence=[];
  document.addEventListener("keydown",event=>{
    sequence.push(event.key);sequence=sequence.slice(-konami.length);
    if(konami.every((value,index)=>sequence[index]?.toLowerCase()===value.toLowerCase())){sequence=[];activateSecret();}
  });
  let typed="";
  document.addEventListener("keydown",event=>{
    if(event.key.length===1&&!event.ctrlKey&&!event.altKey&&!event.metaKey){
      typed=(typed+event.key.toLowerCase()).slice(-8);
      if(typed==="chronion"){typed="";activateSecret();}
    }
  });
  const logo=document.querySelector("#logo-container,.logo-container,.logo-link");
  if(logo){
    let clicks=0,resetTimer;
    logo.addEventListener("click",()=>{
      clicks++;clearTimeout(resetTimer);resetTimer=setTimeout(()=>{clicks=0;},2500);
      if(clicks>=7){clicks=0;activateSecret();}
    });
  }

  // Logo festivo: transforma el SVG oficial para esta visita, sin dependencias.
  async function decorateChronionLogo(){
    try{
      const response=await fetch("logo.svg",{cache:"no-cache"});
      if(!response.ok)return;
      let source=await response.text();
      source=source.replace('fill="#ea4335"','fill="'+season.accent+'"');
      source=source.replace("</svg>",'<text x="410" y="34" text-anchor="middle" font-size="29">'+season.icon+'</text></svg>');
      const themed="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(source);
      document.querySelectorAll('img[src*="logo.svg"]').forEach(img=>{img.src=themed;});
      document.querySelectorAll("svg.logo-svg").forEach(svg=>{
        if(svg.querySelector(".chronion-logo-season"))return;
        const mark=document.createElementNS("http://www.w3.org/2000/svg","text");
        mark.setAttribute("class","chronion-logo-season");
        mark.setAttribute("x","410");mark.setAttribute("y","34");
        mark.setAttribute("text-anchor","middle");mark.setAttribute("font-size","29");
        mark.textContent=season.icon;svg.appendChild(mark);
        svg.querySelectorAll("tspan").forEach(span=>span.setAttribute("fill",season.accent));
      });
    }catch(error){console.warn("Chronioñ logo festivo:",error);}
  }
  decorateChronionLogo();

  // Christmas snow: fixed overlay + CSS animation, never normal document text.
  function startChristmasSnow(){
    if(document.getElementById("chronion-snow-layer"))return;
    const layer=document.createElement("div");
    layer.id="chronion-snow-layer";
    layer.setAttribute("aria-hidden","true");
    const style=document.createElement("style");
    style.textContent=
      "#chronion-snow-layer{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:4;contain:strict}"+
      "#chronion-snow-layer .chronion-snowflake{position:absolute;top:-12vh;left:0;color:#fff;text-shadow:0 1px 8px #d9f4ff99;line-height:1;will-change:transform;animation:chronionSnowFall linear infinite}"+
      "@keyframes chronionSnowFall{0%{transform:translate3d(0,-12vh,0) rotate(0deg)}100%{transform:translate3d(var(--snow-drift),112vh,0) rotate(360deg)}}"+
      "@media(prefers-reduced-motion:reduce){#chronion-snow-layer{display:none!important}}";
    document.head.appendChild(style);
    for(let i=0;i<34;i++){
      const flake=document.createElement("span");
      flake.className="chronion-snowflake";
      flake.textContent="❅";
      flake.style.left=(Math.random()*100)+"%";
      flake.style.fontSize=(10+Math.random()*15)+"px";
      flake.style.opacity=(0.35+Math.random()*0.6).toFixed(2);
      flake.style.setProperty("--snow-drift",((Math.random()*120)-60)+"px");
      flake.style.animationDuration=(8+Math.random()*10)+"s";
      flake.style.animationDelay=(-Math.random()*16)+"s";
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  }
  if(key==="christmas")startChristmasSnow();

  // Easter egg MINI: toda la página se encoge y hay que atrapar el botón 15 veces.
  function activateMiniMode(){
    if(document.body.classList.contains("chronion-mini-mode"))return;
    document.body.classList.add("chronion-mini-mode");
    const target=document.createElement("button");
    target.type="button";target.className="chronion-mini-target";
    target.textContent="🎯 ¡Atrápame! 0/15";
    target.setAttribute("aria-label","Atrapa el botón quince veces");
    let caught=0;
    function moveTarget(){
      const maxX=Math.max(8,window.innerWidth-150);
      const maxY=Math.max(8,window.innerHeight-58);
      target.style.left=(8+Math.random()*(maxX-8))+"px";
      target.style.top=(8+Math.random()*(maxY-8))+"px";
    }
    target.addEventListener("click",()=>{
      caught++;
      if(caught>=15){
        target.textContent="🏆 ¡LO ATRAPASTE!";
        target.disabled=true;
        showToast("🏆 ¡Mini desafío completado! 15 de 15.");
        document.body.classList.remove("chronion-mini-mode");
        setTimeout(()=>target.remove(),1800);
      }else{
        target.textContent="🎯 ¡Atrápame! "+caught+"/15";
        moveTarget();
      }
    });
    document.body.appendChild(target);
    moveTarget();
    showToast("🧩 Modo MINI: todo se encogió. ¡Atrapa el botón 15 veces!");
  }

  // Easter egg DVD: el logo rebota por los bordes de la ventana.
  function activateDvdMode(){
    const logo=document.querySelector(".logo-container")||document.querySelector(".logo-svg")||document.querySelector("img[src*='logo.svg']");
    if(!logo||logo.dataset.chronionDvd==="1")return;
    logo.dataset.chronionDvd="1";
    logo.classList.add("chronion-dvd-logo");
    logo.style.position="fixed";logo.style.zIndex="9500";logo.style.width="190px";
    logo.style.maxWidth="35vw";logo.style.margin="0";
    let x=25,y=25,vx=2.7,vy=2.1;
    function frame(){
      if(!document.body.contains(logo))return;
      const w=logo.getBoundingClientRect().width||190;
      const h=logo.getBoundingClientRect().height||55;
      const maxX=Math.max(0,window.innerWidth-w),maxY=Math.max(0,window.innerHeight-h);
      x+=vx;y+=vy;
      if(x<=0||x>=maxX)vx*=-1;
      if(y<=0||y>=maxY)vy*=-1;
      x=Math.max(0,Math.min(maxX,x));y=Math.max(0,Math.min(maxY,y));
      logo.style.left=x+"px";logo.style.top=y+"px";
      logo.style.filter="drop-shadow(0 0 12px "+season.accent+")";
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    showToast("📀 ¡Modo DVD activado! El logo está rebotando.");
  }
  const secretQuery=new URLSearchParams(location.search).get("q");
  if(secretQuery){
    const secret=secretQuery.trim().toLowerCase();
    if(secret==="mini")setTimeout(activateMiniMode,250);
    if(secret==="dvd")setTimeout(activateDvdMode,250);
  }

  const extraStyle=document.createElement("style");
  extraStyle.textContent=
    "body.chronion-mini-mode{zoom:.72;min-height:138vh;width:138vw;overflow-x:hidden}"+
    ".chronion-mini-target{position:fixed;z-index:11000;left:12px;top:12px;padding:13px 16px;border:2px solid "+season.accent+";border-radius:14px;background:"+season.surface+";color:"+season.text+";font-weight:800;box-shadow:0 8px 28px #0008;cursor:pointer;touch-action:manipulation}"+
    ".chronion-dvd-logo{pointer-events:none;will-change:left,top;filter:drop-shadow(0 0 12px "+season.accent+")}"+
    "@media(prefers-reduced-motion:reduce){.chronion-dvd-logo{animation:none}}";
  document.head.appendChild(extraStyle);

})();