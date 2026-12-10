/* GOCHI offline service worker (owner 2026-12-09: "the web version fully offline").
 * Written into dist/sw.js by the build (vite.config.ts → offline-sw): __BUILD__ and __SHELL__ are filled in.
 *
 * - install: puts the whole app shell of this build into Cache Storage (HTML, JS, CSS, fonts, UI images,
 *   room picture, clip manifest). Every file carries its fingerprint (owner 2026-12-10: "update only the marked
 *   ones"): a file whose fingerprint did not change is copied from the old cache, only changed files are downloaded. The capybara clips themselves are already kept on the device one by one
 *   in IndexedDB (src/proto/mediaCache.ts, all of them are downloaded on the first run) — copying 100+ MB a
 *   second time into Cache Storage would only double the space the phone gives us.
 * - pages: network first (a new build is seen at once), cached page when there is no network (or it hangs).
 * - media/manifest.json: network first, cached copy offline → the game finds its clips in IndexedDB.
 * - version.json: network only (offline there is simply no update).
 * - other files of the build: cache first, then network (and keep what came).
 * - clips (.mp4): never touched here (IndexedDB + range requests).
 * - background sync: sends the offline action journal (src/proto/journal.ts) when the network is back,
 *   even if the game is closed (Chrome / Android; iPhone sends on the next start).
 * Kill switch: open any page with ?nosw → the page unregisters this worker and drops its caches.
 */
const BUILD = "1796910062844";
const SHELL = {"assets/LoadScreen-B61ajy93.js":"1f2c4845c244","assets/LoadScreen-C6s3fu2q.css":"1532bbb1bb65","assets/gochi/manifest.json":"cf2ebc81e3e5","assets/jsx-runtime-Db-_YT-E.js":"19d3f78cf3bb","assets/lab-Dsyl3LvR.js":"c50bd9937f4b","assets/layers-BcNS2Jrd.js":"30562bc079da","assets/light-nBSqlXSI.js":"1e4db286f4f3","assets/loader-B-XcCzJ2.js":"0a48ece06ce5","assets/main-BV0yOAyr.js":"48b940b600b4","assets/main-CxZW9vsS.js":"bd73408dfec9","assets/main-DtbtaTzH.css":"dd3c3d5d48ef","assets/modulepreload-polyfill-P2Xu9kJm.js":"367056bb5121","assets/proto-BXCx7XLQ.css":"9b5d60fd3d3e","fonts/mocha-squishy.otf":"c89955964e62","index.html":"618c4b5a06c5","manifest.webmanifest":"1db8ba8a50d7","media/egg_poster.jpg":"f7e683af642a","media/manifest.json":"413c4da6077f","media/room.jpg":"ab13f7bf8e9b","proto.html":"186efd4648b2","proto.webmanifest":"442230d93b72","ui/capsule.png":"2eeaa4f49b94","ui/diaper_new.png":"48135e5ff4a0","ui/light/mask.png":"a5b220e0d608","ui/light/plate.png":"047485ab32c0","ui/load_capsule.webp":"e58c287e4eb5","ui/load_capsule_mask.webp":"3a54cff09c22","ui/load_space.webp":"8bf98af778a2","ui/menu_care.png":"aeddd41b5ef4","ui/menu_food.png":"a131d93eabc9","ui/menu_play.png":"f175665c855d","ui/menu_relax.png":"88e73613b6b8","ui/menu_sleep.png":"336e9ad857e3","ui/menu_training.png":"b5e60cfeb57e","ui/menu_treats.png":"8b20068354f2","ui/menu_water.png":"b982a2e76628","ui/paw.svg":"68274c2df14c","ui/tube_cap.png":"04c1bb2fef2b"}; // { path relative to this file: fingerprint }
const CACHE = 'gochi-shell-' + BUILD;
const RUNTIME = 'gochi-runtime';
const SCOPE = new URL('./', self.location).href;
const MUST = ['proto.html']; // install fails (old worker stays) if these cannot be cached

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const old = (await caches.keys()).filter((k) => k.startsWith('gochi-shell-') && k !== CACHE);
    const paths = Object.keys(SHELL);
    let copied = 0, fetched = 0;
    const res = await Promise.allSettled(paths.map(async (p) => {
      const fp = SHELL[p], url = SCOPE + p;
      if ((await c.match(url))?.headers.get('x-gochi-fp') === fp) return;
      for (const k of old) {
        const hit = await (await caches.open(k)).match(url);
        if (hit && hit.headers.get('x-gochi-fp') === fp) { await c.put(url, hit); copied++; return; } // unchanged: no download
      }
      const r = await fetch(new Request(url, { cache: 'reload' }));
      if (!r.ok) throw new Error(p + ' ' + r.status);
      const h = new Headers(r.headers); h.set('x-gochi-fp', fp);
      await c.put(url, new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: h }));
      fetched++;
    }));
    console.log(`[gochi sw] ${BUILD}: ${copied} files kept, ${fetched} downloaded`);
    const failed = paths.filter((p, i) => res[i].status === 'rejected');
    if (failed.some((p) => MUST.includes(p))) throw new Error('shell not cached: ' + failed.join(', '));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('gochi-shell-') && k !== CACHE) await caches.delete(k);
    // runtime copies of older builds' hashed files are not needed by this build
    const rt = await caches.open(RUNTIME);
    for (const req of await rt.keys()) if (!req.url.includes('/media/manifest.json')) await rt.delete(req);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'nosw') e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('gochi-')) await caches.delete(k);
    await self.registration.unregister();
  })());
});

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

