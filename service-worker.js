// Offline opslag. Alle paden zijn relatief: de app staat op GitHub Pages in een submap.
// Verhoog SHELL bij een andere bestandslijst of andere bibliotheekversies.
const SHELL = 'offroad-shell-v5';
const TILES = 'offroad-tiles-v1';
const MAX_TILES = 1500; // ongeveer 30 MB; de oudste vallen eerst af

const APP = 'OFF-ROAD-NAVIGATOR.html';
const FILES = [APP, 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
// Zonder deze bibliotheken start de app niet
const LIBS = [
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
    'https://cdn.jsdelivr.net/npm/leaflet-draw@1.0.4/dist/leaflet.draw.min.css',
    'https://cdn.jsdelivr.net/npm/leaflet-draw@1.0.4/dist/leaflet.draw.min.js',
    'https://cdn.jsdelivr.net/npm/@tmcw/togeojson@5.8.1/dist/togeojson.umd.js',
    'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js',
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const isTile = url => url.hostname.endsWith('.tile.openstreetmap.org') || url.hostname === 'server.arcgisonline.com';

self.addEventListener('install', e => {
    self.skipWaiting();
    e.waitUntil(caches.open(SHELL).then(cache => cache.addAll([...FILES, ...LIBS])));
});

self.addEventListener('activate', e => {
    // Alleen eigen opslag opruimen: op github.io delen alle projecten één opslag
    e.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k.startsWith('offroad-') && k !== SHELL && k !== TILES).map(k => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    const url = new URL(e.request.url);
    if (url.origin === self.location.origin) e.respondWith(appFile(e.request));
    else if (LIB_HOSTS.includes(url.hostname)) e.respondWith(library(e.request));
    else if (isTile(url)) e.respondWith(tile(e));
    // Zoeken en routes gaan altijd rechtstreeks naar internet
});

// Eigen bestanden: nieuwste versie eerst, bij geen of traag internet de bewaarde
async function appFile(request) {
    const cache = await caches.open(SHELL);
    const saved = await cache.match(request, { ignoreSearch: true })
        || (request.mode === 'navigate' ? await cache.match(APP) : undefined);
    const fresh = fetch(request).then(async res => {
        const name = new URL(request.url).pathname.split('/').pop();
        if (res.ok && FILES.includes(name)) await cache.put(name, res.clone());
        return res;
    });
    if (!saved) return fresh;
    const slow = new Promise(resolve => setTimeout(resolve, 4000, saved));
    return Promise.race([fresh.catch(() => saved), slow]);
}

// Bibliotheken en lettertypen: vaste versies, dus de bewaarde is goed
async function library(request) {
    const cache = await caches.open(SHELL);
    const saved = await cache.match(request, { ignoreVary: true });
    if (saved) return saved;
    const res = await fetch(request.url, { mode: 'cors', credentials: 'omit' });
    if (res.ok) await cache.put(request.url, res.clone());
    return res;
}

// Kaarttegels: toon de bewaarde meteen en ververs hem op de achtergrond
let stored = 0;
async function tile(e) {
    const cache = await caches.open(TILES);
    const saved = await cache.match(e.request.url, { ignoreVary: true });
    const fresh = fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(async res => {
        if (res.ok) {
            await cache.put(e.request.url, res.clone());
            if (++stored % 50 === 0) await trimTiles(cache);
        }
        return res;
    });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
}

async function trimTiles(cache) {
    const keys = await cache.keys(); // oudste eerst
    await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_TILES)).map(k => cache.delete(k)));
}
