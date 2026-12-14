const name='km-public-1'
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()))
const paths=['/static/main.css','/static/poppins.woff2','/static/fredoka.woff2','/static/logo-mark.svg','/static/illo-bowl.svg','/static/site.js','/static/offline.html']
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(paths))))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 if(paths.includes(u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(u.pathname)))
 else if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('/static/offline.html')))
})
