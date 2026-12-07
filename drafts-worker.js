'use strict';
importScripts('drafts.js?v=4.4-f5');
self.onmessage=e=>{let {id,text,mode,notes}=e.data;try{self.postMessage({id,result:Drafts.extract(text,mode,notes)});}catch(err){self.postMessage({id,error:String(err.message||err)});}};
