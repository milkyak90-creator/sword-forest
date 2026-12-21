/* 검의 숲 오프라인·빠른 실행용 (페이지는 항상 새로 받고, 그림·소리는 저장해 두었다가 씀) */
const C='sf-v1797871919';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));return}
  e.respondWith(caches.open(C).then(x=>x.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok)x.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))});
