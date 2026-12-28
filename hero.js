// Opening artwork on the home page.
{
// A flat illustration, not a technical drawing. Shapes and side details follow side-on photographs of both locomotives.
// Trains are drawn in decimetres, nose at x = 0, running back along +x, with the rail at y = 0 and up as negative y.
const cream="#f7ecd0",maroon="#8e2029",ink="#1b2a30",under="#2b3338",steel="#aab4b6",glass="#22343c",pan="#d99a2b";
const art=document.getElementById("heroart");
const P=(d,f,x="")=>`<path d="${d}" fill="${f}" ${x}/>`;
const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r?` rx="${r}"`:""}/>`;
const L=(d,c,w,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
const wheel=x=>`<circle cx="${x}" cy="-5.4" r="5.4" fill="#4a5357"/><circle cx="${x}" cy="-5.4" r="3.7" fill="#7f8a8d"/><circle cx="${x}" cy="-5.4" r="1.3" fill="${under}"/>`;
// The gap under a vehicle is painted in the field's own green, so that a pole behind the train never shows between the wheels.
const below=(n,f)=>R(9,-12,n-18,f===NEAR?11.6:11.4,f),FAR="#9bb87e",NEAR="#689c61";
// Bogie: wheels, then a frame that dips between the axles.
const bogie=(c,axles,f)=>axles.map(a=>wheel(c+a)).join("")+P(`M${c+axles[0]-6} -11H${c+axles.at(-1)+6}V-7.6H${c+axles.at(-1)+3}L${c+axles.at(-1)-3} -5.6H${c+axles[0]+3}L${c+axles[0]-3} -7.6H${c+axles[0]-6}z`,f);
// Single-arm pantograph: up = raised to the wire at 57 dm, k = which way the knee points (always towards the middle of the locomotive).
const panto=(x,top,up,k)=>R(x-7,-top-2.4,14,1.2,ink)+R(x-5,-top-1.4,1.4,1.6,ink)+R(x+4,-top-1.4,1.4,1.6,ink)+(up
  ?L(`M${x-4*k} ${-top-2.6}L${x+7*k} ${-top-8}L${x-3*k} -56.4`,pan,1.1,'stroke-linejoin="round"')+L(`M${x-7*k} -56.6H${x+k}`,ink,1.1)
  :L(`M${x-7*k} ${-top-3.4}L${x+8*k} ${-top-4.4}M${x-9*k} ${-top-4.8}H${x-2*k}`,pan,1.1));
const insulators=(xs,top)=>L(`M${xs[0]} ${-top-3.6}H${xs.at(-1)}`,ink,.5)+xs.map(x=>R(x-.6,-top-3.6,1.2,3.8,"#7a4032")).join("");
// Mirror a detail so that both ends of a locomotive match.
const both=(len,s)=>s+`<g transform="matrix(-1 0 0 1 ${len} 0)">${s}</g>`;

function wap4(){
  const n=188,lou=[];
  for(let i=0;i<10;i++){const x=32.5+i*12.6;lou.push(R(x,-29.4,9.4,7,"#6d161e")+L([1,2,3,4].map(k=>`M${x+.8} ${-29.4+k*1.4}h7.8`).join(""),"#a9444a",.45))}
  const ovals=[0,1,2,3,4,5].map(i=>R(33.5+i*22.68,-34.6,7.4,2.6,glass,1.3)).join("");
  return below(n,FAR)+P(`M2 -15.4H${n-2}L${n-4} -4H${n-13}V-9H13V-4H4z`,under)
  +R(70,-10,20,6.6,"#3d474b")+R(92,-10,25,7.4,"#4a5458")
  +bogie(38,[-18,0,18],"#5d4a42")+bogie(n-38,[-18,0,18],"#5d4a42")
  // body and roof: the straight slope runs from the headstock to the cab roof at both ends
  +P(`M25 -39.4L28 -41H${n-28}L${n-25} -39.4V-37H25z`,"#c3cbcb")
  +P(`M0 -15L9.6 -39H${n-9.6}L${n} -15z`,maroon)
  +R(25.5,-37.6,n-51,1.4,"#d5dbd9")
  +P(`M.0 -15L.96 -17.4H${n-.96}L${n} -15z`,"#6d161e")
  +P(`M1.6 -19H${n-1.6}L${n-2.96} -22.4H2.96z`,cream)
  +both(n,P("M8.8 -39Q9.6 -41.6 13 -42H24.5L27 -39z","#c3cbcb")
    +P("M6.2 -30.6L8.9 -37.3H10.3V-30.6z",glass)
    +P("M11.8 -30.6V-37H16.2V-30.6z",glass)
    +L("M18.2 -15.4V-38H24.6V-15.4","#5f1219",.5)+R(19.6,-36.6,3.6,6,glass,.4)
    +R(-4,-12.6,5,1.4,ink)+R(-4.6,-14.2,1.2,4.6,ink))
  +R(9.6,-44.4,4.4,3,"#dfe4e2",.8)+R(9,-44,1.4,2.2,"#fff3c4",.5)
  +lou.join("")+ovals
  +P("M84 -41L87 -44H101L104 -41z",steel)
  +insulators([58,70,80,108,120,130],41)+panto(42,41,false,1)+panto(n-42,41,true,-1);
}

function wap7(){
  const n=205,grille=(x,w,nx)=>R(x-.8,-35.4,w+1.6,11.6,"#c9c6b8")+R(x,-34.6,w,10,"#55483f")
    +L(Array.from({length:nx-1},(_,i)=>`M${x+w*(i+1)/nx} -34.6v10`).join("")+`M${x} -29.6h${w}`,"#b5a994",.6);
  return below(n,NEAR)+P(`M1 -13H${n-1}V-4H${n-9}V-9H9V-4H1z`,under)
  +P("M80 -11H113L109 -3H84z","#5b5a55")+R(116,-10,17,7,"#6d6c66")+R(68,-9.6,9,5,"#4a5458",2)
  +bogie(38,[-19,0,19],"#6a5a50")+bogie(n-38,[-19,0,19],"#6a5a50")
  // body: an almost upright nose under a sloping cab roof, the same at both ends. From the side the windscreen is only a sliver.
  +P(`M0 -14.6L.7 -22L4.6 -37.2H${n-4.6}L${n-.7} -22L${n} -14.6z`,"#fdfaf1")
  +P(`M4.6 -37.2L14.5 -41.2H${n-14.5}L${n-4.6} -37.2z`,"#c6cdcd")
  +P(`M0 -14.6L.28 -17.6H${n-.28}L${n} -14.6z`,"#e2decf")
  +P(`M.47 -19.6H${n-.47}L${n-.85} -22.6H.85z`,"#d3282c")
  +R(0,-14.6,n,2.2,ink)
  +both(n,P("M2.4 -28.6L4.14 -35.4H5.4L3.6 -28.6z",glass)
    +P("M7 -28.4L8.7 -35.2H15V-28.4z",glass)
    +L("M18 -15.4V-37H25.2V-15.4","#a9a797",.5)+R(19.6,-35.4,4,7.2,glass,.8)
    +R(-4,-11.8,5,1.4,ink)+R(-4.6,-13.4,1.2,4.6,ink)
    +P("M13 -40.4L14.4 -43.4H22L23.4 -41z",steel))
  +L([28.5,36].map(x=>`M${x} -34.4h6v4.4h-6zM${x} -28h6v4h-6z`).join(""),"#bdb9a8",.45)
  +grille(68,6.4,2)+grille(136,13,2)
  +R(99,-44.8,15,3.6,steel,.4)+L("M101.5 -44.4v2.8M104 -44.4v2.8M106.5 -44.4v2.8M109 -44.4v2.8M111.5 -44.4v2.8","#7d888b",.5)
  +insulators([62,74,84,94,120,134,146],41.2)+panto(42,41.2,false,1)+panto(n-42,41.2,true,-1);
}

// Coaches: blue ICF stock behind the WAP-4, red and grey LHB stock behind the WAP-7.
// ICF sleeper, after side-on and three-quarter photos: 18 windows between the doors on the same pitch as the door windows, and the
// stripes run straight across the doors. The side hangs below the WAP-4's and hides the top of the bogies;
// the light blue ends level with the bottom of the WAP-4's cream band.
function icfSide(n){
  const door=22.8,pitch=(n-2*door)/19,win=(x,f)=>R(x-3,-25.5,6,5,f,.5);
  return R(0,-27,n,8,"#d6e4eb")+[6.5,n-6.5].map(x=>win(x,"#94a9b3")).join("")
  +Array.from({length:20},(_,i)=>win(door+i*pitch,glass)).join("")
  +L([door,n-door].map(x=>`M${x-4.2} -8V-34.4H${x+4.2}V-8`).join(""),"#2f5d86",.5);
}
function lhbSide(n){
  const w=[],c0=30,step=12.2,cnt=Math.floor((n-2*c0)/step);
  for(let i=0;i<cnt;i++)w.push(R(c0+(n-2*c0-cnt*step)/2+i*step+1.6,-28,step-3.4,7,glass,1));
  // From each end: a small frosted toilet window, then the door, then the passenger windows
  return P(`M0 -35.4H${n}V-18H0z`,"#c8584d")+w.join("")+[4.6,n-9].map(x=>R(x,-28,4.4,4.8,"#e9efef",.5)).join("")
  +[16,n-23].map(x=>R(x,-32.6,7,19.6,"#ad3e35")+R(x+1.8,-28,3.4,7,glass,.5)).join("");
}
function coach(k){
  const icf=k==="icf",n=icf?213:236,b=icf?"#437ab1":"#959b99",low=icf?-8:-12;
  return below(n,icf?FAR:NEAR)+R(4,-12.6,n-8,3.6,under)+R(n/2-26,-10,18,6,"#4c565a")+R(n/2+2,-10,26,5,"#596265")
  +bogie(33,[-13,13],"#5a6366")+bogie(n-33,[-13,13],"#5a6366")
  +P(`M0 ${low}V-36Q0 -40.4 5 -40.4H${n-5}Q${n} -40.4 ${n} -36V${low}z`,b)
  +P(`M0 -35.4Q0 -40.4 5 -40.4H${n-5}Q${n} -40.4 ${n} -35.4z`,icf?"#c0c5c7":"#cbcfce")
  +(icf?icfSide(n):lhbSide(n));
}
// Place a whole train. x = nose, y = rail level, s = pixels per decimetre, dir = 1 faces right, end = how far back it must reach.
function train(x,y,s,dir,end,loco,len,k){
  let g=loco,q=len+5;const cl=k==="icf"?213:236;
  while(q*s<Math.abs(end-x)){g+=R(q-5,-12,5,2,ink)+R(q-4.4,-33,4,20,"#3a4448")+`<g transform="translate(${q})">${coach(k)}</g>`;q+=cl+5}
  return `<g transform="matrix(${-dir*s} 0 0 ${s} ${x} ${y})">${g}</g>`;
}

// Scenery
function palm(x,y,h,lean,c,c2,trunk){
  const tx=x+lean,ty=y-h,f=[[-1,.42],[-1.02,-.02],[-.72,-.42],[-.2,-.62],[.4,-.56],[.86,-.26],[1.04,.14],[.86,.56],[-.5,.66],[.42,.7]];
  const frond=([a,b],i)=>{const r=h*.36,ex=tx+a*r,ey=ty+b*r,mx=tx+a*r*.5,my=ty+Math.min(b,.1)*r-r*.26;
    return P(`M${tx} ${ty}Q${mx} ${my} ${ex} ${ey}Q${mx-a*r*.04} ${my+r*.36} ${tx} ${ty}z`,i%2?c2:c)};
  return P(`M${x-h*.024} ${y}Q${x+lean*.2} ${y-h*.55} ${tx-h*.011} ${ty}h${h*.022}Q${x+lean*.3+h*.022} ${y-h*.5} ${x+h*.028} ${y}z`,trunk)
  +f.map(frond).join("")+[[-.02,.035],[.028,.03],[.004,.055]].map(([a,b])=>`<circle cx="${tx+a*h}" cy="${ty+b*h}" r="${h*.02}" fill="#ab884f"/>`).join("");
}
// Palmyra: the tall, round-headed palm that stands along field edges.
const palmyra=(x,y,h,c)=>L(`M${x} ${y}V${y-h}`,c,h*.05)+P([0,45,90,135,180,225,270,315].map(a=>{const t=a*Math.PI/180,r=h*.2,u=t+.3,v=t-.3;
  return `M${x} ${y-h}L${x+r*Math.cos(v)} ${y-h+r*Math.sin(v)}L${x+r*1.12*Math.cos(t)} ${y-h+r*1.12*Math.sin(t)}L${x+r*Math.cos(u)} ${y-h+r*Math.sin(u)}z`}).join(""),c);
// Broad, flat-topped shade tree.
function tree(x,y,r,c,hi,trunk){
  const e=(a,b,p,q,f)=>`<ellipse cx="${x+a*r}" cy="${y+b*r}" rx="${p*r}" ry="${q*r}" fill="${f}"/>`;
  return P(`M${x-r*.1} ${y}Q${x-r*.04} ${y-r*.4} ${x-r*.3} ${y-r*.8}H${x+r*.3}Q${x+r*.05} ${y-r*.4} ${x+r*.12} ${y}z`,trunk)
  +e(-.55,-.92,.52,.36,c)+e(.55,-.95,.55,.38,c)+e(0,-1.2,.66,.46,c)+e(0,-.86,.7,.3,c)
  +e(-.2,-1.36,.36,.2,hi)+e(.55,-1.1,.3,.16,hi)+e(-.62,-1.04,.24,.13,hi);
}
const cloud=(x,y,s)=>P(`M${x} ${y}a${13*s} ${13*s} 0 0 1 ${10*s} ${-25*s}a${24*s} ${24*s} 0 0 1 ${44*s} ${-10*s}a${19*s} ${19*s} 0 0 1 ${32*s} ${12*s}a${12*s} ${12*s} 0 0 1 ${8*s} ${23*s}z`,"#f8fbfb");
const house=(x,y,s,w)=>R(x,y-15*s,34*s,15*s,w)+P(`M${x-4*s} ${y-14*s}L${x+5*s} ${y-26*s}H${x+29*s}L${x+38*s} ${y-14*s}z`,"#b37563")+R(x+14*s,y-10*s,6*s,10*s,"#72625b");
const egret=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${L("M-1 0V-9M2 0V-9","#62625b",.8)}${P("M-9 -9Q-3 -17 4 -14Q6 -18 4 -22Q3 -26 7 -26L12 -24.6L7.6 -23.8Q10 -17 5 -11Q0 -7 -9 -9z","#fcfcf7")}</g>`;
// Rows of young rice: small tufts, larger towards the viewer.
function rice(W,y,gap,h,c,off=0){let d="";for(let x=off;x<W;x+=gap)d+=`M${x} ${y}l${-h*.35} ${-h*.8}M${x} ${y}v${-h}M${x} ${y}l${h*.35} ${-h*.8}`;return L(d,c,h*.14,'stroke-linecap="round"')}

