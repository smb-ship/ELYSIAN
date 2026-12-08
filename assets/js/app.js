(()=>{
const C=window.ELYSIAN,M="public/media/",pg=document.body.dataset.page,main=document.getElementById("main"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const PAGES=[["index.html","Home"],["destination.html","The Destination"],["worlds.html","The Three Worlds"],["residences.html","Residences"],["experiences.html","Experiences"],["philosophy.html","Our Philosophy"],["gallery.html","Gallery"],["contact.html","Private Inquiries"]];
const cur=location.pathname.split("/").pop()||"index.html";
const srcset=s=>s.split(",").map(x=>M+x.trim()).join(",");
const fig=(e,cls="",sizes="(max-width:800px) 100vw,60vw")=>{const v=!!e.video,p=v?e.poster:e.file;
 return `<figure class="m tone-${e.tone||"within"} reveal ${cls}" data-lb data-kind="${v?"video":"image"}" data-src="${M+(v?e.video:e.file)}" data-webm="${e.webm?M+e.webm:""}" data-poster="${v?M+e.poster:""}" data-cap="${e.caption||e.alt||""}" data-label="${v?e.video:e.file}" tabindex="0" role="button" aria-label="${v?"Play film: ":"Enlarge: "}${e.caption||e.alt||""}"><img src="${M+p}" ${e.srcset&&!v?`srcset="${srcset(e.srcset)}" sizes="${sizes}"`:""} alt="${v?"":e.alt||""}" loading="lazy" decoding="async">${v?'<span class="play"></span>':""}</figure>`};
const foot=`<footer><a class="logo" href="index.html">ELYSIAN</a><p>${C.notice}</p></footer>`;
const head=(t,p)=>`<section class="pagehead"><h1>${t}</h1>${p?`<p class="lead">${p}</p>`:""}</section>`;
const resRow=r=>`<a class="res" href="residence.html?id=${r.id}">${fig(r.images.find(i=>!i.video)||r.images[0],"","(max-width:800px) 100vw,58vw").replace(/<figure/,"<figure").replace(' data-lb','').replace(' role="button"','').replace(' tabindex="0"','')}<div class="t"><span class="small">${r.world} · ${r.size}</span><h2>${r.name}</h2><p>${r.summary}</p></div></a>`;
const worldRow=w=>`<article class="world" id="${w.id}">${fig(w.image)}<div class="t"><h2>${w.name}</h2><p class="lead">${w.line}</p><p>${w.text}</p><a class="btn" href="residences.html#${w.id}">View residences</a></div></article>`;
const V={
home(){const h=C.hero;return `<section class="hero" id="hero"><div class="poster"></div><div class="scenes" aria-hidden="true">${[1,2,3,4,5].map(i=>`<div class="scene s${i}"></div>`).join("")}</div><video muted loop playsinline autoplay preload="metadata" poster="${M+h.poster}" aria-hidden="true"><source src="${M+h.webm}" type="video/webm"><source src="${M+h.mp4}" type="video/mp4"></video><div class="txt"><h1>${h.headline.split(" ").map((w,i)=>`<span style="animation-delay:${.3+i*.18}s">${w}&nbsp;</span>`).join("")}</h1><p>${h.sub}</p></div><div class="scroll" aria-hidden="true"></div></section>
<section class="sec"><p class="lead">ELYSIAN is a private world that exists between dreaming and waking. It has three environments, and every stay is built around one of them.</p></section>
<section class="sec" style="padding-top:0">${C.worlds.map(worldRow).join("")}</section>
<section class="sec" style="padding-top:0"><h2 style="margin-bottom:60px">Residences</h2>${C.residences.slice(0,2).map(resRow).join("")}<a class="btn" href="residences.html">All residences</a></section>
<section class="sec" style="text-align:center;border-top:1px solid rgba(233,238,234,.15)"><h2>Begin a private inquiry</h2><p style="margin:26px auto 40px">Tell us when you would like to arrive. Nothing is booked here; this is a concept.</p><a class="btn" href="contact.html">Enquire</a></section>`},
destination(){return head("The Destination","An island of three climates, reached only by sea-glider.")+`<section class="sec" style="padding-top:20px"><div class="map" id="map"><svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 56V38c8-4 14 0 20-3s10-8 18-6 10 8 16 4 8-14 16-14 10 6 16 2 10-2 14 0v35z" fill="#143d37" opacity=".7"/><path d="M0 56V46c10-3 18 2 28-1s16-6 26-3 18 5 28 0 14-2 18 0v14z" fill="#0b2420"/><circle cx="68" cy="9" r="3" fill="#e9eeea" opacity=".5"/></svg>${C.hotspots.map((h,i)=>`<button class="pin" style="left:${h.x}%;top:${h.y}%" data-i="${i}" aria-pressed="false" aria-label="${h.name}"></button>`).join("")}</div><div class="panel" id="panel" aria-live="polite"><p class="small">Select a point on the map to explore the island.</p></div></section>`},
worlds(){return head("The Three Worlds","Choose an environment. Each has its own architecture, climate and silence.")+`<section class="sec" style="padding-top:40px">${C.worlds.map(worldRow).join("")}</section>`},
residences(){return head("Residences","Four private residences. None shares a wall.")+`<section class="sec" style="padding-top:40px">${C.residences.map(r=>`<div id="${r.tone}"></div>`+resRow(r)).join("")}</section>`},
residence(){const id=new URLSearchParams(location.search).get("id"),r=C.residences.find(x=>x.id===id);if(!r)return head("Residence not found","Choose one from the list.")+`<section class="sec"><a class="btn" href="residences.html">All residences</a></section>`;document.title=r.name+" — ELYSIAN (a fictional concept)";
 return head(r.name,r.summary)+`<section class="sec" style="padding-top:20px"><p class="small">${r.world}</p><div class="specs"><div><b>${r.size}</b>Interior</div><div><b>${r.guests}</b>Guests</div><div><b>${r.feature}</b>Signature</div></div><p style="max-width:60ch;margin-bottom:60px">${r.description}</p><div class="cols">${r.images.map(i=>fig(i,"wide","(max-width:800px) 100vw,50vw")).join("")}</div><p style="margin-top:60px"><a class="btn" href="contact.html?r=${r.id}">Enquire about ${r.name}</a></p></section>`},
experiences(){return head("Experiences","Arranged privately, and never advertised.")+`<section class="sec" style="padding-top:40px">${C.experiences.map(e=>`<article class="exp">${fig(e.media)}<div class="t"><span class="small">${e.world}</span><h2>${e.name}</h2><p>${e.text}</p></div></article>`).join("")}</section>`},
philosophy(){return head("Our Philosophy","Four decisions that shape everything we build.")+`<section class="sec" style="padding-top:40px">${C.philosophy.map(p=>`<div class="phil"><h2>${p[0]}</h2><p>${p[1]}</p></div>`).join("")}</section>`},
gallery(){return head("Gallery","Stills and films from the three worlds.")+`<section class="sec" style="padding-top:0"><div class="filters" role="group" aria-label="Filter by world">${[["all","All"],["above","The Above"],["within","The Within"],["beyond","The Beyond"]].map((f,i)=>`<button data-f="${f[0]}" aria-pressed="${!i}">${f[1]}</button>`).join("")}</div><div class="mason" id="mason" style="margin-top:40px"></div></section>`},
contact(){return head("Private Inquiries","Tell us a little. A reply comes within two days, in this fiction.")+`<section class="sec" style="padding-top:20px"><form id="f" novalidate><div class="row"><label>Name<input name="name" required autocomplete="name"><span class="err"></span></label><label>Email<input name="email" type="email" required autocomplete="email"><span class="err"></span></label></div><label>Residence<select name="res"><option value="">No preference</option>${C.residences.map(r=>`<option value="${r.id}">${r.name}</option>`).join("")}</select></label><div class="row"><label>Arrival<input name="a" type="date"></label><label>Departure<input name="d" type="date"></label></div><label>Your message<textarea name="msg" rows="5"></textarea></label><div><button class="btn" type="submit">Send inquiry</button></div></form><div id="done" hidden><h2>Thank you.</h2><p style="margin-top:20px" id="donetxt"></p></div></section>`}
};
main.innerHTML=(V[pg]||V.home)()+foot;
/* nav */
document.body.insertAdjacentHTML("afterbegin",`<header class="top"><a class="logo" href="index.html" aria-label="ELYSIAN home">ELYSIAN</a><button class="menubtn" aria-expanded="false" aria-controls="menu">MENU</button></header><nav class="menu" id="menu" aria-label="Main">${PAGES.map(p=>`<a href="${p[0]}" ${p[0]===cur?'aria-current="page"':""}>${p[1]}</a>`).join("")}<button class="menubtn close">CLOSE</button></nav><div id="lb" role="dialog" aria-modal="true" aria-label="Viewer"><button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button><div class="st"></div><div class="cap"></div></div>`);
const menu=document.getElementById("menu"),mb=document.querySelector(".top .menubtn"),setMenu=o=>{menu.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);if(o)menu.querySelector("a").focus();else mb.focus()};
mb.onclick=()=>setMenu(true);menu.querySelector(".close").onclick=()=>setMenu(false);
/* page transitions */
requestAnimationFrame(()=>document.body.classList.add("in"));
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.metaKey||e.ctrlKey)return;const u=new URL(a.href,location);if(u.origin!==location.origin||u.pathname===location.pathname&&u.search===location.search)return;e.preventDefault();document.body.classList.replace("in","out");setTimeout(()=>location.href=a.href,RM?0:450)});
addEventListener("pageshow",e=>{if(e.persisted)document.body.className="in"});
/* missing media fallback */
const miss=img=>{const f=img.closest(".m");if(f&&!f.classList.contains("missing")){f.classList.add("missing");img.remove()}};
document.addEventListener("error",e=>{if(e.target.tagName==="IMG")miss(e.target)},true);
document.querySelectorAll(".m img").forEach(i=>{if(i.complete&&!i.naturalWidth)miss(i)});
/* reveals */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
const watch=()=>document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el));watch();
/* hero video / poster / fallback */
const hero=document.getElementById("hero");if(hero){const v=hero.querySelector("video");
 v.addEventListener("loadeddata",()=>hero.classList.add("live"));v.addEventListener("error",()=>{},true);
 const im=new Image();im.onload=()=>{hero.querySelector(".poster").style.backgroundImage=`url(${im.src})`;hero.classList.add("has-poster")};im.src=M+C.hero.poster;
 if(v.play)v.play().catch(()=>{});
 if(!RM)addEventListener("scroll",()=>{const y=scrollY;if(y<innerHeight)hero.querySelector(".txt").style.transform=`translateY(${y*.18}px)`},{passive:true})}
