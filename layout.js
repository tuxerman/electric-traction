// Floor plans, the detail popup and the traction converter cabinet.
{
const W4=[
 {id:"rb4",y:126,h:40,cat:"power",off:true,t:"Rheostatic brake resistors",s:"On the roof",d:"Banks of resistors that turn braking energy into heat and a blower to cool them. They work less well at low speed when the current through them limits the braking effort.",vs:"The WAP-7 brakes by sending energy back to the overhead wire. Its only large resistor is there to absorb voltage spikes."},
 {id:"cp4",y:182,h:44,cat:"air",t:"Compressors",s:"Main reservoir air",d:"Motor-driven compressors supply air for the brakes. They run on three-phase power from the Arno converter.",vs:"The WAP-7 has similar compressors powered by electronic auxiliary converters."},
 {id:"mv4a",y:242,h:44,cat:"cool",t:"Traction motor blower 1",s:"MVMT1",d:"Forces air down to cool the DC motors on the first bogie.",vs:"The WAP-7 also has a blower for each bogie but varies its speed to save energy."},
 {id:"rc4a",y:302,h:48,cat:"power",t:"Silicon rectifier 1",s:"Diode block + blower",d:"A bridge of 64 diodes that turns the transformer's AC into DC for the motors. Each block is rated at about 2,700 amperes and 1,050 volts. It has no controls of its own and is cooled by a dedicated blower.",vs:"The WAP-7 uses line converters instead. These can be controlled and can also run in reverse to return power to the grid."},
 {id:"tr4",y:366,h:140,cat:"power",t:"Transformer + tap changer",s:"Centre of HT compartment",d:"An oil-cooled transformer that weighs 12.2 tonnes and is rated at about 5,400 kVA. The tap changer sits on top. Its 32 positions raise the motor voltage in steps of about 32 volts. Heavy switches and resistors handle the move from one position to the next.",vs:"The WAP-7's transformer hangs under the floor and has no tap changer. Its line converters control the voltage electronically."},
 {id:"rc4b",y:528,h:44,cat:"power",t:"Silicon rectifier 2",s:"Diode block + blower",d:"A second diode bridge connected in parallel with the first on the AC side.",vs:"The WAP-7 uses the line converters inside SR1 and SR2."},
 {id:"sl4",y:518,h:100,cat:"power",off:true,x:30,w:300,t:"Smoothing reactors",s:"Under the floor",d:"Iron-cored coils that smooth the uneven DC from the rectifiers before it reaches the motors. Each is rated at 1,250 volts and 1,050 amperes and has its own blower.",vs:"A bank of capacitors and a filter tuned to 100 Hz do this job on the WAP-7."},
 {id:"ct4",y:634,h:44,cat:"ctrl",t:"Contactor & relay panels",s:"Line, reverser, field shunt",d:"Electrically operated switches and relays. They connect the motors, reverse their direction, change over to braking and weaken the motor fields when the loco pilot moves the MPS lever.",vs:"Computers in cabinets SB1 and SB2 handle this on the WAP-7. Direction and field weakening are controlled by software."},
 {id:"mv4b",y:694,h:44,cat:"cool",t:"Blower 2 + oil cooling",s:"MVMT2, oil pump, radiator",d:"A second blower for the traction motors. The pump and radiator that cool the transformer oil are here too.",vs:"The WAP-7's cooling units handle both the transformer oil and the converter coolant."},
 {id:"ar4",y:754,h:42,cat:"aux",t:"Arno converter",s:"Near cab 2",d:"A rotating machine that turns a single-phase 415-volt supply into the three-phase power needed by the blowers and compressors. Many locomotives were later fitted with electronic converters instead.",vs:"The WAP-7 has three electronic auxiliary converters that can also vary their frequency."}
];
const W7=[
 {id:"sb1",y:126,h:40,cat:"ctrl",t:"Control cubicle SB1",s:"VCU 1, train bus",d:"A low-voltage cabinet that holds the first of two vehicle control computers in a sealed case with a heat exchanger. It also holds the link used when two locomotives work together.",vs:"The WAP-4 has panels of relays and switches and leaves many of the decisions to the loco pilot."},
 {id:"bur1",y:182,h:40,cat:"aux",t:"Aux converter box 1",s:"BUR1",d:"A 130 kVA electronic converter that supplies three-phase power at 415 volts to the locomotive's own equipment. It can vary the frequency and is cooled by the machine-room blowers.",vs:"The WAP-4 uses the rotating Arno converter."},
 {id:"cp7",y:238,h:40,cat:"air",t:"Compressors & brake panel",s:"Pneumatics",d:"The air supply and the panel that controls the air brakes.",vs:"The WAP-4 has similar compressors powered by the Arno converter."},
 {id:"tr7",y:290,h:254,cat:"power",off:true,x:40,w:280,t:"",s:"",name:"Main transformer",d:"An oil-cooled transformer that hangs under the middle of the locomotive. It has four 1,269-volt traction windings and each converter uses two of them. There is also a 1,000-volt auxiliary winding and a filter winding. The tank also holds coils that help smooth the DC link. Locomotives built to power the coaches have extra windings for that purpose. The 7,775 kVA version has two of these rated at 622.5 kVA and 960 volts each. The first such locomotives had a single 945 kVA winding at 750 volts.",vs:"The WAP-4's transformer stands inside the body with a tap changer on top."},
 {id:"sr1",y:300,h:104,cat:"power",t:"Traction converter SR1",s:"Bogie 1 · select to open",cab:true,d:"A stainless-steel cabinet that weighs 2.7 tonnes and stands about 2.1 metres tall. It holds the line converters, the DC link and the inverters for the three motors of the first bogie. The drawing below shows what is inside.",vs:"The WAP-4 spreads the same work among a rectifier, smoothing reactors, a tap changer and separate switches."},
 {id:"sr2",y:420,h:104,cat:"power",t:"Traction converter SR2",s:"Bogie 2 · select to open",cab:true,d:"This cabinet is identical to SR1 and feeds the three motors on the second bogie. The locomotive can continue on one converter if the other fails.",vs:"One set of rectifiers feeds all six motors on the WAP-4."},
 {id:"cl7",y:560,h:40,cat:"cool",t:"Cooling units & blowers",s:"Oil and converter coolant",d:"Radiators and blowers for the transformer oil and the converter coolant. The traction motor blowers are here too. Conversions to IGBT equipment reused the radiator section that had cooled the older oil-filled converters.",vs:"The WAP-4 has separate blowers for its motors, rectifiers and smoothing reactors."},
 {id:"hlc",y:616,h:50,cat:"hotel",t:"Hotel load converters",s:"HLC 1 + 2 · 2 × 500 kVA",d:"Two 500 kVA converters that supply the coaches with three-phase power at 750 volts. This arrangement is known as head-on generation. Each coach steps the supply down to 415 volts. The loco pilot turns it on with a switch marked BLHO and must do so again after each neutral section. Only some WAP-7s have this equipment and its position on this plan is approximate.",vs:"The WAP-4 does not supply the coaches. Its trains carry generator cars with diesel engines."},
 {id:"bur2",y:682,h:44,cat:"aux",t:"Aux converter box 2",s:"BUR2 + BUR3, charger",d:"Two more 130 kVA auxiliary converters and the battery charger. The others share the load if one of the three converters is taken out of use.",vs:"The WAP-4 has an Arno converter and a separate battery charger."},
 {id:"sb2",y:742,h:44,cat:"ctrl",t:"Control cubicle SB2",s:"VCU 2",d:"The second vehicle control computer. It acts as a backup and can take over from the first.",vs:"The WAP-4 has no equivalent."}
];

const PARTS=[
 {id:"crow",x:120,y:14,w:140,h:28,cat:"power",t:"Crowbar resistor",s:"",d:"A 2.5-ohm resistor on the roof of the cabinet that is cooled by the surrounding air. It switches on when the DC link voltage spikes. This can happen when the wheels slip or the pantograph bounces. It can absorb about one megajoule each time but needs at least 10 minutes to cool after two or three uses in a row. It also drains the DC link at shutdown. It is not used for braking."},
 {id:"caps",x:30,y:62,w:200,h:44,cat:"power",t:"DC-link capacitors",s:"2800 V bank",d:"This is the DC link itself. It is a bank of large capacitors held at about 2,800 volts that acts as the buffer between the line converters and the inverters. Resistors bring the voltage below 60 volts within 10 minutes of the converter being switched off. Sensors watch for current leaking to earth."},
 {id:"mipu",x:30,y:118,w:200,h:64,cat:"power",t:"Inverter units ×5",s:"MIPU · 4 IGBTs each",d:"Each unit has four IGBTs rated at 4,500 volts and 1,200 amperes on a liquid-cooled plate. Together the five units supply three motors and operate the crowbar resistor. They switch 100 to 400 times a second and produce up to 2,180 volts at up to 175 Hz. When the train brakes they turn the motors' output back into DC."},
 {id:"lcpu",x:30,y:194,w:200,h:64,cat:"power",t:"Line converter units ×4",s:"LCPU · 4 IGBTs each",d:"The hardware is the same as in the inverter units but the four switches in each unit work together to carry more current. Two units make one converter and the cabinet has two converters. They switch 250 times a second and are timed so that the current drawn from the wire stays close to a smooth wave."},
 {id:"hx",x:30,y:270,w:200,h:50,cat:"cool",t:"Heat exchangers + fans",s:"Water-to-air, inside",d:"The power compartment is sealed against dust and water. Two heat exchangers with fans cool the air inside it. This also cools the capacitors, connections and cables that have no liquid cooling of their own."},
 {id:"pump",x:30,y:332,w:200,h:50,cat:"cool",t:"Coolant pump & vessel",s:"Water-ethylene glycol",d:"A pump sends a mixture of water and glycol through the cold plates under the switches and out to the locomotive's radiator. It can carry away about 49 kilowatts of heat. An expansion tank sits beside it."},
 {id:"ctl",x:246,y:62,w:104,h:84,cat:"ctrl",t:"Control rack",s:"TCU cards",d:"This is the converter's own computer. It regulates the DC link, controls the motors and shuts the converter down when it finds a fault. Its commands reach the power switches through optical fibre. A data link connects it to the locomotive's main computers."},
 {id:"k1",x:246,y:158,w:104,h:54,cat:"power",t:"Contactors",s:"Main + pre-charge",d:"A small contactor closes first and fills the capacitors gently through resistors. The main contactor then closes and the converter can run. Some voltage and current sensors share this compartment."},
 {id:"k2",x:246,y:220,w:104,h:54,cat:"ctrl",t:"Earthing switch",s:"+ voltage LED",d:"Connects the DC link to earth so that maintenance staff can work safely. The keys to the cabinet doors are released only when the earthing switches on both converters are closed. A light above the switch flashes while dangerous voltage remains."},
 {id:"res",x:246,y:282,w:104,h:44,cat:"power",t:"Resonant caps",s:"100 Hz filter",d:"Converting single-phase AC makes the DC link ripple 100 times a second. That is twice the frequency of the supply. These capacitors work with a coil in the transformer tank to absorb the ripple."},
 {id:"term",x:246,y:334,w:104,h:48,cat:"aux",t:"Power terminals",s:"Cable entry",d:"The heavy cables connect here. They come in from the two transformer windings and the filter coil and go out to each of the three motors."}
];
const all={};
function drawPlan(svg,list,loco){
  // Seen from above with the roof off: machine room walls, then a painted cab at each end with buffers, windscreens, desk and seats
  const seven=loco==="WAP-7",paint=seven?"#f6f6f2":"#8c2b30",band=seven?"#d7262e":"#e3d39b";
  svg.setAttribute("viewBox","0 -14 360 928");
  svg.append(el("rect",{x:20,y:100,width:320,height:700,fill:"var(--bg)",stroke:"var(--muted)","stroke-width":2.5}));
  for(const t of ["","matrix(1 0 0 -1 0 900)"]){
    const g=el("g",t?{transform:t}:{}),p=(d,fill)=>g.append(el("path",{d,fill}));
    p("M84 -4H96V8H84zM76 -10H104V-4H76zM264 -4H276V8H264zM256 -10H284V-4H256zM172 -8H188V8H172z","#59656a");
    p(seven?"M20 104V34Q21 10 48 7Q180 0 312 7Q339 10 340 34V104z":"M20 104V30L44 6H316L340 30V104z",paint);
    p(seven?"M20 38V34Q21 10 48 7Q180 0 312 7Q339 10 340 34V38Q338 18 312 15Q180 8 48 15Q22 18 20 38z":"M20 40V30L44 6H316L340 30V40L313 14H47z",band);
    p("M54 22H174V32H50zM186 22H306L310 32H186z","#22343c");
    p("M32 40H328V98H32z","var(--paper)");
    p("M44 44H316V54H44z","#59656a");
    p("M78 64H106V86H78zM254 64H282V86H254z","var(--raised)");
    svg.append(g);
  }
  txt(svg,180,81,"Cab 1",{fill:"var(--muted)",size:13});txt(svg,180,828,"Cab 2",{fill:"var(--muted)",size:13});
  for(const x of [52,308])svg.append(el("line",{x1:x,y1:110,x2:x,y2:800,stroke:"var(--line)","stroke-dasharray":"2 6"}));
  const order=[...list].sort((a,b)=>(b.off?1:0)-(a.off?1:0));
  for(const b of order){
    const g=el("g",{class:"blk",tabindex:0,role:"button","aria-label":b.name||b.t});
    const x=b.x??75,w=b.w??210;
    g.append(el("rect",{x,y:b.y,width:w,height:b.h,rx:5,fill:b.off?"none":`var(--${b.cat}-bg)`,stroke:b.off?"var(--muted)":`var(--${b.cat})`,"stroke-width":1.5,"stroke-dasharray":b.off?"6 5":"none"}));
    if(b.t){
      const low=b.id==="sl4";const cy=low?b.y+b.h-12:b.y+b.h/2;
      const t1=el("text",{x:x+w/2,y:low?cy-14:cy-(b.s?3:-5),"text-anchor":"middle",fill:"var(--ink)","font-family":"var(--display)","font-weight":600,"font-size":b.h>=60?15:14});t1.textContent=b.t;g.append(t1);
      if(b.s){const t2=el("text",{x:x+w/2,y:low?cy+2:cy+12,"text-anchor":"middle",fill:"var(--muted)","font-size":11});t2.textContent=b.s;g.append(t2)}
    }else{
      const t=el("text",{x:x+8,y:b.y+b.h-8,fill:"var(--muted)","font-family":"var(--mono)","font-size":11});t.textContent="Main transformer · under floor";g.append(t);
    }
    g.addEventListener("click",()=>pick(loco,b.id));
    g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(loco,b.id)}});
    svg.append(g);all[b.id]={b,g,loco};
  }
  txt(svg,180,116,"dotted lines mark the side aisles",{fill:"var(--muted)",f:"var(--mono)",size:10});
}
const names={power:"Traction power path",aux:"Auxiliary supply",ctrl:"Control",air:"Air and brakes",cool:"Cooling",hotel:"Coach (hotel) power"};
function cabinet(which){
  const wrap=document.createElement("div");wrap.className="cab";
  const svg=el("svg",{viewBox:"0 0 380 400",role:"img","aria-label":`Front view of the ${which} IGBT traction converter cabinet`});
  svg.append(el("rect",{x:20,y:48,width:340,height:342,rx:6,fill:"var(--bg)",stroke:"var(--muted)","stroke-width":2}));
  svg.append(el("line",{x1:238,y1:48,x2:238,y2:390,stroke:"var(--muted)","stroke-width":1.5}));
  for(let i=0;i<7;i++)svg.append(el("line",{x1:128+i*20,y1:14,x2:128+i*20,y2:42,stroke:"var(--power)","stroke-width":1,opacity:.5}));
  const info=document.createElement("div");info.className="partinfo";
  const gs={};
  for(const p of PARTS){
    const g=el("g",{class:"part",tabindex:0,role:"button","aria-label":p.t});
    g.append(el("rect",{x:p.x,y:p.y,width:p.w,height:p.h,rx:4,fill:`var(--${p.cat}-bg)`,stroke:`var(--${p.cat})`,"stroke-width":1.5,"fill-opacity":p.id==="crow"?.85:1}));
    if(p.id==="mipu"||p.id==="lcpu"){const n=p.id==="mipu"?5:4;for(let i=0;i<n;i++)g.append(el("rect",{x:p.x+8+i*(184/n),y:p.y+36,width:184/n-6,height:20,rx:2,fill:"var(--paper)",stroke:`var(--${p.cat})`}))}
    const ty=(p.id==="mipu"||p.id==="lcpu")?p.y+16:p.y+p.h/2-(p.s?2:-4);
    const t1=el("text",{x:p.x+p.w/2,y:ty,"text-anchor":"middle",fill:"var(--ink)","font-weight":600,"font-size":12});t1.textContent=p.t;g.append(t1);
    if(p.s){const t2=el("text",{x:p.x+p.w/2,y:ty+14,"text-anchor":"middle",fill:"var(--muted)","font-size":11});t2.textContent=p.s;g.append(t2)}
    const go=()=>{for(const k in gs)gs[k].classList.toggle("on",k===p.id);info.innerHTML=`<div class="tag" style="color:var(--${p.cat})">${which} cabinet · ${names[p.cat]}</div><h4>${p.t}</h4><p>${p.d}</p>`};
    g.addEventListener("click",go);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}});
    svg.append(g);gs[p.id]=g;
    if(p.id==="caps")go();
  }
  wrap.append(svg,info);
  const foot=document.createElement("p");foot.className="vs";foot.style.gridColumn="1/-1";
  foot.textContent="Select a part to read about it. This is a simplified front view of the Hind Rectifiers cabinet. Cabinets from other makers fit the same mountings but are arranged differently inside.";
  wrap.append(foot);
  return wrap;
}
const panel=document.getElementById("panel");
function pick(loco,id){
  for(const k in all)all[k].g.classList.toggle("on",k===id);
  const {b}=all[id];
  const p=panel;
  p.className="panel pop liv"+loco.slice(-1);
  p.innerHTML=`<div class="tag livhead"><span>${loco}</span><button type="button" class="x" aria-label="Close">×</button></div><div class="tag" style="color:var(--${b.cat})">${names[b.cat]}${b.off?" · under floor or on roof":""}</div><h3 id="ptitle">${b.name||b.t}</h3><p>${b.d}</p><p class="vs">${b.vs}</p>`;
  if(b.cab)p.append(cabinet(id.toUpperCase()));
  p.querySelector(".x").onclick=()=>p.close();
  if(!p.open)p.showModal();
  p.scrollTop=0;
}
// close on a click on the backdrop, i.e. outside the dialog's box
panel.addEventListener("click",e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()});
panel.addEventListener("close",()=>{for(const k in all)all[k].g.classList.remove("on")});
if(document.getElementById("p4"))drawPlan(document.getElementById("p4"),W4,"WAP-4");
if(document.getElementById("p7"))drawPlan(document.getElementById("p7"),W7,"WAP-7");
}
