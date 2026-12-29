// Eivindland som app. Denne fila holder selve appen og kartflisene du har sett på, lagret på telefonen,
// så kartet åpner raskt og virker der det ikke er dekning.
const UTGAVE = 'e5115589ea';
const SKALL = 'eivindland-skall-' + UTGAVE, FLISER = 'eivindland-fliser-v1', MAKS = 4000;
const SKALLFILER = ['./', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
const KARTVERTER = ['tiles.mapterhorn.com', 's3.amazonaws.com', 'wms.geonorge.no', 'cache.kartverket.no', 'server.arcgisonline.com', 'geo.ngu.no'];

self.addEventListener('install', e => e.waitUntil(caches.open(SKALL).then(c => c.addAll(SKALLFILER)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('eivindland-skall-') && k !== SKALL) await caches.delete(k);
  await self.clients.claim();
})()));

// Appen selv: svar straks fra lageret, og hent en ny utgave i bakgrunnen til neste gang den åpnes.
async function skall(e) {
  const c = await caches.open(SKALL), sti = new URL(e.request.url).pathname;
  const nøkkel = sti.endsWith('/index.html') ? sti.slice(0, -10) : sti;
  const lagret = await c.match(nøkkel);
  const fersk = fetch(e.request, { cache: 'no-cache' }).then(svar => { if (svar.ok) c.put(nøkkel, svar.clone()).catch(() => {}); return svar; });
  if (!lagret) return fersk;
  e.waitUntil(fersk.catch(() => {}));
  return lagret;
}
// Kartfliser: det som er hentet én gang, ligger på telefonen. Bare vellykkede svar med kartinnhold lagres.
let teller = 0;
async function flis(e) {
  const c = await caches.open(FLISER), lagret = await c.match(e.request, { ignoreVary: true });
  if (lagret) return lagret;
  const svar = await fetch(e.request);
  if (svar.status === 200 && /^(image\/|application\/(x-protobuf|vnd\.mapbox-vector-tile|octet-stream))/i.test(svar.headers.get('content-type') || '')) {
    e.waitUntil(c.put(e.request, svar.clone()).then(() => (++teller % 150 === 0 ? rydd(c) : null)).catch(() => {}));
  }
  return svar;
}
async function rydd(c) { const n = await c.keys(); for (const k of n.slice(0, Math.max(0, n.length - MAKS))) await c.delete(k); }

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === self.location.origin) { e.respondWith(skall(e)); return; }
  if (KARTVERTER.includes(u.hostname) && !/request=(getfeatureinfo|getlegendgraphic)/i.test(u.search)) e.respondWith(flis(e));
});
