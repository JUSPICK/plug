// 한 번 받은 모델은 기기에 저장해 다음 실행부터 빠르게 시작
const C='plug-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plug-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const big=/(\.min\.js|model\.json|shard\d+of\d+)$/.test(u.pathname);
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{}))}return r});
  e.respondWith(big?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request)));
});
