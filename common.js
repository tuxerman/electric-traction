// Shared SVG helpers and the side-elevation drawings, used by layout.js, flow.js and page.js.
const NS="http://www.w3.org/2000/svg";
const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
const txt=(svg,x,y,s,o={})=>{const t=el("text",{x,y,"text-anchor":o.a||"middle",fill:o.fill||"var(--ink)","font-family":o.f||"var(--body)","font-size":o.size||12,"font-weight":o.w||400});t.textContent=s;svg.append(t);return t};
function side(svg,cfg){
  const defs=el("defs",{});const m=el("marker",{id:"ah"+cfg.k,viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4",markerHeight:"4",orient:"auto"});
  m.append(el("path",{d:"M1 1L9 5L1 9z",style:"fill:var(--power)"}));defs.append(m);svg.append(defs);
  // The machine room is drawn cut open. The painted cabs, the running gear and the wire follow the true outlines and proportions.
  const add=(n,a)=>{const e=el(n,a);svg.append(e);return e},w7=cfg.livery===7,metal="#6c777b",dark="#2b3438",glass="#33444b";
  add("path",{d:"M0 279H900",stroke:"var(--edge)","stroke-width":5});
  add("path",{d:"M0 22H900",stroke:"var(--muted)","stroke-width":2});
  txt(svg,892,40,"Overhead wire, 25 kV",{a:"end",fill:"var(--muted)"});
  // both ends match: draw one and mirror it
  for(const t of ["","matrix(-1 0 0 1 900 0)"]){
    const g=add("g",t?{transform:t}:{}),p=(d,fill)=>g.append(el("path",{d,fill}));
    p(w7?"M24 200H70V222L62 256H30L24 222z":"M27 188H101V206H78L68 257H37z",w7?dark:"#3a454a");p(`M8 205h4v18h-4zM12 210h${w7?14:22}v8H12z`,metal);
    if(w7){
      p("M20 190L24 160L40 92H101V190z","#f6f6f2");p("M22.9 168L24 160L25.2 155H101V168z","#d7262e");
      p("M40 92L74 78H101V92z","#aab4b6");p("M60 71H82L79 78H70z",metal);
      p("M32.5 124L38.6 98H42L36.5 124z",glass);p("M48 126L54 101H72V126z",glass);p("M79 101H94V126H79z",glass);
    }else{
      p("M27 188L56 90Q59 80 70 80H101V188z","#92333a");p("M31.1 174L35.3 160H101V174z","#e4d7ac");
      p("M51 124L59.3 96H71V124z",glass);p("M77 96H93V124H77z",glass);
      p("M64 72H78V80H64z","#dfe4e2");
    }
  }
  add("rect",{x:101,y:80,width:698,height:120,fill:"var(--bg)"});
  add("path",{d:"M101 80H799",stroke:"#aab4b6","stroke-width":4});
  if(w7)add("path",{d:"M20 190H101V197H799V190H880V204H20z",fill:dark});else add("path",{d:"M101 200H799",stroke:metal,"stroke-width":3});
  for(const [x,s] of [[70,"Cab 1"],[830,"Cab 2"]])txt(svg,x,w7?146:151,s,{fill:w7?"#1d2326":"#fff",w:600});
  // One pantograph is up and one is folded, as in service. Knees point to the middle.
  const pan=(x,k,up)=>{
    add("path",{d:`M${x-16} 73H${x+16}M${x-11} 73V79M${x+11} 73V79`,stroke:"var(--muted)","stroke-width":3});
    add("path",{d:up?`M${x-8*k} 72L${x+24*k} 54L${x-6*k} 25`:`M${x-16*k} 69L${x+22*k} 65L${x-14*k} 61`,fill:"none",stroke:"#d99a2b","stroke-width":3.5,"stroke-linejoin":"round"});
    add("path",{d:up?`M${x-22} 24H${x+10}`:`M${x-30} 60H${x+2}`,stroke:"var(--ink)","stroke-width":4,"stroke-linecap":"round"});
  };
  pan(210,1,true);pan(690,-1,false);
  txt(svg,176,52,"Pantograph",{a:"end",fill:"var(--muted)"});txt(svg,716,64,"Pantograph (lowered)",{a:"start",fill:"var(--muted)"});
  // Bogies: full-size wheels with a motor on every axle, and a frame that dips between them
  for(const c of [cfg.b1,cfg.b2]){
    for(const x of [c-78,c,c+78]){
      add("circle",{cx:x,cy:252,r:24.5,fill:metal});add("circle",{cx:x,cy:252,r:18.5,fill:"#7f8a8d"});
      add("circle",{cx:x,cy:252,r:9,fill:"var(--power-bg)",stroke:"var(--power)","stroke-width":2});
    }
    add("path",{d:`M${c-104} 207H${c+104}V232H${c+94}L${c+88} 236H${c+66}L${c+52} 248H${c+26}L${c+12} 236H${c-12}L${c-26} 248H${c-52}L${c-66} 236H${c-88}L${c-94} 232H${c-104}z`,fill:dark,stroke:metal,"stroke-width":1.5});
    txt(svg,c,225,cfg.motorLabel,{size:13,w:600});
  }
  // grey boxes: equipment off the traction path. Name lines in the body font, the IR code (in brackets) in mono.
  for(const g of cfg.grey){
    svg.append(el("rect",{x:g.x,y:96,width:g.w,height:60,rx:6,fill:"var(--grey-bg)"}));
    const sz=cfg.greySize,lh=sz+2;
    g.l.forEach((l,i,a)=>txt(svg,g.x+g.w/2,126+sz/2-1+(i-(a.length-1)/2)*lh,l,{size:sz,fill:"var(--muted)",f:l[0]==="("?"var(--mono)":"var(--body)"}));
  }
  for(const it of cfg.items){
    svg.append(el("rect",{x:it.x,y:it.y,width:it.w,height:it.h,rx:6,fill:it.off?"none":`var(--${it.cat}-bg)`,stroke:it.off?"var(--muted)":`var(--${it.cat})`,"stroke-width":it.off?1.2:1.5,"stroke-dasharray":it.off?"5 5":"none"}));
    if(it.small)it.lines.forEach((l,i,arr)=>txt(svg,it.x+it.w/2,it.y+it.h/2+4+(i-(arr.length-1)/2)*11,l,{size:9,w:i?400:600,fill:i?"var(--muted)":"var(--ink)",f:l[0]==="("?"var(--mono)":"var(--body)"}));
    else (it.lines||[it.t]).forEach((l,i,arr)=>txt(svg,it.x+it.w/2,it.y+it.h/2+5+(i-(arr.length-1)/2)*15,l,{size:i?11:13,w:i?400:600,fill:i?"var(--muted)":"var(--ink)"}));
    if(it.above)txt(svg,it.x+it.w/2,it.y-8,it.above,{fill:"var(--muted)"});
  }
  if(!cfg.flows)return cfg;
  // coach (hotel) supply runs whether motoring or braking, so it is drawn outside the mode groups
  if(cfg.hotelFlows){
    const hm=el("marker",{id:"ahh"+cfg.k,viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4",markerHeight:"4",orient:"auto"});
    hm.append(el("path",{d:"M1 1L9 5L1 9z",style:"fill:var(--hotel)"}));defs.append(hm);
    const g=el("g",{});
    for(const p of cfg.hotelFlows)g.append(el("polyline",{points:p.map(q=>q.join(",")).join(" "),class:"flow hot","marker-end":`url(#ahh${cfg.k})`}));
    for(const n of cfg.hotelNotes)txt(g,n[0],n[1],n[2],{fill:"var(--hotel)",w:600,size:12,a:n[3]});
    svg.append(g);
  }
  for(const md of ["motor","brake"]){
    const g=el("g",{"data-flow":md});
    for(const p of cfg.flows[md])g.append(el("polyline",{points:p.map(q=>q.join(",")).join(" "),class:"flow","marker-end":`url(#ah${cfg.k})`}));
    for(const n of cfg.notes[md]||[])txt(g,n[0],n[1],n[2],{fill:"var(--power)",w:600,size:12});
    svg.append(g);cfg.groups=cfg.groups||{};cfg.groups[md]=g;
  }
  return cfg;
}
const rev=a=>[...a].reverse();
const S7flows=[[[245,62],[432,62]],[[450,74],[450,202]],[[384,204],[384,190]],[[516,204],[516,190]],[[310,172],[250,172],[250,203]],[[582,172],[650,172],[650,203]]];
const cfg7=k=>({k,livery:7,b1:182,b2:718,motorLabel:"3 induction motors",
  greySize:9,
  grey:[{x:116,w:56,l:["Control","cubicle","(SB1)"]},{x:176,w:56,l:["Aux","converter","(BUR1)"]},{x:236,w:56,l:["Air","compressor","(CP)"]},
        {x:590,w:42,l:["Cooling","unit"]},{x:702,w:46,l:["Aux","converter","(BUR2)"]},{x:751,w:44,l:["Control","cubicle","(SB2)"]}],
  items:[{x:435,y:52,w:30,h:22,cat:"ctrl",t:"",above:"Main breaker (VCB)"},
         {x:310,y:96,w:120,h:90,cat:"power",lines:["Traction","converter (SR1)"]},
         {x:462,y:96,w:120,h:90,cat:"power",lines:["Traction","converter (SR2)"]},
         {x:635,y:96,w:64,h:60,cat:"hotel",lines:["Hotel","load conv.","(HLC 1+2)"],small:true},
         {x:330,y:206,w:240,h:40,off:true,cat:"power",lines:["Main transformer","under floor, no taps"]}],
  flows:{motor:S7flows,brake:S7flows.map(rev)},
  notes:{brake:[[322,52,"back to the 25 kV line"]]},
  // hotel winding (in the transformer) -> hotel load converters -> IV coupler at the loco end
  hotelFlows:[[[566,204],[566,192],[667,192],[667,160]],[[686,162],[686,197],[892,197]]],
  hotelNotes:[[698,184,"to the coaches",'start']]});
const S4mot=[[[245,62],[296,62]],[[344,62],[450,62],[450,88]],[[380,150],[364,150]],[[520,150],[536,150]],[[332,183],[332,203]],[[568,183],[568,203]],[[300,226],[284,226]],[[600,226],[616,226]]];
const cfg4=k=>({k,livery:4,b1:180,b2:720,motorLabel:"3 DC series motors",
  greySize:10,
  grey:[{x:116,w:64,l:["Air","compressor","(CP)"]},{x:186,w:70,l:["Motor","blower 1","(MVMT1)"]},
        {x:650,w:70,l:["Motor","blower 2","(MVMT2)"]},{x:726,w:60,l:["Arno","converter"]}],
  items:[{x:298,y:52,w:44,h:22,cat:"ctrl",t:"",above:"Main breaker (DJ)"},
         {x:520,y:50,w:120,h:30,cat:"power",lines:["Brake resistors"]},
         {x:380,y:90,w:140,h:106,cat:"power",lines:["Transformer","+ tap changer"]},
         {x:298,y:110,w:62,h:70,cat:"power",lines:["Silicon","rectifier 1"]},
         {x:540,y:110,w:62,h:70,cat:"power",lines:["Silicon","rectifier 2"]},
         {x:300,y:206,w:82,h:40,off:true,cat:"power",lines:["Smoothing","reactor (SL)"]},
         {x:518,y:206,w:82,h:40,off:true,cat:"power",lines:["Smoothing","reactor (SL)"]}],
  flows:{motor:S4mot,brake:[[[268,203],[268,86],[536,86],[536,83]],[[630,203],[630,84]]]},
  notes:{brake:[[580,40,"heat to the air"]]}});
