/* Cielo claro: funciona sin internet. Primero busca la versión nueva y, si no hay señal, usa la guardada. */
const C='cielo-claro-v1',BASE=['cielo-claro.html','cielo-claro.webmanifest','cielo-claro-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cielo-claro-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),g=await c.match('cielo-claro.html');try{const r=await Promise.race([fetch(q),new Promise((_,x)=>setTimeout(x,g?4000:20000))]);if(r.ok)c.put('cielo-claro.html',r.clone());return r}catch{return g||Response.error()}})());return}
  if(u.origin===location.origin&&BASE.some(b=>u.pathname.endsWith('/'+b))||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(q),n=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r});if(g){n.catch(()=>{});return g}return n})());
});
