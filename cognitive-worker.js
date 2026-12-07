'use strict';
importScripts('cognitive.js?v=4.1-f2');
self.onmessage=e=>{const {id,notes,q,area,pairs,pairTimes}=e.data;try{const result=Cognitive.search(notes,q,{area});result.related=Cognitive.related(notes,result.hits,pairs,pairTimes);self.postMessage({id,result});}catch(err){self.postMessage({id,error:String(err.message||err)});}};
