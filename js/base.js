// Forty Eight: parti comuni a tutte le pagine
const M=`<svg class="m" viewBox="-36 -4 330 158" aria-hidden="true"><g transform="skewX(-13) translate(22 0)" fill="currentColor" fill-rule="evenodd"><path d="M56 0H112V88H132V122H112V150H72V122H0V92Z M72 52V88H42Z"/><path d="M168 0H246L268 22V58L256 75L268 92V128L246 150H168L146 128V92L158 75L146 58V22Z M186 30H228V60H186Z M186 90H228V120H186Z"/></g></svg>`;
document.querySelectorAll("[data-m]").forEach(e=>e.insertAdjacentHTML("afterbegin",M));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches,p2=n=>String(n).padStart(2,"0"),HOVER=matchMedia("(hover:hover)").matches;
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
// onW: reagisce solo se cambia la larghezza (su telefono la barra del browser cambia solo l'altezza)
const onW=f=>{let w=innerWidth;addEventListener("resize",()=>{if(innerWidth!==w){w=innerWidth;f()}})};
const lenis=new Lenis({lerp:.11});lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

// M2 menu a tutto schermo
const menu=document.getElementById("menu");
function closeMenu(){if(menu&&menu.dataset.o){delete menu.dataset.o;gsap.to(menu,{clipPath:"circle(0% at 50% 100%)",duration:.6,ease:"power3.inOut"})}}
if(menu){document.getElementById("mb").onclick=()=>{menu.dataset.o=1;gsap.to(menu,{clipPath:"circle(150% at 50% 100%)",duration:.8,ease:"power3.inOut"});gsap.from("#menu a",{yPercent:60,opacity:0,stagger:.06,delay:.25})};
 document.getElementById("mx").onclick=closeMenu;addEventListener("keydown",e=>e.key=="Escape"&&closeMenu())}

// link interni con scorrimento morbido
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const h=a.getAttribute("href");const t=h.length>1&&document.querySelector(h);if(!t)return;e.preventDefault();closeMenu();lenis.scrollTo(t,{offset:0,duration:1.4})}));

// F1 footer che si scopre
const foot=document.getElementById("foot"),spacer=document.getElementById("spacer");
if(foot&&spacer){let fa=null;const fit=()=>{const tall=foot.offsetHeight>innerHeight;foot.classList.toggle("flow",tall);spacer.style.height=tall?"0px":foot.offsetHeight+"px";
  if(tall&&!fa&&!RM)fa=gsap.fromTo("#foot .mk",{yPercent:35,scale:.92,transformOrigin:"50% 100%"},{yPercent:0,scale:1,ease:"none",scrollTrigger:{trigger:"#foot .mk",start:"top bottom",end:"bottom bottom",scrub:true}});
  if(!tall&&fa){fa.scrollTrigger.kill();fa.kill();fa=null;gsap.set("#foot .mk",{clearProps:"transform"})}
  ScrollTrigger.refresh()};fit();let rt;const later=()=>{clearTimeout(rt);rt=setTimeout(fit,150)};onW(later);
 let lh=foot.offsetHeight;new ResizeObserver(()=>{if(foot.offsetHeight!==lh){lh=foot.offsetHeight;later()}}).observe(foot);if(document.fonts)document.fonts.ready.then(later)}

