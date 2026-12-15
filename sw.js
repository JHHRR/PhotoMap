const files=["assets/index-L0c5Xtzf.css","assets/index-BwqEEokY.js","assets/full.esm-DoFl4RTa.js","index.html","PhotoMap-Library.shortcut","PhotoMap-Library.zip","PhotoMap.shortcut","app.webmanifest","beijing.json","icon180.png","icon192.png","icon512.png","pin.svg","places.json","regions.json","relief.jpg","sphere.json","world-atlas-LICENSE.txt","world.json"], version="e1f70468d4d29c";
const prefix = "PhotoMap:" + self.registration.scope + ":";
const name = prefix + version;
const urls = new Set(
  files.map((f) => new URL(f, self.registration.scope).href),
);
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(name)
      .then((c) =>
        c
          .addAll([...urls].map((u) => new Request(u, { cache: "reload" })))
          .then(() => self.skipWaiting()),
      ),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url =
    e.request.url === self.registration.scope
      ? new URL("index.html", self.registration.scope).href
      : e.request.url;
  if (!urls.has(url)) return;
  e.respondWith(
    caches
      .open(name)
      .then(async (c) => (await c.match(url)) || fetch(e.request)),
  );
});
