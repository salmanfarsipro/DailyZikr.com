const OFF='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;padding:24vh 16px;text-align:center;font-family:system-ui;background:#eef6f3;color:#0f3b2c"><h3>পাতাটি লোড হয়নি</h3><p>সংযোগ দেখে আবার চেষ্টা করুন।</p><button onclick="location.reload()" style="padding:12px 24px;border:0;border-radius:12px;background:#2b9d75;color:#fff;font:inherit">আবার চেষ্টা করুন</button>';
self.oninstall=()=>skipWaiting();
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dz')&&n!='dz3').map(n=>caches.delete(n)))).then(()=>location.protocol=='https:'?clients.claim():registration.unregister()));
self.onfetch=e=>{const r=e.request;if(location.protocol!='https:'||r.method!='GET')return;
if(/^https:\/\/fonts\.(googleapis|gstatic)\.com/.test(r.url))return e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open('dz3').then(c=>c.put(r,y));return x})));
if(!r.url.startsWith(location.origin)||r.url.includes('admin'))return;
const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open('dz3').then(c=>c.put(r,y))}return x});e.waitUntil(net.catch(()=>{}));
e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,1500)).then(()=>caches.match(r,{ignoreSearch:true})).then(m=>m||net)]).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode=='navigate'?new Response(OFF,{headers:{'Content-Type':'text/html;charset=utf-8'}}):Response.error())))};
