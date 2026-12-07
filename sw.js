'use strict';
const CACHE='cesar-neuromap-4.1-local-1';
const V='?v=4.1-f2';
const ASSETS=['./','./index.html','./style.css'+V,'./storage.js'+V,'./app.js'+V,'./engine.js'+V,'./extras.js'+V,'./brain.js'+V,'./upgrade.js'+V,'./cognitive.js'+V,'./cognitive-ui.js'+V,'./cognitive-worker.js'+V,'./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
const urls=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();/* keep prior caches for old tabs; never touch IndexedDB */})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!urls.has(e.request.url))return;e.respondWith((async()=>{let c=await caches.open(CACHE),hit=await c.match(e.request);return hit||fetch(e.request);})());});
