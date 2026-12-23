// The line-voltage slider on the DC link page.
{
// DC link demo: same line-voltage rules as the simulator
const rows=[["line","Overhead wire"],["w4","WAP-4 motor supply"],["dc","WAP-7 DC link"],["p7","WAP-7 power available"]];
document.getElementById("lvbars").innerHTML=rows.map(([k,l])=>`<div class="bar"><span>${l}</span><output id="lv-${k}" for="lv"></output><i><b id="lv-${k}-b"></b></i></div>`).join("");
const lv=document.getElementById("lv");
function showLink(){
  const V=+lv.value,cut=V<16.5,w4=900*(20/32)*V/22.5,p7=cut?0:Math.min(1,V/22.5);
  const set=(k,t,f)=>{document.getElementById("lv-"+k).textContent=t;document.getElementById(`lv-${k}-b`).style.width=f*100+"%"};
  set("line",V.toFixed(1)+" kV",V/27.5);set("w4",Math.round(w4)+" V",V/27.5);
  set("dc",cut?"Not regulated":"2,800 V",cut?0:1);set("p7",Math.round(p7*100)+"%",p7);
  document.getElementById("lvmsg").textContent=cut?"The voltage is too low for the converters, and the WAP-7 stops pulling.":V<22.5?"The DC link holds steady, but the WAP-7 has less power to offer. The WAP-4's motor voltage has dropped with the supply.":"The DC link holds steady and the WAP-7 has full power. The WAP-4's motor voltage rises and falls with the supply.";
}
lv.addEventListener("input",showLink);showLink();
}
