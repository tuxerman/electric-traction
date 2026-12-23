// The two loop diagrams on the Feedback page.
{
// Feedback loops: four boxes, clockwise from the top left
function loop(id,boxes,arrows){
  const svg=document.getElementById(id),at=[[8,20],[212,20],[212,168],[8,168]],mk="lm"+id;
  const defs=el("defs",{}),m=el("marker",{id:mk,viewBox:"0 0 10 10",refX:8,refY:5,markerWidth:7,markerHeight:7,orient:"auto"});
  m.append(el("path",{d:"M0 0L10 5L0 10z",fill:"var(--power)"}));defs.append(m);svg.append(defs);
  for(const p of ["150,51 208,51","282,84 282,164","212,199 152,199","78,166 78,86"])svg.append(el("polyline",{points:p,class:"flow thin","marker-end":`url(#${mk})`}));
  boxes.forEach(([a,b],i)=>{const [x,y]=at[i];svg.append(el("rect",{x,y,width:140,height:62,fill:"var(--bg)",stroke:"var(--ink)","stroke-width":1.5}));txt(svg,x+70,y+(b?27:36),a,{size:14,w:600});if(b)txt(svg,x+70,y+46,b,{size:12.5,fill:"var(--muted)"})});
  txt(svg,272,129,arrows[0],{a:"end",size:13,fill:"var(--muted)"});txt(svg,88,129,arrows[1],{a:"start",size:13,fill:"var(--muted)"});
}
loop("loop4",[["Six DC motors","current, voltage"],["Meters in the cab","amps and volts"],["The loco pilot","watches and decides"],["Tap changer","one notch at a time"]],["by eye","new voltage"]);
loop("loop7",[["Motors, DC link","speed, current, volts"],["Sensors",""],["Control rack","compares with target"],["Converters","switch IGBTs"]],["by wire","correction"]);
}
