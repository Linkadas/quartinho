// Keeps a copy of the app on the device so it opens without internet.
// Change VERSION whenever the files change, so devices take the new copy.
const VERSION="quartinho-v11";
const FILES=["./", "index.html", "versao.txt", "manifest.webmanifest", "fonts/fonts.css", "fonts/pixelify-latin.woff2", "fonts/pixelify-latin-ext.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "sheets/alien.png", "sheets/braces.png", "sheets/bug.png", "sheets/bunny.png", "sheets/cat.png", "sheets/chip.png", "sheets/dino.png", "sheets/duck.png", "sheets/fox.png", "sheets/frog.png", "sheets/ghost.png", "sheets/moon.png", "sheets/mushroom.png", "sheets/penguin.png", "sheets/robot.png", "sheets/slime.png", "sheets/window.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// network first, so a new version shows up when online; the saved copy when offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;   // the weather service is asked directly, never saved
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