// S7 fondo che cambia colore sezione per sezione
const L={or:["#FF5A1F","#0D0E12","#F6F1E7"],pa:["#F6F1E7","#0D0E12","#FF5A1F"],bk:["#0D0E12","#F6F1E7","#FF5A1F"],az:["#39A8FF","#0D0E12","#F6F1E7"],nt:["#0D0E12","#F6F1E7","#39A8FF"]};
const R=document.documentElement,liv=k=>gsap.to(R,{"--bg":L[k][0],"--fg":L[k][1],"--ac":L[k][2],duration:.7,ease:"power2.out",overwrite:true});
{const f=document.querySelector("section[data-l]");if(f)gsap.set(R,{"--bg":L[f.dataset.l][0],"--fg":L[f.dataset.l][1],"--ac":L[f.dataset.l][2]})}
addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("section[data-l]").forEach(s=>ScrollTrigger.create({trigger:s,start:"top 55%",end:"bottom 55%",onEnter:()=>liv(s.dataset.l),onEnterBack:()=>liv(s.dataset.l)}));
 gsap.utils.toArray("[data-in]").forEach(e=>gsap.from(e,{y:50,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 85%"}}));
 ScrollTrigger.refresh()});

// P1 pulsante magnetico
if(HOVER)document.querySelectorAll(".mag").forEach(b=>{
 b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.4})});
 b.addEventListener("pointerleave",()=>gsap.to(b,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))});

// K4 una domanda alla volta, poi nome e contatto: la richiesta va su Supabase (data-serve salta «cosa ti serve»)
const SB={url:"https://mcnkngiumvcdpnplyeoj.supabase.co",key:"sb_publishable_lLT3fnWcZe8Wm-dkQVL1Hg_ZAlwMc7q"}; // progetto Supabase Forty Eight: URL e chiave pubblica (anon)
const k4=document.getElementById("k4");
if(k4){const steps=[...k4.querySelectorAll(".step")],q=steps.length-1,dots=document.getElementById("dots"),ans={};let si=0;
 if(k4.dataset.serve)ans.serve=k4.dataset.serve;
 dots.innerHTML="<i></i>".repeat(q);const di=[...dots.children];di[0].classList.add("on");
 const fitH=(el,t)=>gsap.to(k4,{height:el.offsetHeight,duration:t,ease:"power2.out"});fitH(steps[0],0);new ResizeObserver(()=>fitH(steps[si],.2)).observe(k4);steps.forEach(st=>new ResizeObserver(()=>st===steps[si]&&fitH(st,.2)).observe(st));
 const go=n=>{const a=steps[si],b=steps[n];gsap.to(a,{opacity:0,y:-20,duration:.3,onComplete:()=>{a.classList.remove("on");gsap.set(a,{y:0})}});
  b.classList.add("on");fitH(b,.45);gsap.fromTo(b,{opacity:0,y:24},{opacity:1,y:0,duration:.45,delay:.2});si=n;di.forEach((d,i)=>d.classList.toggle("on",i<=Math.min(n,q-1)));
  setTimeout(()=>{const f=b.querySelector("input,button,a");f&&f.focus({preventScroll:true})},500)};
 const chi=document.getElementById("chi"),err=document.getElementById("err");
 k4.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{ans[b.parentNode.dataset.k]=b.textContent;
  if(si<q-2)return go(si+1);
  document.getElementById("sum").textContent=[ans["attività"],ans.serve,ans.quando].filter(Boolean).join(" · ");go(q-1)});
 // «prenota una call»: quello che hai già scritto ti segue nella pagina del calendario
 const keep=()=>{try{const f=new FormData(chi);sessionStorage.f48c=JSON.stringify({nome:f.get("nome"),contatto:f.get("contatto"),azienda:f.get("azienda"),
  note:[ans["attività"],ans.serve,ans.quando].filter(Boolean).join(" · ")+(f.get("note")?"\n"+f.get("note"):"")})}catch(_){}};
 ["tocall","tocall2"].forEach(id=>{const l=document.getElementById(id);l&&l.addEventListener("click",keep)});
 chi.onsubmit=async e=>{e.preventDefault();err.textContent="";
  const f=new FormData(chi),v=k=>(f.get(k)||"").trim(),nome=v("nome"),contatto=v("contatto");
  if(!nome)return err.textContent="Ci manca il tuo nome.";
  if(contatto.length<6)return err.textContent="Lasciaci un telefono o un'email.";
  const btn=chi.querySelector("[type=submit]");btn.disabled=true;
  const d={nome,contatto,azienda:v("azienda")||null,link:v("link")||null,note:v("note")||null,attivita:ans["attività"]||null,serve:ans.serve||null,quando:ans.quando||null,
   pagina:location.pathname.split("/").pop().replace(/\.html$/,"")||"index"};
  try{if(!v("sito")){
    // prima il server (salva e ci manda l'email); se non c'è, come in anteprima, si salva direttamente
    let r=await fetch("/api/richiesta",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).catch(()=>null);
    if(!r||r.status===404||r.status===405)r=await fetch(SB.url+"/rest/v1/richieste",{method:"POST",headers:{apikey:SB.key,Authorization:"Bearer "+SB.key,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(d)});
    if(!r.ok)throw 0}
   keep();document.getElementById("nm").textContent=nome.split(" ")[0];go(q)}
  catch(_){err.textContent="Non è partita. Riprova tra un attimo, o scrivici a info.fortyeightstudio@gmail.com."}
  finally{btn.disabled=false}};
 document.getElementById("again").onclick=()=>{chi.reset();err.textContent="";go(0)}}

