'use strict';
importScripts('reasoning.js?v=4.3-f4');
self.onmessage=e=>{const {id,notes,pairs,opts}=e.data;try{self.postMessage({id,result:Reasoning.discover(notes,pairs,opts)});}catch(err){self.postMessage({id,error:String(err.message||err)});}};
