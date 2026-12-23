// Motoring and braking: animated side views and the step-by-step energy chains.
{
const S7=side(document.getElementById("o7"),cfg7("o7"));
const S4=side(document.getElementById("o4"),cfg4("o4"));
let mode="motor";
const CH={
 "WAP-4":{motor:[["Overhead wire","25 kV, 50 Hz"],["Pantograph + main breaker (DJ)","on the roof"],["Transformer + tap changer","32 notches, chosen by the loco pilot"],["Silicon rectifiers","diodes, which pass power one way only"],["Smoothing reactors (SL)","iron-cored chokes under the floor"],["Line contactors + reverser","direction set by switching"],["6 DC series motors","HS15250A, 630 kW, 750 V each"]],
       motorCap:"Every change in voltage is a physical step. When the voltage in the wire drops, so does the motor voltage, until the loco pilot takes another notch.",
       brake:[["6 DC motors as generators","fields fed from the rectifier at a low notch"],["Braking contactors","reconnect the armatures"],["Roof resistor grids","blower-cooled"],["Heat to the air","the energy is lost"]],
       brakeCap:"The diodes cannot pass power back to the wire, so the energy is lost. The braking effect also fades at low speed."},
 "WAP-7":{motor:[["Overhead wire","25 kV, 50 Hz"],["Pantograph + main breaker (VCB)","on the roof"],["Main transformer","four 1269 V windings, no taps"],["Four-quadrant line converters (4QC)","IGBT, 250 Hz, unity power factor"],["DC link","held at about 2,800 V"],["Motor inverters","variable voltage and frequency, 0–2180 V"],["6 induction motors","3 per converter"]],
       motorCap:"When the voltage in the wire drops, the line converters make up for it and hold the DC link steady.",
       brake:[["Overhead wire","receives power, in phase"],["Pantograph + main breaker (VCB)",""],["Main transformer",""],["Four-quadrant line converters (4QC)","now inverting DC back to 50 Hz"],["DC link","held at about 2,800 V"],["Motor inverters","now rectifying"],["6 induction motors","running as generators"]],
       brakeCap:"The same equipment runs in reverse and returns power to the grid."}
};
function chain(id,loco){
  const ol=document.getElementById(id);ol.innerHTML="";
  const d=CH[loco],m=mode,items=d[m];
  const up=m==="brake"&&loco==="WAP-7";
  items.forEach((it,i)=>{
    if(i){const a=document.createElement("li");a.className="arw";a.setAttribute("aria-hidden","true");a.textContent=up?"↑":"↓";ol.append(a)}
    const li=document.createElement("li");li.innerHTML=`<b>${it[0]}</b>${it[1]?`<span>${it[1]}</span>`:""}`;ol.append(li);
  });
  document.getElementById(id+"cap").textContent=d[m+"Cap"];
}
const hints={motor:"Power flows from the overhead wire to the wheels.",brake:"The motors act as generators. The WAP-7 returns the power to the wire, and the WAP-4 turns it into heat."};
function setMode(m){
  mode=m;
  for(const b of document.querySelectorAll(".seg button"))b.setAttribute("aria-pressed",String(b.dataset.mode===m));
  document.getElementById("modehint").textContent=hints[m];
  for(const S of [S4,S7])for(const md of ["motor","brake"])S.groups[md].style.display=md===m?"":"none";
  chain("c4","WAP-4");chain("c7","WAP-7");
  document.getElementById("chainhead").textContent=m==="brake"?"Energy path when braking":"Energy path when motoring";
}
for(const b of document.querySelectorAll(".seg button"))b.addEventListener("click",()=>setMode(b.dataset.mode));
setMode("motor");
}
