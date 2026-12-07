'use strict';
(function(root){
 const KEY='cesar.neuromap.personality.v1';
 const defaults=Object.freeze({name:'NEUROMAP',tone:'technical',voice:'',rate:1,pitch:1});
 const tones=['technical','friendly','concise'];
 const bounded=(v,lo,hi,d)=>typeof v==='number'&&Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d;
 function normalize(raw){const x=raw&&typeof raw==='object'?raw:{};let name=typeof x.name==='string'?x.name.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,40):'';return {name:name||defaults.name,tone:tones.includes(x.tone)?x.tone:defaults.tone,voice:typeof x.voice==='string'?x.voice.slice(0,512):'',rate:bounded(x.rate,.75,1.35,1),pitch:bounded(x.pitch,.7,1.3,1)};}
 function load(store){try{let s=store.getItem(KEY);return {settings:normalize(s===null?null:JSON.parse(s)),error:''};}catch(e){return {settings:normalize(null),error:'No se pudieron leer los ajustes. Se usan valores predeterminados.'};}}
 function save(store,raw){const s=normalize(raw);store.setItem(KEY,JSON.stringify(s));return s;}
 function eligible(voices){return Array.from(voices||[]).filter(v=>v&&v.localService===true&&/^es(?:[-_]|$)/i.test(v.lang||'')&&typeof v.voiceURI==='string'&&v.voiceURI.length>0&&v.voiceURI.length<=512);}
 function choose(voices,id){let v=eligible(voices);return id?v.find(x=>x.voiceURI===id)||null:v.find(x=>/^es[-_]MX$/i.test(x.lang))||v.find(x=>x.default)||v[0]||null;}
 function framing(raw,found){let s=normalize(raw);if(!found)return {heading:s.name+' · No encontré nada con evidencia suficiente',intro:'No se obtuvo evidencia suficiente en tus memorias.'};const intro={technical:'Evidencia recuperada de la base local. Consulta las fuentes.',friendly:'Encontré estas notas para ti. Revisemos juntos las fuentes.',concise:'Coincidencias directas. Fuentes abajo.'};return {heading:s.name+' · Respuesta local',intro:intro[s.tone]};}
 function speech(raw,result){let hits=Array.isArray(result?.hits)?result.hits:[];if(!hits.length)return '';let parts=hits.slice(0,3).map((h,i)=>`Fuente ${i+1}: ${h.n.title}. ${h.snippets.map(b=>b.text).join('. ')}. Fuente registrada: ${h.n.source||'Sin fuente'}.`);return [framing(raw,true).intro,'Lectura de fragmentos literales, no hechos verificados.',...parts,hits.length>3?'Solo leí las tres primeras fuentes. Consulta las demás en pantalla.':''].filter(Boolean).join(' ');}
 const api={KEY,defaults,normalize,load,save,eligible,choose,framing,speech};if(typeof module==='object'&&module.exports)module.exports=api;else root.Personality=api;
})(typeof globalThis==='object'?globalThis:this);
