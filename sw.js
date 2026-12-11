// Offline support. The page is fetched from the network first (so updates show at once) and falls back to the cache
// when offline; fonts and icons come from the cache first. VERSION is replaced by build.py on every build.
const VERSION='4371df9008',CACHE='wbd-'+VERSION;
const FILES=['./','index.html','manifest.webmanifest','fonts/dela.woff2','fonts/mplus-500.woff2','fonts/mplus-800.woff2',
  'icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res;})
      .catch(()=>caches.match('index.html',{ignoreSearch:true})));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r)));});
