'use strict';
// FOUNDATION: a single atomic head + immutable migration snapshot + previous meaningful revision.
// No network requests. Old localStorage is never written or deleted by this module.
const NMStorage=(()=>{
 const name='cesar-neuromap-core-v1', store='snapshots', key='cesar.neuromap.v1';
 let connection=null;
 function open(){if(connection)return Promise.resolve(connection);return new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB)return reject(Error('IndexedDB no está disponible.'));
  const req=indexedDB.open(name,1);let cancelled=false;
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(store))req.result.createObjectStore(store,{keyPath:'id'});};
  req.onblocked=()=>{cancelled=true;reject(Error('IndexedDB bloqueada por otra pestaña. Ciérrala y recarga.'));};
  req.onerror=()=>reject(req.error||Error('No se pudo abrir IndexedDB.'));
  req.onsuccess=()=>{if(cancelled){req.result.close();return;}connection=req.result;connection.onversionchange=()=>{connection.close();connection=null;};resolve(connection);};
 });}
 function readLegacy(){return localStorage.getItem(key);}
 async function tx(mode,keys,fn){let c=await open();return new Promise((resolve,reject)=>{
  let t;try{t=mode==='readwrite'?c.transaction(store,mode,{durability:'strict'}):c.transaction(store,mode);}catch(e){try{t=c.transaction(store,mode);}catch(err){reject(err);return;}}
  let s=t.objectStore(store),values={},remaining=keys.length,result,problem;
  t.oncomplete=()=>resolve(result);t.onabort=()=>reject(problem||t.error||Error('Transacción cancelada.'));t.onerror=()=>{};
  const run=()=>{try{result=fn(values,s);}catch(e){problem=e;try{t.abort();}catch{reject(e);}}};
  if(!remaining)run();else for(let k of keys){let r=s.get(k);r.onsuccess=()=>{values[k]=r.result;if(!--remaining)run();};}
 });}
 const get=id=>tx('readonly',[id],v=>v[id]);
 const inspect=()=>tx('readonly',['head','legacy','migration','previous'],v=>v);
 function conflict(msg){let e=Error(msg);e.code='CONFLICT';return e;}
 async function initialize(data,expectedRaw){
  await tx('readwrite',['head','legacy','migration'],(v,s)=>{
   if(v.head)return;
   if(v.legacy||v.migration)throw Error('Falta la cabecera de una base existente. No se sobrescribirá.');
   if(readLegacy()!==expectedRaw)throw conflict('La copia antigua cambió durante la migración. Recarga.');
   if(!data)throw Error('No hay datos válidos para iniciar. Importa un respaldo válido.');
   const at=new Date().toISOString();s.put({id:'head',rev:1,data,at});s.put({id:'legacy',raw:expectedRaw,at});s.put({id:'migration',raw:expectedRaw,data,at});
  });
  const v=await inspect();if(!v.head||!v.legacy||!v.migration)throw Error('La migración no pudo verificarse.');return v;
 }
 async function write(data,expectedRev,checkpoint=true){return tx('readwrite',['head','legacy'],(v,s)=>{
  if(!v.head||!v.legacy||v.head.rev!==expectedRev)throw conflict('Otra pestaña modificó la base. Recarga antes de guardar.');
  if(readLegacy()!==v.legacy.raw)throw conflict('Una versión antigua cambió localStorage. Revisa la copia antigua en Datos.');
  if(checkpoint)s.put({...v.head,id:'previous'});
  const head={id:'head',rev:expectedRev+1,data,at:new Date().toISOString()};s.put(head);return head;
 });}
 async function acceptLegacy(expectedRev,expectedRaw){return tx('readwrite',['head','legacy'],(v,s)=>{
  if(!v.head||!v.legacy||v.head.rev!==expectedRev)throw conflict('Otra pestaña cambió la base. Recarga.');
  if(readLegacy()!==expectedRaw)throw conflict('La copia antigua volvió a cambiar. Exporta de nuevo.');
  const at=new Date().toISOString();s.put({id:'legacy',raw:expectedRaw,at});const head={...v.head,rev:expectedRev+1,at};s.put(head);return head;
 });}
 return {open,readLegacy,inspect,get,initialize,write,acceptLegacy};
})();
