// sayaç sayfasının bildirimleri (stats.html): gelen satış haberini gösterir
self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.title||"Zepix",{body:d.body||"Yeni satış",icon:"img/panel-192.png"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.includes("stats.html"));return c?c.focus():self.clients.openWindow("stats.html")}))});
