'use strict';
const CACHE='cesar-neuromap-4.4-personality-1';
const V='?v=4.4-f5';
const ASSETS=['./','./index.html','./style.css'+V,'./storage.js'+V,'./app.js'+V,'./engine.js'+V,'./extras.js'+V,'./brain.js'+V,'./upgrade.js'+V,'./cognitive.js'+V,'./cognitive-ui.js'+V,'./cognitive-worker.js'+V,'./reasoning.js'+V,'./reasoning-ui.js'+V,'./reasoning-worker.js'+V,'./drafts.js'+V,'./drafts-ui.js'+V,'./drafts-worker.js'+V,'./personality.js'+V,'./personality-ui.js'+V,'./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
const urls=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();/* keep prior caches for old tabs; never touch IndexedDB */})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!urls.has(e.request.url))return;e.respondWith((async()=>{let c=await caches.open(CACHE),hit=await c.match(e.request);return hit||fetch(e.request);})());});
