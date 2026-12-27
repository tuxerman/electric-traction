// Driving simulator. Illustrative model, not validated: see the notes in the page.
(()=>{
const $=id=>document.getElementById(id);
const G=9.81,TRAIL=1050,M4=112.8,M7=123;
// C4 puts 750 V and 900 A at 895 rpm (the motor's rating). ALPHA follows the shunt speeds in Bhattacharjee's Table 1.
const ALPHA=[1,0.83,0.75,0.66,0.54],C4=13.3,R4=0.12,RM=0.04,ADH4=0.25*M4*G,TEMAX7=322,PMAX7=4500;
// Rectifier overload relay (QRSI): 4000 A per block feeding three motors, so about 1333 A each. 900 A is a rating, not a trip.
const TRIP4=4000/3;
let lineV=25,vLogged=25,vAt=0; // vLogged and vAt: last voltage in the event log, and when it last changed
const res=(v,M)=>M*G*(1.2+0.01*v+0.00025*v*v)/1000;
const phi=I=>I/(I+300);
let S;
function init(){
  S={t:0,running:false,V:lineV,trace:[],lastTrace:-1,
    w4:{v:0,x:0,TE:0,n:0,mps:0,trip:false,lastAct:0,done:null,r:null,slip:false},
    w7:{v:0,x:0,TE:0,W:0,done:null,low:false,cp:false}};
  for(const id of ["log4","log7"])$(id).innerHTML="";
  vLogged=lineV;$("result").textContent="";wheelN=0;wheelHeld=false;clearTimeout(wheelT);turn(0);
  if(isAuto("w7"))teLogged=100;
  for(const k of ["w4","w7"])log(k==="w4"?"log4":"log7",`${isAuto(k)?"The computer is driving":"You are driving"} with ${lineV.toFixed(1)} kV at the pantograph`);
}
function log(which,msg,t=S.t){
  if(vLogged!==lineV)logV(); // a voltage change goes in before anything it causes
  const ul=$(which),li=document.createElement("li");
  li.innerHTML=`<span>${fmtT(t)}</span>${msg}`;ul.prepend(li);
  while(ul.children.length>8)ul.lastChild.remove();
}
const fmtT=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;
const drv={w4:"auto",w7:"auto"};
const isAuto=k=>drv[k]==="auto";

function solve4(n,mps,v,V){
  const Vsec=1000*(n/32)*(V/22.5),U0=0.9*Vsec,a=ALPHA[mps];
  if(n===0)return{I:0,U0:0,Vsec:0,Um:0,TE:0};
  const f=I=>U0-R4*I-C4*v*a*phi(I);
  let lo=0,hi=8000;
  for(let k=0;k<40;k++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}
  const I=lo,E=C4*v*a*phi(I);
  return{I,U0,Vsec,E,Um:E+RM*I,TE:6*0.94*C4*a*phi(I)*I*3.6/1000};
}
function step4(dt){
  const w=S.w4,M=M4+TRAIL;
  if(w.done&&isAuto("w4")){w.v=110;w.x+=110/3.6*dt;w.r=solve4(w.n,w.mps,110,S.V);w.TE=res(110,M);return}
  if(isAuto("w4")&&w.trip&&S.t-w.lastAct>=1){w.n--;w.mps=0;w.lastAct=S.t} // run down to 0 to reset the relay
  if(isAuto("w4")&&!w.trip&&S.t-w.lastAct>=1){
    const at=(n,m)=>solve4(n,m,w.v,S.V),ok=s=>s.I<=900&&s.Um<=750;
    const top=m=>{let n=32;while(n>0&&!ok(at(n,m)))n--;return n}; // highest notch inside both limits
    const best=top(w.mps),n0=w.n;
    const full=w.n>=best&&(best===32||at(best+1,w.mps).Um>750); // no more voltage to be had at this field
    // At full voltage, hold the notch until the current has fallen enough to weaken the field within 900 A
    const weaker=full&&w.mps<4&&w.n>=20&&at(w.n,w.mps+1);
    if(weaker&&ok(weaker)&&weaker.TE>at(w.n,w.mps).TE){w.mps++;w.lastAct=S.t;log("log4",`MPS ${w.mps}: motor field weakened to ${Math.round(ALPHA[w.mps]*100)}%`)}
    else if(w.n>best){const s=at(w.n,w.mps);w.n--;log("log4",`Notch back to ${w.n}: ${s.Um>750?"the motors were over 750 V":"the motors were over 900 A"}`)}
    else if(w.n<best){w.n++;if(w.n===1||w.n%4===0){const s=at(w.n,w.mps);log("log4",`Notch ${w.n}: motors at ${Math.round(s.Um)} V and ${Math.round(s.I)} A`)}}
    if(w.n!==n0)w.lastAct=S.t;
  }
  let r=solve4(w.n,w.mps,w.v,S.V);
  if(!w.trip&&r.I>TRIP4){w.trip=true;log("log4","Too much current. The main breaker opened and will reset at notch 0.")}
  if(w.trip){if(w.n===0){w.trip=false;log("log4","Main breaker closed again")}else r={I:0,U0:0,Vsec:0,Um:0,TE:0}}
  w.slip=r.TE>ADH4;
  const TE=Math.min(r.TE,ADH4*0.95);
  w.r=r;w.TE=TE;
  const a=(TE-res(w.v,M))/(M*1.06);
  w.v=Math.max(0,w.v+a*dt*3.6);w.x+=w.v/3.6*dt;
  if(!w.done&&w.v>=110){w.done={t:S.t,x:w.x};log("log4","Reached 110 km/h")}
}
function step7(dt){
  const w=S.w7,M=M7+TRAIL,V=S.V;
  const dem=isAuto("w7")?1:+$("te7").value/100;
  const low=V<16.5;
  if(low!==w.low){w.low=low;log("log7",low?"Voltage too low: power to the motors cut":"Voltage back in range: power restored")}
  if(w.done&&isAuto("w7")&&!low&&w.v>=110){w.v=110;w.x+=110/3.6*dt;w.W=w.TE=res(110,M);w.dem=w.TE/Math.min(TEMAX7,PMAX7*Math.min(1,V/22.5)/(110/3.6));return}
  const P=PMAX7*Math.min(1,V/22.5),vms=w.v/3.6;
  const cap=Math.min(TEMAX7,vms>0.01?P/vms:TEMAX7);
  const cp=vms>0.01&&P/vms<TEMAX7;
  if(cp&&!w.cp&&dem>0.5)log("log7",`Full power reached at ${Math.round(w.v)} km/h. Tractive effort now falls as speed rises`);
  w.cp=cp;
  w.W=dem*cap;w.TE=low?0:w.W;w.dem=dem;
  const a=(w.TE-res(w.v,M))/(M*1.06);
  w.v=Math.max(0,w.v+a*dt*3.6);w.x+=w.v/3.6*dt;
  if(!w.done&&w.v>=110){w.done={t:S.t,x:w.x};log("log7","Reached 110 km/h")}
}
function d7(){
  const w=S.w7,V=S.V,vms=w.v/3.6,TE=w.TE;
  const Pm=TE*vms,Pl=Pm/0.92;
  const rps=vms/(Math.PI*1.092)*3.6,slip=TE>1?0.4+1.2*TE/TEMAX7:0;
  const f=w.v>0.05||TE>1?3*rps+slip:0; // 6-pole motor: three electrical cycles per turn
  const Vout=TE>1||w.v>0.5?2180*Math.min(1,Math.max(f,1)/40):0;
  const It=TE>1?80+290*TE/TEMAX7:0,Ip=Vout>0?(Pm/6/0.94*1000)/(1.732*Vout*0.86):0;
  return{Pm,Pl,Iprim:Pl/V,Vsec:1269*V/25,Iw:Pl/4/(1.269*V/25),dc:V<16.5?0:2800,f,Vout,Im:Math.max(It,Ip),TE};
}

const R4rows=[["wire","Current from the wire"],["tap","Tap changer"],["rect","Rectifiers, DC out"],["emf","Motor back-EMF"],["sl","Smoothing reactors (SL)"],["fld","Motor field"],["pm","Power to the motors"],["te","Tractive effort (not shown in the cab)"]];
const R7rows=[["wire","Current from the wire"],["tr","Transformer secondary"],["lc","Line converters"],["dc","DC link"],["inv","Inverters out"],["pm","Power to the motors"],["ma","Motor current, each"]];
// Upright desk meters: [key, label, unit, min, max, ticks, coloured bands, caption]
// WAP-4 scales, bands and tags follow IRFCA's close-up of a real desk (P4_7.jpg) and a newer photo from the owner.
// The ammeter reads in kA with zero part-way up: the lower part is for braking. UA-2 also has a second scale for the auxiliary supply, left out here.
// The last item adds the unit on the face and a small red mark at the limit.
const VM=[0,900,[0,200,400,600,800],[[375,"y"],[750,"g"],[900,"r"]],[9,[[107,"V"]],"",750]];
const G4=[["ma","Motor 4<br>(A-4)","A",-1000,1500,[-1000,-500,0,500,1000,1500],[[-750,"r"],[0,"y"],[800,"g"],[1200,"o"],[1500,"r"]],[25,[[107,"kA"]],"",900]],["mv","Motor 5<br>(U-5)","V",...VM],["mw","Motor 6<br>(U-6)","V",...VM],["kv","Line<br>(UA-2)","kV",0,35,[0,10,20,30],[[17.5,"o"],[27.5,"g"],[35,"r"]],[35,[[107,"kV"]],""]]];
// WAP-7 bands, scales and lettering follow a photo of a real desk panel. The last item is [minor divisions, lettering on the face, bezel class].
const TEBE=[[0,"r"],[100,"t"]],LET=[20,[[78,"TE"],[50,"%"],[22,"BE"]],"creamy"];
const G7=[["kv","Line","kV",0,30,[0,10,20,30],[[19,"n"],[27.5,"t"],[30,"n"]],[30,[[50,"kV"]],""]],["b1","Bogie 1","%",-100,100,[-100,-50,0,50,100],TEBE,LET],["b2","Bogie 2","%",-100,100,[-100,-50,0,50,100],TEBE,LET]];
// The driver's default screen, after the ARC display manuals: W is the effort demanded, X the effort achieved.
const D7rows=[["w","TE/BE demand (W)"],["x","TE/BE actual (X)"],["ip","Primary current (IPRIM)"],["pw","Input power"]];
const scales={};
const BAND={g:"#3f8f4f",y:"#e0c040",o:"#e07b39",r:"#d0342c",t:"#1f8068",n:"transparent"};
function mkGauges(id,list){
  $(id).innerHTML=list.map(([k,l,u,min,max,ticks,bands,[div,letters,bezel,mark]=[0,[],""]])=>{
    const at=v=>(v-min)/(max-min)*100;scales[id+k]=at;
    let from=0;const band=bands?`<div class="band">${bands.map(([to,c])=>{const h=at(to)-from,s=`<i style="bottom:${from}%;height:${h}%;background:${BAND[c]}"></i>`;from=at(to);return s}).join("")}${div?`<u style="background-size:100% ${100/div}%"></u>`:""}</div>`:"";
    return `<div class="meter"><div class="gl">${l}</div><div class="face ${bezel}"><div class="travel">${band}${letters.map(([y,t])=>`<em style="bottom:${y}%">${t}</em>`).join("")}${ticks.map(t=>`<span style="bottom:${at(t)}%">${k==="ma"?Math.abs(t)/1000:Math.abs(t)}</span>`).join("")}${mark?`<s style="bottom:${at(mark)}%"></s>`:""}<b id="${id}-${k}-b"></b></div></div><div class="gv"><span id="${id}-${k}">0</span> <small>${u}</small></div></div>`}).join("");
}
function setGauge(id,k,val,state){
  $(`${id}-${k}`).textContent=k==="kv"?val.toFixed(1):r0(val);
  $(`${id}-${k}-b`).style.bottom=Math.max(0,Math.min(100,scales[id+k](val)))+"%";
  $(`${id}-${k}`).parentElement.className="gv"+(state?" "+state:"");
}
// Round speedometer, 0 to 180 km/h over 270 degrees
function mkSpeedo(k){
  const p=(v,R)=>{const a=(135+v*1.5)*Math.PI/180;return[100+R*Math.cos(a),100+R*Math.sin(a)]};
  let s="";
  for(let v=0;v<=180;v+=10){const [a,b]=p(v,82),[c,d]=p(v,v%20?76:70);s+=`<path d="M${a} ${b}L${c} ${d}"/>`;if(v%20===0){const [x,y]=p(v,56);s+=`<text x="${x}" y="${y+4}">${v}</text>`}}
  $("sp"+k).innerHTML=`<circle cx="100" cy="100" r="97" class="rim"/><circle cx="100" cy="100" r="87" class="dface"/>${s}<g id="nd${k}"><path d="M100 100L${p(0,74).join(" ")}" class="needle"/></g><circle cx="100" cy="100" r="8" class="rim"/>`;
}
const setSpeedo=(k,v)=>$("nd"+k).setAttribute("transform",`rotate(${Math.min(180,v)*1.5} 100 100)`);
function mkRows(id,rows){
  $(id).innerHTML=rows.map(([k,l])=>`<div class="row"><div class="rl">${l}</div><div class="rv" id="${id}-${k}">–</div><div class="m"><i id="${id}-${k}-m"></i></div></div>`).join("");
}
function setRow(id,k,txt,frac,bad,warn){
  $(`${id}-${k}`).textContent=txt;
  const m=$(`${id}-${k}-m`);m.style.width=Math.max(0,Math.min(1,frac))*100+"%";
  m.className=bad?"bad":warn?"warnm":"";
}
const r0=n=>Math.round(n).toLocaleString("en-IN");
// The handwheel rests at N. It turns to + or - for each notch, then springs back.
let wheelN=0,wheelT=null,wheelHeld=false;
function turn(d){$("wheel4").style.transform=`rotate(${d*42}deg)`}
function nudge(d){turn(d);clearTimeout(wheelT);if(!wheelHeld)wheelT=setTimeout(()=>turn(0),220)}
function render(){
  $("clock").textContent=fmtT(S.t);
  $("simrun").textContent=S.t===0?"Start":"Restart";
  const sp=$("simpause");sp.textContent=S.running||S.t===0?"Pause":"Resume";sp.disabled=!S.running&&S.t===0;
  const w=S.w4,r=w.r||{I:0,U0:0,Vsec:0,Um:0,TE:0},V=S.V;
  $("v4").textContent=r0(w.v);$("n4out").textContent=`${w.n} of 32`;
  [...$("ladder").children].forEach((c,i)=>c.classList.toggle("on",i<w.n));
  for(const b of document.querySelectorAll("[data-mps]"))b.setAttribute("aria-pressed",String(+b.dataset.mps===w.mps));
  const P4=6*r.Um*r.I/1000;
  setRow("r4","wire",`${r0(P4/0.97/V/0.85)} A · pf 0.85`,P4/0.97/V/0.85/260);
  setRow("r4","tap",`notch ${w.n} · ${r0(r.Vsec)} V AC`,w.n/32);
  setRow("r4","rect",`${r0(r.U0)} V`,r.U0/1100);
  setRow("r4","emf",r.E?`${r0(r.E)} V · gap ${r0(r.U0-r.E)} V`:"0 V",(r.E||0)/1100);
  setRow("r4","sl",`${r0(3*r.I)} A per bogie`,3*r.I/3000);
  setRow("r4","fld",`${Math.round(ALPHA[w.mps]*100)}% · MPS ${w.mps}`,ALPHA[w.mps]);
  setRow("r4","pm",`${r0(P4)} kW`,P4/5000);
  setRow("r4","te",`${r0(w.TE)} kN`,w.TE/330,w.slip);
  const mvs=r.Um>750?"bad":r.Um>720?"warnm":"";
  setGauge("g4","mv",r.Um,mvs);setGauge("g4","mw",r.Um,mvs);
  setGauge("g4","ma",r.I,r.I>1000?"bad":r.I>900?"warnm":"");
  setGauge("g4","kv",V);
  setSpeedo(4,w.v);$("nr4").textContent=w.n;if(w.n!==wheelN){nudge(Math.sign(w.n-wheelN));wheelN=w.n}
  $("w4").textContent=w.trip?"Too much current. The main breaker is open. Go back to notch 0 to reset it.":w.slip?"The wheels are slipping. The tractive effort is more than the rails can hold.":r.Um>750?"Motor voltage is above 750 V. Drop a notch or use the MPS lever.":r.I>900?"Motor current is above 900 A. Let the train gain speed before the next notch.":"";
  const d=d7(),w7=S.w7;
  $("v7").textContent=r0(w7.v);
  if(isAuto("w7")){$("te7").value=Math.round((w7.dem??1)*100);if(+$("te7").value!==teLogged)logTe()}
  $("te7out").textContent=`${Math.round((w7.dem??(+$("te7").value/100))*100)}%`;
  setRow("r7","wire",`${r0(d.Iprim)} A · pf 1.00`,d.Iprim/260);
  setRow("r7","tr",`${r0(d.Vsec)} V AC · no taps`,d.Vsec/1523);
  setRow("r7","lc",`${r0(d.Iw)} A per winding`,d.Iw/1142);
  setRow("r7","dc",d.dc?"2800 V · held steady":"0 V · tripped",d.dc/2800,!d.dc);
  setRow("r7","inv",`${d.f.toFixed(1)} Hz · ${r0(d.Vout)} V`,d.f/175);
  setRow("r7","pm",`${r0(d.Pm/0.94)} kW`,d.Pm/0.94/5000);
  setRow("d7","w",`${r0(w7.W)} kN`,w7.W/TEMAX7);
  setRow("d7","x",`${r0(d.TE)} kN`,d.TE/TEMAX7);
  setRow("d7","ip",`${r0(d.Iprim)} A`,d.Iprim/300);
  setRow("d7","pw",`${r0(d.Pl)} kW`,d.Pl/(PMAX7/0.92));
  setRow("r7","ma",`${r0(d.Im)} A · 370 rated`,d.Im/540,d.Im>540,d.Im>370.5);
  setGauge("g7","b1",d.TE/TEMAX7*100);setGauge("g7","b2",d.TE/TEMAX7*100);
  setGauge("g7","kv",V,V<16.5?"bad":V<22.5?"warnm":"");
  setSpeedo(7,w7.v);
  $("w7").textContent=w7.low?"Power to the motors is cut because the supply is below 16.5 kV.":V<22.5&&w7.TE>0?`Power is limited to ${Math.round(100*V/22.5)}% but the DC link still holds 2,800 V.`:"";
  for(const b of [$("n4up"),$("n4dn"),...document.querySelectorAll("[data-mps]")])b.disabled=isAuto("w4");
  $("te7").disabled=isAuto("w7");
  for(const b of document.querySelectorAll("[data-drv]"))b.setAttribute("aria-pressed",String(drv[b.dataset.drv]===b.dataset.v));
  draw();
}
function tokens(){const cs=getComputedStyle(document.documentElement);return k=>cs.getPropertyValue(k).trim()}
function canvasFit(c){const dpr=window.devicePixelRatio||1,w=c.clientWidth,h=220;if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);return{x,w,h}}
function axes(x,w,h,T,xmax,ymax,xt,yt,xl,yl){
  const L=40,B=26,Tp=10,R=20;x.clearRect(0,0,w,h);x.font="11px "+T("--body");x.fillStyle=T("--muted");x.strokeStyle=T("--line");x.lineWidth=1;
  const X=v=>L+(w-L-R)*v/xmax,Y=v=>h-B-(h-B-Tp)*v/ymax;
  for(const v of yt){x.beginPath();x.moveTo(L,Y(v));x.lineTo(w-R,Y(v));x.stroke();x.fillText(v,4,Y(v)+4)}
  for(const v of xt){x.textAlign="center";x.fillText(xl(v),X(v),h-8);x.textAlign="start"}
  return{X,Y};
}
function draw(){
  const T=tokens();
  let {x,w,h}=canvasFit($("ch1"));
  const tmax=Math.max(240,Math.ceil(S.t/60)*60);
  const xt=[];for(let v=0;v<=tmax;v+=tmax>360?120:60)xt.push(v);
  let A=axes(x,w,h,T,tmax,120,xt,[0,40,80,110],v=>fmtT(v));
  x.setLineDash([4,4]);x.strokeStyle=T("--muted");x.beginPath();x.moveTo(A.X(0),A.Y(110));x.lineTo(A.X(tmax),A.Y(110));x.stroke();x.setLineDash([]);
  for(const [k,c] of [["v4","--power"],["v7","--aux"]]){x.strokeStyle=T(c);x.lineWidth=2.5;x.beginPath();S.trace.forEach((p,i)=>{const px=A.X(p.t),py=A.Y(p[k]);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
  ({x,w,h}=canvasFit($("ch2")));
  A=axes(x,w,h,T,120,350,[0,30,60,90,120],[0,100,200,300],v=>String(v));
  for(const [kv,kt,c] of [["v4","te4","--power"],["v7","te7","--aux"]]){x.strokeStyle=T(c);x.lineWidth=2.5;x.beginPath();S.trace.forEach((p,i)=>{const px=A.X(p[kv]),py=A.Y(p[kt]);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
}
let last=null;
function frame(ts){
  if(!S.running){last=null;return}
  const dtr=last==null?0:Math.min(0.1,(ts-last)/1000);last=ts;
  let sim=dtr*+$("tscale").value;
  while(sim>1e-6){const dt=Math.min(0.05,sim);sim-=dt;S.t+=dt;step4(dt);step7(dt);
    if(S.t-S.lastTrace>=0.5){S.lastTrace=S.t;S.trace.push({t:S.t,v4:S.w4.v,v7:S.w7.v,te4:S.w4.TE,te7:S.w7.TE})}}
  if(S.w4.done&&S.w7.done&&isAuto("w4")&&isAuto("w7")&&S.t>Math.max(S.w4.done.t,S.w7.done.t)+10){S.running=false;$("simpause").textContent="Resume"}
  const parts=[];
  for(const [n,w] of [["WAP-7",S.w7],["WAP-4",S.w4]])if(w.done)parts.push(`${n} reached 110 km/h in ${fmtT(w.done.t)} over ${(w.done.x/1000).toFixed(1)} km.`);
  $("result").textContent=parts.join(" ");
  render();
  if(S.running)requestAnimationFrame(frame);
}
function start(){if(!S.running){S.running=true;$("simpause").textContent="Pause";requestAnimationFrame(frame)}}
$("ladder").innerHTML=Array.from({length:32},()=>"<i></i>").join("");
mkRows("r4",R4rows);mkRows("r7",R7rows);mkGauges("g4",G4);mkGauges("g7",G7);mkRows("d7",D7rows);mkSpeedo(4);mkSpeedo(7);
// If the dials are not fully on screen when a run starts, bring them up under the control bar.
function showGauges(){
  const grid=document.querySelector(".simgrid"),d=grid.querySelector(".gauges").getBoundingClientRect(),bar=$("simbar").offsetHeight;
  const low=innerWidth<1100?d.bottom:$("n4up").getBoundingClientRect().bottom; // side by side, the controls should be in view too
  if(low>innerHeight||d.top<bar)scrollTo({top:grid.getBoundingClientRect().top+scrollY-bar-8});
}
$("simrun").onclick=()=>{init();start();showGauges()};
$("simpause").onclick=()=>{if(S.running){S.running=false;$("simpause").textContent="Resume";render()}else start()};
$("simreset").onclick=()=>{S.running=false;init();render()};
function zone(V){
  const p=Math.round(100*Math.abs(V/25-1)),four=`The WAP-4's motors get ${p}% ${V<25?"less":"more"} voltage than normal at the same notch.`;
  if(V<16.5)return `Too low for the WAP-7's converters. They have cut power to the motors. ${four}`;
  if(V===16.5)return "The lowest voltage the WAP-7's converters can use.";
  if(V<22.5)return `The WAP-7 is limited to ${Math.round(100*V/22.5)}% of its power. ${four}`;
  if(V<25)return `The WAP-7 still has full power. ${four}`;
  return V===25?"Normal voltage.":four;
}
// Log a control change once it settles, so a held button or a dragged slider gives one entry.
const settle=(key,fn)=>{clearTimeout(settle[key]);settle[key]=setTimeout(fn,700)};
let teLogged=+$("te7").value;
// the slider moves in 5% steps, so the auto-driver logs once per step it actually moves
function logTe(){
  const v=+$("te7").value;if(v===teLogged)return;
  const auto=isAuto("w7");
  log("log7",`Throttle ${teLogged}% → ${v}%${auto&&S.w7.done?", to hold 110 km/h":""}`);teLogged=v;
}
function logV(){
  const a=vLogged,b=lineV;if(a===b)return;vLogged=b;
  const pct=Math.round(100*Math.abs(b/a-1)),head=`Pantograph ${a.toFixed(1)} → ${b.toFixed(1)} kV`;
  log("log4",`${head}: motor supply ${b>a?"up":"down"} ${pct}% at the same notch`,vAt);
  log("log7",`${head}: `+(b<16.5?"power to the motors cut":b<22.5?`power limited to ${Math.round(100*b/22.5)}%, DC link steady`:"full power, DC link steady"),vAt);
}
function setV(v){
  v=Math.round(Math.min(27.5,Math.max(16,v))*10)/10;if(v===lineV)return;
  lineV=v;S.V=v;vAt=S.t;$("oheout").textContent=v.toFixed(1)+" kV";$("ohezone").textContent=zone(v);
  $("ohedn").disabled=v<=16;$("oheup").disabled=v>=27.5;
  settle("v",logV);
  render();
}
for(const [id,d] of [["ohedn",-0.1],["oheup",0.1]]){
  const b=$(id);let t=null;const stop=()=>{clearTimeout(t);clearInterval(t);t=null};
  b.addEventListener("pointerdown",e=>{if(e.button)return;setV(lineV+d);stop();t=setTimeout(()=>{t=setInterval(()=>{if(b.disabled)return stop();setV(lineV+d)},60)},400)});
  for(const ev of ["pointerup","pointerleave","pointercancel","blur"])b.addEventListener(ev,stop);
  b.addEventListener("click",e=>{if(e.detail===0)setV(lineV+d)});
}
$("ohenom").onclick=()=>setV(25);
$("ohezone").textContent=zone(lineV);
function notch(d){
  const w=S.w4,n=Math.max(0,Math.min(32,w.n+d));
  if(n!==w.n){w.n=n;log("log4",`Notch ${n}`)}
  if(d>0&&!S.running)start();
  render();
}
// One notch per turn, however long it is held, as the notch-to-notch relay (Q52) ensures on the locomotive
for(const [id,d] of [["n4dn",-1],["n4up",1]]){
  const b=$(id),release=()=>{if(wheelHeld){wheelHeld=false;clearTimeout(wheelT);wheelT=setTimeout(()=>turn(0),120)}};
  b.addEventListener("pointerdown",e=>{if(e.button||b.disabled)return;wheelHeld=true;clearTimeout(wheelT);turn(d);notch(d)});
  for(const ev of ["pointerup","pointerleave","pointercancel","blur"])b.addEventListener(ev,release);
  b.addEventListener("keydown",e=>{if(e.repeat&&e.key==="Enter")e.preventDefault()});
  b.addEventListener("click",e=>{if(e.detail===0){nudge(d);notch(d)}});
}
for(const b of document.querySelectorAll("[data-mps]"))b.onclick=()=>{const m=+b.dataset.mps;if(m>0&&S.w4.n<20){$("w4").textContent="The MPS lever can be used only from notch 20.";return}S.w4.mps=m;log("log4",`MPS ${m}: field ${Math.round(ALPHA[m]*100)}%`);render()};
$("te7").oninput=()=>{S.w7.dem=+$("te7").value/100;if(!S.running&&S.w7.dem>0)start();render();
  settle("te",logTe)};
for(const b of document.querySelectorAll("[data-drv]"))b.onclick=()=>{
  const k=b.dataset.drv,v=b.dataset.v;if(drv[k]===v)return;drv[k]=v;
  if(k==="w7"&&v==="me"){S.w7.dem=+$("te7").value/100;teLogged=+$("te7").value}
  // a person can't keep up at 10x, so drop to real time when someone takes over
  if(v==="me"&&+$("tscale").value>1)$("tscale").value="1";
  log(k==="w4"?"log4":"log7",v==="me"?"You are now driving":"The computer is now driving");render()};
addEventListener("resize",()=>draw());
// the two locos open and close the same section together, so they stay comparable
for(const d of document.querySelectorAll("details[data-pair]"))d.addEventListener("toggle",()=>{for(const o of document.querySelectorAll(`details[data-pair="${d.dataset.pair}"]`))o.open=d.open});
init();render();
})();
