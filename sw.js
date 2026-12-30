// เก็บไฟล์เกมไว้ในเครื่อง เปิดครั้งต่อไปเร็วและเล่นคนเดียวตอนไม่มีเน็ตได้
const V='spike-ca547161b8',CORE=["./", "app.webmanifest", "icon-192.png", "audio/audio.json", "audio/sfx.mp3", "audio/menu.mp3", "art/small.js"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n.startsWith('spike-')).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/net.json'))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(q=>{if(q.ok){const c=q.clone();caches.open(V).then(k=>k.put('./',c))}return q}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(q=>{if(q.status===200){const c=q.clone();caches.open(V).then(k=>k.put(r,c))}return q})))});
