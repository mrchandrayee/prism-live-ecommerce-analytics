(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let paused=false,range="Live",tick=0,baseRevenue=32859;
const money=n=>"$"+Math.round(n).toLocaleString("en-US");
function toast(s){let t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),1700)}
function modal(title,body){$("#modalContent").innerHTML=`<h2>${title}</h2>${body}`;$("#modal").classList.add("open")}
function closeModal(){$("#modal").classList.remove("open")}
$("#closeModal").onclick=closeModal;$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};
function chartRevenue(){
 const svg=$("#revenueChart");let bars="",path="",forecast="";
 for(let i=0;i<56;i++){
  let v=20+Math.abs(Math.sin(i*.57+tick*.05))*27+Math.sin(i*.21)*13+((i*17)%9);
  let x=3+i*10.5,h=v;
  bars+=`<rect x="${x}" y="${104-h}" width="5.4" height="${h}" rx="1.5" fill="${i%4===0?"#28e0c7":"#159b9c"}" opacity="${.62+(i%3)*.1}"/>`;
  let yy=49+Math.sin(i*.12+tick*.018)*2.4+Math.cos(i*.07)*1.4;
  path+=(i?"L":"M")+`${x+2.7} ${yy} `;
 }
 svg.innerHTML=`<g class="gridline" stroke="#1b344d" stroke-dasharray="2 4">${[15,37,59,81,103].map(y=>`<path d="M0 ${y}H600"/>`).join("")}</g>${bars}<path d="${path}" fill="none" stroke="#eb4c9c" stroke-width="2" opacity=".9"/>`;
}
const roas=[["Creator collab",6.0],["Cart retarget",5.9],["Autumn drop",5.2],["Brand search",4.3],["Lookalike 2%",3.0],["Loyalty push",2.2]];
function renderRoas(){ $("#roasList").innerHTML=roas.map(([n,v])=>`<div class="roas-row"><span>${n}</span><div class="roas-track"><i style="width:${v/7*100}%"></i></div><b>${v.toFixed(1)}×</b></div>`).join("")}
function renderQuarter(){let vals=[24,30,35,40,47,53];$("#quarterBars").innerHTML=vals.map((v,i)=>`<div class="qbar"><i style="height:${v}%"></i><small>Q${i%4+1} '${23+i}</small></div>`).join("")}
function renderSignups(){let vals=[40,32,37,42,35,39,30],act=[25,23,26,22,19,24,18];$("#signupBars").innerHTML=vals.map((v,i)=>`<div class="signup-col"><i style="height:${v}%"></i><em style="height:${act[i]}%"></em></div>`).join("")}
function renderCustomers(){let vals=[18.4,19.9,21.8,23.1,25.2,27.6];$("#customerBars").innerHTML=vals.map((v,i)=>`<div class="customer-col ${i===5?"active":""}"><b>${v}K</b><i style="height:${v/30*35}px"></i><small>${["Apr","May","Jun","Jul","Aug","Sep"][i]}</small></div>`).join("")}
function renderLatency(){let svg=$("#latencyChart"),lines=["#20d6c0","#ed4b9a","#d2e83c"],paths=lines.map((c,j)=>{let d="";for(let i=0;i<90;i++){let x=i*6.2,y=35+Math.sin(i*.25+j*1.7)*2.5+Math.cos(i*.09+j)*1.7+j*4+Math.sin(i*1.3+j)*.9;d+=(i?"L":"M")+`${x} ${y} `}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.3"/>`}).join("");svg.innerHTML=`<g stroke="#20364d" stroke-dasharray="2 4"><path d="M0 15H560M0 35H560M0 55H560"/></g>${paths}`}
function setRange(v){range=v;$$(".range").forEach(b=>b.classList.toggle("active",b.dataset.range===v));let vals={Live:["Last 15 min · 15 s buckets","vs prior 15 min","$32,859","10.4K","$32.7K","389","3.72%","$84.41","$1K"],"24h":["Last 24 hours · 15 min buckets","vs prior 24 hours","$284,612","82.6K","$284.6K","3,286","3.61%","$86.62","$10K"],"7d":["Last 7 days · 6 h buckets","vs prior 7 days","$3,181,917","1.26M","$3.18M","37,726","2.99%","$84.33","$125K"],"30d":["Last 30 days · 1 d buckets","vs prior 30 days","$12,486,210","4.82M","$12.48M","148,290","3.08%","$84.17","$500K"]}[v];
 $("#revenueCaption").textContent=vals[0];$("#compare").textContent=vals[1];$("#revenue").textContent=vals[2];$("#sessions").textContent=vals[3];$("#regionRevenue").textContent=vals[4];$("#orders").textContent=vals[5];$("#conversion").textContent=vals[6];$("#aov").textContent=vals[7];$("#metricCaption").textContent=v==="Live"?"Last 15 min · 12-step trend":vals[0]+" · 12-step trend";$("#revenueChange").textContent=v==="Live"?"↑ +8.5%":"↑ +10.6%";chartRevenue();toast("Showing "+(v==="Live"?"live window":v+" analytics"))}
$$(".range").forEach(b=>b.onclick=()=>setRange(b.dataset.range));
function updateClock(){let d=new Date();$("#clock").textContent=d.toLocaleTimeString("en-GB",{hour12:false})}
function updateLive(){
 if(paused||range!=="Live")return;tick++;let change=(Math.random()-.34)*46;baseRevenue+=change;$("#revenue").textContent=money(baseRevenue);$("#revenueChange").textContent="↑ +"+(8.3+Math.random()*.5).toFixed(1)+"%";$("#orders").textContent=389+Math.floor(tick/2);$("#sessions").textContent=(10.4+tick*.002).toFixed(1)+"K";$("#cpu").textContent=(57+Math.floor(Math.random()*6))+"%";$("#latency").textContent=(145+Math.floor(Math.random()*9))+" ms";$("#errorRate").textContent=(.12+Math.random()*.05).toFixed(2)+"%";$("#gaugeArc").style.strokeDasharray=(174+Math.random()*12)+" 195";if(tick%3===0){let amount=(42+Math.random()*75).toFixed(2),regions=["Europe","North America","Asia-Pacific"],channels=["Organic search","Paid social","Email"];$("#latest").innerHTML=`♧　Latest order　<b>$${amount}</b>　${regions[tick%3]} · ${channels[tick%3]}`;}chartRevenue();
}
function renderAll(){renderRoas();renderQuarter();renderSignups();renderCustomers();renderLatency();chartRevenue();updateClock()}
$("#pauseBtn").onclick=()=>{paused=!paused;$("#pauseBtn").innerHTML=paused?"<span>▶</span>Resume":"<span>Ⅱ</span>Pause";$("#streaming").textContent=paused?"Paused · feed held":"Streaming · about 1 order / s";toast(paused?"Live updates paused":"Live updates resumed")};
$("#refreshBtn").onclick=()=>{tick=0;baseRevenue=32859;setRange(range);renderAll();toast("Dashboard refreshed")};
$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");let light=document.body.classList.contains("light");$("#themeBtn").innerHTML=light?"<span>☾</span>Dark":"<span>☼</span>Light";toast(light?"Light theme enabled":"Dark theme enabled")};
$("#fullBtn").onclick=async()=>{try{if(!document.fullscreenElement)await $("#app").requestFullscreen();else await document.exitFullscreen()}catch(e){toast("Fullscreen is not available in this browser")}};
$("#exportBtn").onclick=()=>{let rows=[["Metric","Value"],["Revenue",$("#revenue").textContent],["Sessions",$("#sessions").textContent],["Orders",$("#orders").textContent],["Conversion",$("#conversion").textContent],["Average order value",$("#aov").textContent],["CPU load",$("#cpu").textContent],["Latency",$("#latency").textContent]];let csv=rows.map(r=>r.join(",")).join("\n");let a=document.createElement("a"),url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.href=url;a.download="prism-commerce-analytics.csv";a.click();URL.revokeObjectURL(url);toast("CSV report exported")};
$("#shortcutsBtn").onclick=()=>modal("Keyboard shortcuts",`<p><b>Space</b> — Pause / resume live feed</p><p><b>R</b> — Refresh dashboard</p><p><b>L</b> — Toggle light / dark theme</p><p><b>F</b> — Toggle fullscreen</p><p><b>1–4</b> — Switch Live, 24H, 7D, 30D</p><button class="action" id="okModal">GOT IT</button>`);
$("#dateBtn").onclick=()=>modal("Live reporting window",`<p>The current dashboard window is <b>${range}</b>. Choose a time range from the controls in the top bar.</p><button class="action" id="okModal">CLOSE</button>`);
$("#settingsBtn").onclick=()=>modal("Dashboard settings",`<p><b>Workspace:</b> Orbit Supply Co.</p><p><b>Environment:</b> Production</p><p><b>Refresh:</b> Live simulation</p><p><b>Theme:</b> ${document.body.classList.contains("light")?"Light":"Dark"}</p><button class="action" id="okModal">CLOSE</button>`);
$("#userBtn").onclick=()=>modal("Orbit Supply Co.",`<p>PRISM commerce analytics workspace.</p><p>Signed in as: Operations admin</p><button class="action" id="okModal">CLOSE</button>`);
document.addEventListener("click",e=>{if(e.target.id==="okModal")closeModal()});
document.addEventListener("keydown",e=>{if(e.target.matches("input,textarea,select"))return;let k=e.key.toLowerCase();if(k===" "){e.preventDefault();$("#pauseBtn").click()}if(k==="r")$("#refreshBtn").click();if(k==="l")$("#themeBtn").click();if(k==="f")$("#fullBtn").click();if(["1","2","3","4"].includes(k))setRange(["Live","24h","7d","30d"][Number(k)-1]);if(k==="escape")closeModal()});
renderAll();setRange("Live");setInterval(updateClock,1000);setInterval(updateLive,1500);
})();