// 版本号由程序内容算出：内容一变，手机联网打开时就会下载新版，并自动换上
const V='labels-0f96c29c7510', F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>/^labels?-/.test(x)&&x!==V);
  await Promise.all(old.map(x=>caches.delete(x))); await clients.claim();
  // 早期版本（label- 开头）的页面自己不会刷新，这里替它刷新一次
  if(old.some(x=>x.startsWith('label-'))) for(const c of await clients.matchAll({type:'window'})) c.navigate(c.url).catch(()=>{});
})()));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
