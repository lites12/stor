const CACHE_NAME = 'devstore-v2';

const Files = ['./', './index.html', './style.css', './script.js',
    './manifest.json', './icons/icon-192.png', './icons/icon-512.png',
    './icons/screenshot-mobile.png', './icons/screenshot-desktop.png'];

self.addEventListener('instal', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then(()=> caches.addAll(Files)));
});

self.addEventListener('fetch', (e)=> {
    e.respondWith(caches.match(e,requst).then((r)=> r || fetch(e.request)));
});

self.addEventListener('active', (e)=>{
    e.waitUntil(
        caches.keys().then((names)=>
            Promise.all(names.filter((n)=> n !== CACHE_NAME).map((n)=> caches.delete(n)))
        )
    );
});