// D1 orologio nel dock: conto alla rovescia dimostrativo
const clk=document.getElementById("clk");
if(clk){let s=48*3600;setInterval(()=>{s=s>0?s-1:48*3600;clk.textContent=p2(Math.floor(s/3600))+":"+p2(Math.floor(s%3600/60))+":"+p2(s%60)},1000)}


// barra di avanzamento sotto il dock
lenis.on("scroll",({progress})=>R.style.setProperty("--sp",(progress||0).toFixed(4)));

// passaggio tra le pagine: un telo arancione con il 48 e il nome della pagina
{const NOMI={"index":"Home","":"Home","siti":"(01) Siti","marchi":"(02) Marchi","gestionali":"(03) Gestionali e app","privacy":"Privacy e cookie","prenota":"Prenota una call"};
 const pt=document.createElement("div");pt.className="pt";pt.setAttribute("aria-hidden","true");
 pt.innerHTML=`<div class="in"><span class="k">${M}</span><span class="mono"></span></div>`;document.body.appendChild(pt);
 const lab=pt.querySelector(".mono"),file=u=>u.pathname.split("/").pop().replace(/\.html$/,"");
 if(R.classList.contains("pt-in")){lab.textContent=sessionStorage.ptl||"";gsap.set(pt,{clipPath:"inset(0 0 0% 0)"});R.classList.remove("pt-in");
  gsap.to(pt,{clipPath:"inset(0 0 100% 0)",duration:.8,delay:.15,ease:"power4.inOut"})}
 delete sessionStorage.pt;
 addEventListener("pageshow",e=>{if(e.persisted)gsap.set(pt,{clipPath:"inset(100% 0 0 0)"})});
 if(!RM)document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin&&u.protocol!=="file:")return;if(!(file(u) in NOMI))return;
  if(file(u)===file(location)&&u.pathname===location.pathname)return;
  e.preventDefault();closeMenu();sessionStorage.pt=1;sessionStorage.ptl=NOMI[file(u)];lab.textContent=NOMI[file(u)];
  gsap.fromTo(pt,{clipPath:"inset(100% 0 0 0)"},{clipPath:"inset(0% 0 0 0)",duration:.6,ease:"power4.inOut",onComplete:()=>location.href=a.href});
  gsap.from(pt.querySelector(".in"),{y:40,opacity:0,duration:.5,delay:.25})})}

// torna su
const up=document.getElementById("up");
if(up)up.addEventListener("click",()=>{if(typeof lenis!=="undefined"&&lenis&&!RM)lenis.scrollTo(0,{duration:1.6});else scrollTo(0,0)});

// le immagini che arrivano tardi spostano la pagina: si ricalcolano gli agganci allo scroll
{let imgRef;const rf=()=>{clearTimeout(imgRef);imgRef=setTimeout(()=>ScrollTrigger.refresh(),120)};document.querySelectorAll("img").forEach(i=>{if(!i.complete)i.addEventListener("load",rf,{once:true})});addEventListener("load",rf)}
