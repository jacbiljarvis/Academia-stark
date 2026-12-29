const $=id=>document.getElementById(id),m=$("m");
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem("ac_"+k))??d;}catch(e){return d;}};
const pon=(k,v)=>{try{localStorage.setItem("ac_"+k,JSON.stringify(v));}catch(e){}};
const el=(t,x,p=m)=>{const e=document.createElement(t);e.textContent=x;p.append(e);return e;};
const btn=(x,f,p)=>{const b=el("button",x,p);b.onclick=f;return b;};
const estado=i=>lee("m"+i,{l:0,v:[],q:0});
const avance=i=>{const s=estado(i);return s.v.length+(s.q>=4?1:0);};
function limpia(t){m.textContent="";scrollTo(0,0);if(t)el("h2",t);}
function inicio(){limpia();el("h1","Academia Stark");const r=btn("",()=>{r.classList.add("on");s.textContent="A su servicio, Señor.";setTimeout(()=>r.classList.remove("on"),700);});r.id="r";r.setAttribute("aria-label","Reactor");const s=el("p","Elija un módulo, Señor.");s.style.textAlign="center";
 const total=M.reduce((a,x,i)=>a+avance(i),0),med=M.filter((x,i)=>avance(i)===6).length;el("p",`Progreso: ${Math.round(total/60*100)}% · Medallas: ${"🏅".repeat(med)||"0"}`);const p=el("progress","");p.max=60;p.value=total;
 const g=el("div","");g.className="g";M.forEach((x,i)=>{const b=btn("",()=>leccion(i,estado(i).l),g);b.style.setProperty("--c",x[2]);el("i",x[0],b);el("span",`${x[1]} ${avance(i)===6?"🏅":avance(i)+"/6"}`,b);});
 el("h2","Llave de Gemini");const k=el("input","");k.type="password";k.placeholder=lee("llave")?"Llave guardada ✅":"Pegue su llave";btn("Guardar llave",()=>{if(k.value.trim()){pon("llave",k.value.trim());inicio();}});if(lee("llave"))btn("Borrar llave",()=>{pon("llave","");inicio();});}
function leccion(i,n){const x=M[i],s=estado(i);s.l=n;pon("m"+i,s);const[t,c]=x[3][n].split("|");limpia(`${x[0]} ${x[1]}`);el("p",`Lección ${n+1} de 5`);const p=el("progress","");p.max=5;p.value=n+1;el("h3",t);el("div",c).className="caja";
 const r=el("div","");r.className="caja";r.hidden=true;const g=btn("✨ Explíqueme paso a paso (Gemini)",async()=>{r.hidden=false;if(!lee("llave"))return r.textContent="Guarde su llave de Gemini en la portada, Señor.";g.disabled=true;r.textContent="Pensando, Señor...";
  try{const a=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":lee("llave")},signal:AbortSignal.timeout(60000),body:JSON.stringify({contents:[{parts:[{text:`Trátame de "Señor". En español sencillo de Nicaragua, explica paso a paso y con ejemplos del día a día en Jinotepe, sin inventar datos ni prometer ganancias: ${t}. ${c}`}]}]})});const j=await a.json();if(!a.ok)throw 0;r.textContent=j.candidates[0].content.parts.map(q=>q.text||"").join("");}
  catch(e){r.textContent="Gemini no contestó, Señor. Revise su llave e internet.";}g.disabled=false;});m.append(r);
 btn(n<4?"Siguiente ➡️":"Ir al ejercicio ➡️",()=>{const s=estado(i);s.v=[...new Set([...s.v,n])];pon("m"+i,s);n<4?leccion(i,n+1):ejercicio(i);});if(n)btn("⬅️ Anterior",()=>leccion(i,n-1));btn("Volver al inicio",inicio);}
function ejercicio(i){limpia("Ejercicio práctico");el("div",M[i][4]).className="caja";const a=el("textarea",lee("e"+i,""));a.rows=6;a.placeholder="Escriba aquí, Señor";a.oninput=()=>pon("e"+i,a.value);btn("Hacer la prueba ➡️",()=>prueba(i,0,0));btn("Volver al inicio",inicio);}
function prueba(i,n,ok){const q=M[i][5];if(n===5){const s=estado(i);s.q=Math.max(s.q,ok);pon("m"+i,s);limpia(ok>=4?"¡Bien hecho, Señor! 🏅":"Casi, Señor");el("p",`Acertó ${ok} de 5. La medalla pide 4 y las 5 lecciones.`);btn("Repetir prueba",()=>prueba(i,0,0));return btn("Volver al inicio",inicio);}
 const[p,c,...mal]=q[n].split("|");limpia(`Pregunta ${n+1} de 5`);el("p",p);const nota=el("p","");let listo=false;const ops=[c,...mal].sort(()=>Math.random()-.5).map(o=>btn(o,()=>{if(listo)return;listo=true;const bien=o===c;nota.textContent=bien?"¡Correcto, Señor!":"La correcta es: "+c;btn("Siguiente ➡️",()=>prueba(i,n+1,ok+bien));}));btn("Volver al inicio",inicio);}
inicio();navigator.serviceWorker?.register("sw.js").catch(()=>{});navigator.storage?.persist?.();
