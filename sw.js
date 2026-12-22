/* AUTOMO 금주 계획 — 오프라인에서도 앱 화면이 열리도록 하는 간단한 캐시 (네트워크 우선, 실패 시 캐시) */
const C='automo-planner-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r})
    .catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html')||caches.match('/'))));
});