// Paddy plots between the two lines: rows deepen towards the viewer and the banks between them converge on the horizon.
// A few plots are flooded and reflect the sky.
function paddy(W,ys){
  const vx=W*.52,vy=150,X=(u,y)=>vx+u*(y-vy),g=["#a7c284","#96b478","#b1c98e","#8dac71"];let d="",banks="";
  for(let r=0;r<ys.length-1;r++){const a=ys[r],b=ys[r+1],w=[1.05,.92,.84][r];
    for(let i=-9;i<9;i++){const u=(i+(r%2?.5:.2))*w,v=u+w,k=(i+20)*(r+3)+r;
      if(X(v,b)<0&&X(v,a)<0||X(u,b)>W&&X(u,a)>W)continue;
      const q=`M${X(u,a)} ${a}H${X(v,a)}L${X(v,b)} ${b}H${X(u,b)}z`,wet=k%7===2;
      d+=P(q,wet?"#bcd6da":g[k%4]);banks+=q;
      if(wet)d+=L([.35,.62,.86].map((f,j)=>{const y=a+(b-a)*f,x0=X(u,y),x1=X(v,y);return `M${x0+(x1-x0)*(.16+j*.17)} ${y}h${(x1-x0)*.3}`}).join(""),"#e1eeef",1.6);
    }}
  return d+L(banks,"#729a5a",3,'stroke-linejoin="round"');
}
const culvert=(x,y)=>P(`M${x-24} ${y}V${y-19}H${x+24}V${y}z`,"#cbbfac")+R(x-27,y-22,54,4,"#ddd3c3")+P(`M${x-11} ${y}V${y-6}a11 9 0 0 1 22 0V${y}z`,"#556259");

