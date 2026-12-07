'use strict';
// Local, deterministic association proposals. No writes, no network, no generated facts.
(function(root){
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const stop=new Set(('para como desde hasta sobre entre esto esta este estas estos ese esa esos esas una uno unos unas del las los con por sin que cual cuales quien cuando donde puede pueden debe deben usar uso hacer tener tiene tienen datos dato informacion nota notas memoria memorias proyecto proyectos sistema sistemas nuevo nueva nuevos nuevas local personal area areas activo pendiente registro registrar revisiones revision base ejemplo general caso casos tambien solo cada otro otra otros otras mismo misma importante propio propia actual anteriores hoy siempre usuario usuarios cosas incluye incluir trabajo trabajos tipo tipos parte partes tecnica tecnico tecnicos tecnicas conocimiento conocimientos equipo equipos realizar realizado realizado proceso procesos version versiones fecha fechas confirmar verificar antes despues revisar posible posibles recomienda recomendado referencia referencias fuentes fuente contenido elementos lista primero segundo inicio indice cesar digital herramienta herramientas aplicacion aplicaciones servicio servicios mantenimiento seguridad diagnostico pruebas prueba funciones funcion propuestas propuesta pro confirmada confirmado automatica automatico archivos archivo').split(' '));
const aliases={sensores:'sensor',compresores:'compresor',ventiladores:'ventilador',cotizaciones:'cotizacion',respaldos:'respaldo',backups:'respaldo',backup:'respaldo',motores:'motor',refrigerantes:'refrigerante',simuladores:'simulador',simulacion:'simulador',etiquetas:'etiqueta',filtros:'filtro',juegos:'juego',clientes:'cliente',conexiones:'conexion',mangueras:'manguera',manuales:'manual',mediciones:'medicion'};
function terms(text){return [...new Set((norm(text).replace(/https?:\/\/[^\s]+/g,' ').match(/[a-z][a-z0-9]{2,}/g)||[]).map(w=>Object.hasOwn(aliases,w)?aliases[w]:w).filter(w=>!stop.has(w)))];}
const singleExcluded=new Set(['android','github','meriva','neuromap','hvac','personal']);
const key=(a,b)=>[a,b].sort().join('|');
function eligible(n){return n&&n.state!=='Archivado'&&n.body?.trim()&&!/^plantilla inicial/i.test(n.source||'')&&!(n.tags||[]).some(t=>['indice','inicio'].includes(norm(t)));}
function field(d,t){return [d.tags.has(t)?'etiquetas':null,d.title.has(t)?'título':null,d.body.has(t)?'texto':null].filter(Boolean).join(', ');}
function discover(notes,pairs={},opts={}){
 const docs=notes.filter(eligible).map(n=>({n,title:new Set(terms(n.title)),tags:new Set(terms((n.tags||[]).join(' '))),body:new Set(terms(n.body).slice(0,400)),all:null}));
 const df=new Map(),byTerm=new Map(),existing=new Set();
 for(let d of docs){d.all=new Set([...d.title,...d.tags,...d.body]);for(let t of d.all)df.set(t,(df.get(t)||0)+1);}
 for(let n of notes)for(let id of n.links||[])existing.add(key(n.id,id));
 for(let [k,v] of Object.entries(pairs||{}))if(Number(v)>0){let ids=k.split('|');if(ids.length===2)existing.add(key(...ids));}
 const ignored=new Set(opts.ignored||[]), area=opts.area||'', limit=Math.max(1,Math.min(40,Number(opts.limit)||24));
 // Inverted index. Common terms are deliberately ignored; bound worst-case posting sizes.
 for(let d of docs)for(let t of d.all){let count=df.get(t);if(count<2||count>Math.max(4,Math.min(50,Math.ceil(docs.length*.35))))continue;let list=byTerm.get(t)||[];list.push(d);byTerm.set(t,list);}
 const found=new Map();
 for(let [t,list] of byTerm){for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
  let a=list[i],b=list[j];if(a.n.area===b.n.area||(area&&a.n.area!==area&&b.n.area!==area))continue;
  const k=key(a.n.id,b.n.id);if(existing.has(k)||ignored.has(k))continue;
  let weight=(a.title.has(t)?3:0)+(b.title.has(t)?3:0)+(a.tags.has(t)?3:0)+(b.tags.has(t)?3:0)+(a.body.has(t)?1:0)+(b.body.has(t)?1:0);
  let strong=(a.title.has(t)||a.tags.has(t))&&(b.title.has(t)||b.tags.has(t));
  let anchored=a.title.has(t)||a.tags.has(t)||b.title.has(t)||b.tags.has(t);
  if(!anchored)continue;
  let entry=found.get(k);if(!entry){if(found.size>=60000)continue;entry={key:k,a:a.n.id,b:b.n.id,score:0,evidence:[],strong:0,anchored:0,rareStrong:0};found.set(k,entry);}
  let score=weight*Math.log(1+docs.length/df.get(t));entry.score+=score;entry.strong+=Number(strong);entry.rareStrong+=Number(strong&&df.get(t)<=4&&t.length>=5&&!singleExcluded.has(t));entry.anchored+=Number(anchored);if(entry.evidence.length<24)entry.evidence.push({term:t,a:field(a,t),b:field(b,t),score});
 }}
 let results=[...found.values()].filter(p=>(p.evidence.length>=2&&p.anchored>=1&&(p.strong>=1||p.anchored>=2))||p.rareStrong>0);
 results.sort((a,b)=>b.score-a.score||(a.key<b.key?-1:a.key>b.key?1:0));
 return {scanned:docs.length,total:results.length,proposals:results.slice(0,limit).map(p=>({...p,score:Math.round(p.score*10)/10,evidence:p.evidence.sort((a,b)=>b.score-a.score||a.term.localeCompare(b.term)).slice(0,8)}))};
}
function apply(notes,pairs,proposal){let a=notes.find(n=>n.id===proposal.a),b=notes.find(n=>n.id===proposal.b);if(!eligible(a)||!eligible(b)||a.area===b.area||proposal.key!==key(a.id,b.id))throw Error('La propuesta ya no es válida.');if(a.links.includes(b.id)||b.links.includes(a.id)||Object.entries(pairs||{}).some(([k,v])=>Number(v)>0&&key(...k.split('|'))===proposal.key))throw Error('La conexión ya existe.');if(a.links.length>=1000)throw Error('La memoria alcanzó su límite de enlaces.');a.links.push(b.id);return [a,b];}
const api={terms,key,eligible,discover,apply};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Reasoning=api;
})(globalThis);
