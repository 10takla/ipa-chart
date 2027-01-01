/* Service Worker for offline IPA Chart PWA.
 * Preserves existing model caches ("ipa-wasm-models-v1", "kokoro-voices").
 */
const SHELL_CACHE = "ipa-shell-v8";
const ASSETS_CACHE = "ipa-assets-v4";
const PRESERVED_CACHES = new Set([SHELL_CACHE, ASSETS_CACHE, "ipa-wasm-models-v1", "kokoro-voices"]);
const NETWORK_TIMEOUT_MS = 6000;

const FALLBACK_SHELL = [
  "./",
  "index.html",
  "styles.css",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon.svg",
  "dist/app.css",
  "dist/app.js",
  "vendor/codemirror/cm6-il.js",
];

function resolveInScope(relPath) {
  return new URL(relPath, self.registration.scope).href;
}

function normalizeCacheKey(rawUrl) {
  const u = new URL(rawUrl);
  u.search = "";
  u.hash = "";
  return u.href;
}

function isSameOriginInScope(url) {
  if (url.origin !== self.location.origin) return false;
  const scopeUrl = new URL(self.registration.scope);
  return url.pathname.startsWith(scopeUrl.pathname);
}

function isHeavyAsset(relPath) {
  return (
    relPath.startsWith("vendor/espeak-ng/") ||
    relPath.startsWith("data/misaki/") ||
    relPath.startsWith("data/openepd") ||
    relPath.startsWith("icons/") ||
    relPath.startsWith("media-cache/") ||
    relPath.startsWith("word-audio/")
  );
}

async function cacheOne(cache, relPath) {
  const url = resolveInScope(relPath);
  const key = normalizeCacheKey(url);
  try {
    const res = await fetch(url, { cache: "no-cache" });
    if (res && res.ok) {
      await cache.put(key, res.clone());
    }
  } catch {
    // Ignore individual missing/offline files so SW install never breaks
  }
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    let shellList = FALLBACK_SHELL;
    try {
      const manifestRes = await fetch(resolveInScope("pwa-assets.json"), { cache: "no-store" });
      if (manifestRes && manifestRes.ok) {
        const manifestClone = manifestRes.clone();
        const data = await manifestRes.json();
        if (data && Array.isArray(data.shell) && data.shell.length > 0) {
          shellList = data.shell;
        }
        await cache.put(normalizeCacheKey(resolveInScope("pwa-assets.json")), manifestClone);
      }
    } catch {
      // Fall back to hardcoded shell list
    }
    await Promise.all(shellList.map((rel) => cacheOne(cache, rel)));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(
          (k) =>
            k === "transformers-cache" ||
            (k.startsWith("ipa-shell-") && k !== SHELL_CACHE) ||
            (k.startsWith("ipa-assets-") && k !== ASSETS_CACHE)
        )
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const msg = event.data;
  if (msg && msg.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = setTimeout(() => {
      if (ctrl) ctrl.abort();
      reject(new Error("network-timeout"));
    }, ms);
    fetch(request.url, { cache: "no-cache", ...(ctrl ? { signal: ctrl.signal } : {}) })
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

async function handleNetworkFirst(request, isNavigate) {
  const cache = await caches.open(SHELL_CACHE);
  const key = normalizeCacheKey(request.url);
  try {
    const res = await fetchWithTimeout(request, NETWORK_TIMEOUT_MS);
    if (res && res.ok) {
      try {
        await cache.put(key, res.clone());
      } catch {
        // Ignore cache quota errors
      }
    }
    return res;
  } catch {
    const cached = await cache.match(key);
    if (cached) return cached;
    if (isNavigate) {
      const indexHit =
        (await cache.match(normalizeCacheKey(resolveInScope("index.html")))) ||
        (await cache.match(normalizeCacheKey(resolveInScope("./"))));
      if (indexHit) return indexHit;
    }
    return new Response("Offline", { status: 503, statusText: "Offline" });
  }
}

async function handleCacheFirst(request) {
  const cache = await caches.open(ASSETS_CACHE);
  const key = normalizeCacheKey(request.url);
  const cached = await cache.match(key);
  if (cached) return cached;
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const clone = res.clone();
      cache.put(key, clone).catch(() => {});
    }
    return res;
  } catch {
    const shellCache = await caches.open(SHELL_CACHE);
    const shellHit = await shellCache.match(key);
    if (shellHit) return shellHit;
    return new Response("Offline", { status: 503, statusText: "Offline" });
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (!isSameOriginInScope(url)) return;
  if (url.pathname.includes("/api/")) return;

  const scopeUrl = new URL(self.registration.scope);
  const relPath = url.pathname.slice(scopeUrl.pathname.length);

  if (relPath.startsWith("dist/") && relPath.endsWith(".wasm")) return;

  if (req.mode === "navigate") {
    event.respondWith(handleNetworkFirst(req, true));
    return;
  }
  if (isHeavyAsset(relPath)) {
    event.respondWith(handleCacheFirst(req));
    return;
  }
  event.respondWith(handleNetworkFirst(req, false));
});
