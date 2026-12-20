const CACHE='bfp-v6.9.8-return-base-access-92d0222103bf';
const CORE=['./','./index.html','./style.css','./app.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'];
const CUES=['front_left','front','front_right','left','right','back_left','back','back_right','three','two','one','ready','start','rest','pause','resume','end','finish'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);await c.addAll(CORE);
 const r=await fetch('./voice/manifest.json',{cache:'no-store'});
 if(!r.ok)throw Error('voice manifest missing');let m=await r.clone().json();
 if(!['mp3','wav'].includes(m.format))throw Error('invalid voice format');
 await c.put('./voice/manifest.json',r);
 await c.addAll(['tsumugi','mesuo','ritsu'].flatMap(id=>CUES.map(key=>`./voice/${id}/${key}.${m.format}`)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bfp-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.open(CACHE).then(c=>c.match(event.request).then(hit=>hit||fetch(event.request).catch(()=>event.request.mode==='navigate'?c.match('./index.html'):Response.error()))))});