async function fromCache(req) {
  return (await caches.match(req)) || (await caches.match(req, { ignoreSearch: true }));
}

async function networkFirst(req, keepAs, ms) {
  try {
    const r = await Promise.race([fetch(req), timeout(ms)]);
    if (r.ok && keepAs) { const c = await caches.open(RUNTIME); await c.put(keepAs, r.clone()); }
    return r;
  } catch (err) {
    const hit = (keepAs && (await caches.match(keepAs))) || (await fromCache(req));
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;
  const path = new URL(req.url).pathname;
  if (path.endsWith('.mp4') || req.headers.has('range')) return;
  if (path.endsWith('/version.json')) return;
  if (req.mode === 'navigate') {
    // the page of another build may come back from the network; offline: this build's page (query ignored)
    e.respondWith(networkFirst(req, null, 4000).catch(async () =>
      (await fromCache(req)) || (await caches.match(SCOPE + 'proto.html')) || Response.error()));
    return;
  }
  if (path.endsWith('/manifest.json')) {
    e.respondWith(networkFirst(req, req.url.split('?')[0], 4000));
    return;
  }
  e.respondWith((async () => {
    const hit = await fromCache(req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok && r.type === 'basic') { const c = await caches.open(RUNTIME); await c.put(req, r.clone()); }
    return r;
  })());
});

/* ---------- offline action journal: the same IndexedDB as src/proto/journal.ts ---------- */
function idb() {
  return new Promise((resolve, reject) => {
    const q = indexedDB.open('gochi-journal', 1);
    q.onupgradeneeded = () => {
      const d = q.result;
      if (!d.objectStoreNames.contains('events')) d.createObjectStore('events', { keyPath: 'n', autoIncrement: true });
      if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta');
    };
    q.onsuccess = () => resolve(q.result);
    q.onerror = () => reject(q.error);
  });
}
const done = (q) => new Promise((res, rej) => { q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });

async function sendJournal() {
  const d = await idb();
  const meta = d.transaction('meta').objectStore('meta');
  const endpoint = await done(meta.get('endpoint'));
  const device = await done(meta.get('device'));
  if (!endpoint) return;
  for (;;) {
    const batch = await done(d.transaction('events').objectStore('events').getAll(null, 200));
    if (!batch.length) return;
    const r = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schema: 1, device, sentAt: Date.now(), sentBy: 'sw:' + BUILD, events: batch }),
    });
    if (!r.ok) throw new Error('journal ' + r.status); // sync retries later
    const tx = d.transaction('events', 'readwrite');
    for (const ev of batch) tx.objectStore('events').delete(ev.n);
    await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
  }
}

self.addEventListener('sync', (e) => { if (e.tag === 'gochi-journal') e.waitUntil(sendJournal()); });
