self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'New task',{body:d.body||'Open Lobbi Tasks to see it.',tag:d.tag,data:{url:d.url},icon:'icon-192.png?3',badge:'icon-192.png?3',requireInteraction:true,vibrate:[200,100,200]}))});
// a tap opens the exact task; only links inside this app are followed
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data?.url,go=typeof u=='string'&&/^\.\/\?m=[a-z0-9-]+#go-[a-z]-[\w-]{0,40}$/.test(u)?u:'';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{const w=c.find(x=>x.url.startsWith(self.registration.scope)&&x.url.includes('#staff'));if(!w)return self.clients.openWindow(go||'./#staff');if(go)w.postMessage({go});return w.focus()}))});