let narrow=null,runs=[],at=0,frame=0;
function drawHero(){
  const s=innerWidth<700;if(s===narrow)return;narrow=s;
  const W=s?760:1440,H=s?700:640,x=f=>f*W;
  const y4=306,y7=H-84,s4=s?1.75:2.05,s7=s?2.3:2.95,n4=s?520:830,n7=s?180:500,w4=y4-57*s4,w7=y7-57*s7,run=Math.round(W*.36);
  let masts="",near="",belt="";
  for(let x=s?120:160;x<W;x+=s?250:320)masts+=`M${x} ${y4}V${w4-14}M${x} ${w4-10}L${x+26} ${w4}M${x} ${w4+6}L${x+26} ${w4}`;
  for(let x=s?96:290;x<W;x+=s?430:560)near+=`M${x} ${y7}V${w7-24}M${x} ${w7-18}L${x+44} ${w7}M${x} ${w7+12}L${x+44} ${w7}`;
  // a belt of trees on the far side of the fields
  for(let i=0,x=-10;x<W+40;i++,x+=30+(i*37%23))belt+=`<ellipse cx="${x}" cy="${268+(i*13%7)}" rx="${22+(i*29%14)}" ry="${11+(i*17%9)}" fill="${i%3?"#69966d":"#7b9f79"}"/>`;
  const far=(s?[60,96,600,640,700]:[70,104,150,980,1012,1060,1290,1330]).map((x,i)=>palmyra(x,272,44+(i*11%17),"#598667")).join("");
  art.setAttribute("viewBox",`0 0 ${W} ${H}`);
  art.innerHTML=`<circle cx="${s?610:1130}" cy="${s?92:112}" r="${s?46:54}" fill="#f6f1dc"/>
  ${s?cloud(60,84,1)+cloud(430,60,.8):cloud(840,70,1.2)+cloud(1220,128,1.5)+cloud(980,150,.8)}
  ${P(`M0 226Q${x(.1)} 170 ${x(.22)} 206T${x(.46)} 192T${x(.7)} 210T${W} 172V480H0z`,"#a4bfc4")}
  ${P(`M0 262Q${x(.16)} 206 ${x(.34)} 246T${x(.66)} 232T${W} 222V480H0z`,"#8eaea5")}
  ${far}${belt}${P(`M0 272H${W}V500H0z`,"#9bb87e")}
  ${s?"":house(1150,294,1.1,"#efe7d8")+house(1200,297,.9,"#e3d7c1")}
  ${L(masts,"#6f7b7e",3)}${L(`M0 ${w4}H${W}`,"#6f7b7e",1.6)}
  ${paddy(W,[346,372,406,456])}
  ${P(`M0 ${y4+4}H${W}V348Q${x(.8)} 353 ${x(.6)} 348T${x(.2)} 349T0 347z`,"#73a166")}${P(`M0 ${y4+4}H${W}V324Q${x(.75)} 330 ${x(.5)} 325T0 326z`,"#87ab76")}
  ${(s?[640]:[640,1180]).map(c=>culvert(c,350)).join("")}
  ${P(`M0 ${y4+1}H${W}V${y4+11}H0z`,"#aca69e")}${P(`M0 ${y4-1}H${W}v3H0z`,"#dadede")}
  <g data-run="${run}">${train(n4,y4,s4,1,-20-run,wap4(),188,"icf")}</g>
  ${P(`M0 444Q${x(.25)} 414 ${x(.5)} 438T${W} 424V${H}H0z`,"#689c61")}
  ${s?tree(690,470,46,"#4a7e56","#649663","#7e6353"):tree(330,476,58,"#4a7e56","#649663","#7e6353")+tree(415,472,38,"#528659","#6e9d69","#7e6353")}
  ${L(near,"#6f7b7e",5)}${L(`M0 ${w7}H${W}`,"#6f7b7e",2)}
  ${P(`M0 ${y7+2}H${W}V${y7+24}H0z`,"#aca69e")}${P(`M0 ${y7+2}H${W}v5H0z`,"#7f766f")}${P(`M0 ${y7-1}H${W}v4H0z`,"#dadede")}
  <g data-run="${-run}">${train(n7,y7,s7,-1,W+20+run,wap7(),205,"lhb")}</g>
  ${P(`M0 ${y7+20}Q${x(.3)} ${y7+14} ${x(.6)} ${y7+21}T${W} ${y7+18}V${H}H0z`,"#568c57")}
  ${P(`M0 ${y7+38}Q${x(.4)} ${y7+30} ${x(.7)} ${y7+38}T${W} ${y7+34}V${H}H0z`,"#90b372")}
  ${rice(W,y7+54,17,12,"#71a45a")}${rice(W,y7+72,23,16,"#649955",9)}${rice(W,H+4,29,20,"#568c57",3)}
  ${s?egret(540,H-16,1.5):egret(1010,H-22,1.5)+egret(1052,H-12,1.8)}
  ${s?palm(30,H-30,270,14,"#4b8a59","#69a168","#8a705b"):palm(110,H-26,350,44,"#4b8a59","#69a168","#8a705b")+palm(232,H-30,240,-24,"#468154","#5f9b64","#7e6353")}`;
  runs=[...art.querySelectorAll("[data-run]")];place();
}
// Scrolling drives both trains forward, and scrolling back reverses them. run = how far each travels by the time the picture has left the screen.
const still=matchMedia("(prefers-reduced-motion:reduce)");
const goal=()=>still.matches?0:Math.min(1,Math.max(0,scrollY/(art.getBoundingClientRect().bottom+scrollY)));
function place(){for(const g of runs)g.setAttribute("transform",`translate(${(g.dataset.run*at).toFixed(2)} 0)`)}
// Ease towards the scroll position so that a mouse wheel's jumps read as smooth motion.
function roll(){const d=goal()-at;at=Math.abs(d)<.0005?goal():at+d*.14;place();frame=at===goal()?0:requestAnimationFrame(roll)}
const wake=()=>{if(!frame)frame=requestAnimationFrame(roll)};
drawHero();at=goal();place();
addEventListener("resize",()=>{drawHero();wake()});addEventListener("scroll",wake,{passive:true});still.addEventListener("change",wake);
}
