// Keep caches scoped to this installation, including GitHub Pages project subdirectories.
const PREFIX='microverse-'+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+'v1.0.0-rc.1',FILES=['./','./index.html','./style.css','./engine.mjs','./profile.mjs','./campaign.mjs','./save.mjs','./backup.mjs','./tutorial.mjs','./game.mjs','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(name=>name.startsWith(PREFIX)&&name!==CACHE).map(name=>caches.delete(name)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const request=event.request,root=new URL(self.registration.scope),url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(request.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===root.pathname+'index.html')){
   const shell=await cache.match(new URL('index.html',root).href);if(shell)return shell;
  }
  const hit=await cache.match(request);return hit||fetch(request);
 })());
});
