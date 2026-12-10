const CACHE='mathbridge-shell-v2-bilingual';
const CORE=['./','./index.html','./styles.css','./app.mjs','./data.mjs','./engine.mjs','./i18n.mjs','./assets/fonts/nunito-400.woff','./assets/fonts/nunito-700.woff','./manifest.webmanifest','./assets/icon.svg','./assets/landscape.svg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mathbridge-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  try{const response=await fetch(event.request);if(response.ok){const cache=await caches.open(event.request.url.includes('/resources/')?'mathbridge-resources-v1':CACHE);await cache.put(event.request,response.clone()).catch(()=>{});}return response;}
  catch{const cached=await caches.match(event.request);if(cached)return cached;if(event.request.mode==='navigate'&&!new URL(event.request.url).pathname.match(/\.[a-z0-9]+$/i))return (await caches.match(new URL('./index.html',self.location.href).href))||Response.error();return new Response('Tệp chưa được lưu ngoại tuyến. Hãy kết nối mạng và tải lại. / File not cached. Connect to the internet and reload.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});}
 })());
});
