'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{performance}=require('node:perf_hooks'),C=require('./cognitive.js');
const pack=JSON.parse(fs.readFileSync(process.argv[2]||'../CESAR-MEMORY-PACK-1.0.json','utf8')),notes=pack.notes,before=JSON.stringify(pack);let count=0;
function test(name,fn){fn();count++;console.log('OK '+name)}
function search(q,opts={}){return C.search(notes,q,opts)}
function top(q,title){let r=search(q);assert.equal(r.hits[0]?.n.title,title);return r;}
test('Afinación y acentos',()=>{let r=top('¿Cuándo fue la última afinacion de mi Meriva?','Afinación Meriva 2005');assert.match(r.hits[0].snippets[0].text,/181,882/);});
test('Kilometraje y sinónimo correa',()=>{let r=top('¿A qué kilometraje cambié la correa de distribución de mi Meriva?','Banda de distribución: historial');assert.match(r.hits[0].snippets[0].text,/179,000/);});
test('Pendientes',()=>top('¿Qué mantenimiento le falta a mi Meriva?','Pendientes actualizados antes del viaje'));
test('Herramientas HVAC',()=>top('¿Qué herramientas tengo para trabajar en refrigeración?','Inventario base de herramientas'));
test('Catálogo',()=>top('¿Qué servicios ofrece Aire y Confort?','Catálogo de servicios'));
test('Precio ausente no se inventa a partir de código de pieza',()=>assert.equal(search('¿Cuánto cuesta el filtro de cabina de mi Meriva?').hits.length,0));
test('Dato desconocido con área conocida',()=>{let r=search('¿Cuántos caballos tiene mi Meriva?');assert.equal(r.hits.length,0);assert.ok(r.missing.includes('caballos'));});
test('Tema inexistente',()=>assert.equal(search('unicornio plutonio').hits.length,0));
test('Concordancia parcial no es evidencia',()=>{let r=search('filtro cabina platino');assert.equal(r.hits.length,0);assert.ok(r.partial.length);});
test('Sin consulta concreta',()=>assert.equal(search('¿Qué sabes de mi Meriva?').hits.length,0));
test('Área explícita respeta filtro',()=>assert.equal(search('afinación',{area:'HVAC'}).hits.length,0));
test('Archivadas y plantillas excluidas',()=>{let base={id:'x',title:'zzprueba',tags:[],body:'zzprueba',area:'Meriva',links:[]};assert.equal(C.search([{...base,state:'Archivado'},{...base,id:'y',state:'Activo',source:'Plantilla inicial'}],'zzprueba').hits.length,0);});
test('Texto literal y offsets íntegros',()=>{for(let h of search('banda distribución').hits)for(let b of h.snippets)assert.equal(h.n.body.slice(b.start,b.end),b.text);});
test('Texto largo preserva offsets y limita fragmentos',()=>{let n={id:'x',title:'refrigerante',tags:['refrigerante'],body:'x '.repeat(2000)+'refrigerante R410A.\nNo sustituir sin consultar el manual.',state:'Activo',area:'HVAC',links:[]};let r=C.search([n],'refrigerante');assert.ok(r.hits.length);for(let b of r.hits[0].snippets){assert.equal(n.body.slice(b.start,b.end),b.text);assert.ok(b.text.length<=1600)}});
test('Relaciones registradas no pasan a evidencia',()=>{let r=search('afinación');let rel=C.related(notes,r.hits,pack.pairs,pack.pairTimes);let direct=new Set(r.hits.map(h=>h.n.id));assert.ok(rel.length);assert.ok(rel.every(h=>!direct.has(h.n.id)));});
test('Contexto cita IDs y texto, no asociaciones',()=>{let r=search('banda distribución');let s=C.context('banda distribución',r,6000);assert.ok(s.includes(r.hits[0].n.id));assert.ok(s.includes(r.hits[0].snippets[0].text));assert.ok(s.length<=6000);});
test('Consulta sin escrituras en memorias, relaciones o historial',()=>assert.equal(JSON.stringify(pack),before));
test('Worker ejecuta motor real y devuelve resultado',()=>{let output;let env={self:{postMessage:x=>output=x}};vm.createContext(env);env.importScripts=()=>vm.runInContext(fs.readFileSync('cognitive.js','utf8'),env);vm.runInContext(fs.readFileSync('cognitive-worker.js','utf8'),env);env.self.onmessage({data:{id:7,notes,q:'afinación Meriva',pairs:pack.pairs,pairTimes:pack.pairTimes}});assert.equal(output.id,7);assert.equal(output.result.hits[0].n.title,'Afinación Meriva 2005');});
let elapsed=[];for(let i=0;i<30;i++){let t=performance.now();search('¿A qué kilometraje cambié la banda de distribución de mi Meriva?');elapsed.push(performance.now()-t)}elapsed.sort((a,b)=>a-b);console.log(`${count} pruebas de núcleo/worker superadas; mediana Node ${elapsed[15].toFixed(2)} ms, 50 notas, sin DOM ni clonación.`);
