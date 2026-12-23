// Opening artwork on the home page.
{
// Abstract on purpose: colour, livery and landscape only, so nothing here stands in for a technical drawing.
// Coaches: blue ICF stock with a pale window band behind the WAP-4; LHB stock, red over grey, behind the WAP-7.
const cream="#f7ecd0",maroon="#7b1e26",slate="#28404a",night="#16252c";
const art=document.getElementById("heroart");
// A train as a plain tapered shape. x = nose, dir = the way it faces, h = height, len = loco length, end = where the coaches run off the page.
function train(x,y,h,len,dir,end,c){
  const X=d=>x-dir*d,body=(p,q,n)=>`M${X(p+n)} ${y}H${X(q)}V${y+h}H${X(p)}V${y+h*.62}Q${X(p+n*.12)} ${y+h*.5} ${X(p+n*.55)} ${y+h*.14}Q${X(p+n*.7)} ${y} ${X(p+n)} ${y}z`;
  const gap=h*.1,band=(p,q,o)=>`<path d="M${X(p)} ${y+h*.62}H${X(q)}V${y+h*.76}H${X(p)}z" fill="${o}"/>`;
  const x2=dir>0?x-end:end-x;
  return `<path d="M${X(h*.2)} ${y+h-1}H${X(x2)}v${h*.2}H${X(h*.32)}z" fill="${night}"/>
  ${c.coach(len+gap,x2,(p,q,t,e,f,cut=0)=>`<path d="M${X(p)} ${y+h*t}H${X(q)}V${y+h*e}H${X(p+cut*h)}z" fill="${f}"/>`)}
  <path d="${body(0,len,h*.34)}" fill="${c.body}"/><path d="M${X(h*.34)} ${y}H${X(len)}v${h*.13}H${X(h*.19)}Q${X(h*.235)} ${y} ${X(h*.34)} ${y}z" fill="${c.roof}"/>
  ${band(0,len,c.band)}<path d="M${X(0)} ${y+h*.86}H${X(len)}V${y+h}H${X(0)}z" fill="${c.shade}"/>
  <path d="M${X(h*.13)} ${y+h*.47}L${X(h*.25)} ${y+h*.2}H${X(h*.62)}V${y+h*.47}z" fill="${night}"/>`;
}
const icf=(p,q,box)=>box(p,q,.05,1,"#3b84c4")+box(p,q,.05,.2,"#aeb6b9")+box(p,q,.4,.63,"#e9f0f3");
const lhb=(p,q,box)=>box(p,q,.05,1,"#858d89")+box(p,q,.05,.2,"#b9bfbf")+box(p,q,.2,.66,"#e0442c",.42);
const four={body:maroon,roof:"#97303a",shade:"#5e141b",band:cream,coach:icf};
const seven={body:"#fdfaf1",roof:"#ffffff",shade:"#d8d5c6",band:"#d3282c",coach:lhb};
function palm(x,y,h,lean,c){
  const tx=x+lean,ty=y-h,f=[[-1,.25],[-.85,-.2],[-.4,-.5],[.35,-.52],[.85,-.22],[1,.22],[.55,.5],[-.55,.52]];
  return `<path d="M${x-h*.022} ${y}Q${x+lean*.25} ${y-h*.55} ${tx-h*.01} ${ty}h${h*.022}Q${x+lean*.35+h*.02} ${y-h*.5} ${x+h*.028} ${y}z" fill="${c}"/>${f.map(([a,b])=>{const ex=tx+a*h*.4,ey=ty+b*h*.4,mx=tx+a*h*.2;return `<path d="M${tx} ${ty}Q${mx} ${ty+(b-.6)*h*.3} ${ex} ${ey}Q${mx} ${ty+(b-.1)*h*.27} ${tx} ${ty}z" fill="${c}"/>`}).join("")}`;
}
let narrow=null;
function drawHero(){
  const s=innerWidth<700;if(s===narrow)return;narrow=s;
  const W=s?760:1440,H=s?700:640,k=s?.94:1,step=s?95:120;
  const label=(x,y,t,c,a)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-family="Jost,sans-serif" font-weight="500" font-size="${s?36:34}">${t}</text>`;
  let piers="",masts="";
  for(let x=-step/2;x<W+step;x+=step)piers+=`M${x+9} 470V${330+step/2-9}A${step/2-9} ${step/2-9} 0 0 1 ${x+step-9} ${330+step/2-9}V470z`;
  for(let x=s?120:160;x<W;x+=s?250:320)masts+=`M${x} 306V188h26`;
  const sun=s?560:1080,n4=s?500:800,n7=s?200:560;
  art.setAttribute("viewBox",`0 0 ${W} ${H}`);
  art.innerHTML=`<circle cx="${sun}" cy="190" r="150" fill="#f5eedf"/>
  <path d="M0 236Q${W*.12} 168 ${W*.24} 214T${W*.5} 196T${W*.74} 232T${W} 176V480H0z" fill="#d5b17c"/>
  <path d="M0 290Q${W*.16} 222 ${W*.34} 276T${W*.66} 262T${W} 250V480H0z" fill="#bf9566"/>
  <path d="M0 372Q${W*.2} 318 ${W*.42} 362T${W*.8} 344T${W} 366V520H0z" fill="#94705a"/>
  <path d="${masts}" fill="none" stroke="${slate}" stroke-width="4"/><path d="M0 196H${W}" stroke="${slate}" stroke-width="2.5"/>
  <path fill-rule="evenodd" d="M0 306H${W}V470H0z${piers}" fill="${slate}"/><path d="M0 306H${W}v7H0z" fill="#48646e"/>
  ${train(n4,232,62*k,s?330:400,1,-10,four)}
  <path d="M0 436Q${W*.25} 398 ${W*.5} 430T${W} 412V${H}H0z" fill="#1f353e"/>
  <path d="M0 ${H-52}H${W}V${H}H0z" fill="${night}"/><path d="M0 ${H-52}H${W}v5H0z" fill="#8aa0a3"/>
  <path d="M0 404H${W}" stroke="${cream}" stroke-width="2.5" opacity=".75"/>
  ${train(n7,H-52-128,s?104:107,s?470:600,-1,W+10,seven)}
  ${s?palm(20,H-46,240,12,night):palm(120,H-44,300,40,night)+palm(236,H-44,220,-26,night)}
  ${label(n4+(s?22:26),282,"WAP-4",maroon,"start")}${label(n7-(s?14:26),H-92,"WAP-7",cream,"end")}`;
}
drawHero();addEventListener("resize",drawHero);
}
