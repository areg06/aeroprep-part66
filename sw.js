"use strict";

importScripts("./offline-manifest.js");

const { version, files } = self.AEROPREP_OFFLINE;
const scope = self.registration.scope;
const cachePrefix = "aeroprep-offline:" + encodeURIComponent(scope) + ":";
const releaseCache = cachePrefix + version;
const indexURL = new URL("index.html", scope).href;
const assets = new Map(files.map((file) => [new URL(file.path, scope).href, file.integrity]));

// Opening latest.html explicitly requests the new release, even with another tab open.
self.addEventListener("message", (event) => {
  if (event.data === "activate-release") event.waitUntil(self.skipWaiting());
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(releaseCache);
      // addAll commits the batch atomically. Integrity checks also reject mixed deployments.
      const requests = Array.from(
        assets,
        ([url, integrity]) =>
          new Request(url, { cache: "reload", credentials: "same-origin", integrity }),
      );
      try {
        await cache.addAll(requests);
      } catch (error) {
        await caches.delete(releaseCache);
        throw error;
      }
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Normal background updates wait for readers using the earlier release to close.
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(cachePrefix) && key !== releaseCache)
          .map((key) => caches.delete(key)),
      );
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;

  const url = new URL(request.url);
  url.search = "";
  url.hash = "";
  const key = request.mode === "navigate" && url.href === scope ? indexURL : url.href;
  if (!assets.has(key)) return;

  event.respondWith(
    (async () => {
      // Browser storage can be cleared or evicted independently of the registration.
      const saved = await caches.match(key, { cacheName: releaseCache }).catch(() => undefined);
      return saved || fetch(request);
    })(),
  );
});