/* map */
const map=document.getElementById("map");if(map)map.addEventListener("click",e=>{const b=e.target.closest(".pin");if(!b)return;map.querySelectorAll(".pin").forEach(x=>x.setAttribute("aria-pressed",x===b));const h=C.hotspots[b.dataset.i];document.getElementById("panel").innerHTML=`<span class="small">${h.world}</span><h3>${h.name}</h3><p style="margin-top:10px">${h.text}</p>`});
/* gallery */
const mason=document.getElementById("mason");if(mason){const draw=f=>{mason.innerHTML=C.gallery.filter(g=>f==="all"||g.world===f).map(g=>fig(g,"","(max-width:800px) 100vw,33vw")).join("");watch();document.querySelectorAll("#mason .m").forEach(x=>{});};draw("all");
 document.querySelector(".filters").onclick=e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw(b.dataset.f)}}
/* lightbox */
const lb=document.getElementById("lb"),st=lb.querySelector(".st"),cp=lb.querySelector(".cap");let list=[],ix=0,opener;
const show=i=>{ix=(i+list.length)%list.length;const f=list[ix],d=f.dataset;st.innerHTML="";
 if(d.kind==="video"){st.innerHTML=`<video controls playsinline autoplay poster="${d.poster}"><source src="${d.webm||""}" type="video/webm"><source src="${d.src}" type="video/mp4"></video>`;const v=st.firstChild;v.querySelector("source:last-child").addEventListener("error",()=>{st.innerHTML=`<div class="ph">Video file not found.<br>Add it at ${d.label.startsWith("videos")?"public/media/"+d.label:d.label}</div>`})}
 else{const im=new Image();im.alt=d.cap;im.onerror=()=>{st.innerHTML=`<div class="ph">Image not found.<br>Add it at public/media/${d.label}</div>`};im.src=d.src;st.appendChild(im)}
 cp.textContent=d.cap;lb.querySelectorAll(".pv,.nx").forEach(b=>b.style.display=list.length>1?"":"none")};
const open=f=>{opener=f;list=[...f.closest("main").querySelectorAll("[data-lb]")];show(list.indexOf(f));lb.classList.add("open");lb.querySelector(".x").focus();document.body.style.overflow="hidden"};
const close=()=>{lb.classList.remove("open");st.innerHTML="";document.body.style.overflow="";opener&&opener.focus()};
document.addEventListener("click",e=>{const f=e.target.closest("[data-lb]");if(f&&!lb.contains(e.target))open(f)});
document.addEventListener("keydown",e=>{const f=e.target.closest&&e.target.closest("[data-lb]");if(f&&(e.key==="Enter"||e.key===" ")){e.preventDefault();open(f)}
 if(menu.classList.contains("open")&&e.key==="Escape")setMenu(false);if(!lb.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowRight")show(ix+1);if(e.key==="ArrowLeft")show(ix-1)});
lb.querySelector(".x").onclick=close;lb.querySelector(".pv").onclick=()=>show(ix-1);lb.querySelector(".nx").onclick=()=>show(ix+1);lb.addEventListener("click",e=>{if(e.target===lb||e.target===st)close()});
/* contact form */
const f=document.getElementById("f");if(f){const q=new URLSearchParams(location.search).get("r");if(q)f.res.value=q;
 f.onsubmit=e=>{e.preventDefault();let ok=1;[["name",v=>v.trim(),"Enter your name."],["email",v=>/^\S+@\S+\.\S+$/.test(v),"Enter a valid email address."]].forEach(([n,t,m])=>{const el=f[n],er=el.parentNode.querySelector(".err");const g=t(el.value);er.textContent=g?"":m;el.setAttribute("aria-invalid",!g);if(!g)ok=0});
  if(f.a.value&&f.d.value&&f.d.value<f.a.value){ok=0;alert("Departure must be after arrival.")}
  if(!ok)return;f.hidden=true;document.getElementById("donetxt").textContent=`Thank you, ${f.name.value.trim()}. In a real project this message would go to your inbox. This concept has no server, so nothing was sent.`;document.getElementById("done").hidden=false}}
})();
