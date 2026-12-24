/* ============================================================================
   HONDON COLLECTION — Service Worker (PWA app shell)
   ----------------------------------------------------------------------------
   · 정적 셸(index.html · css · js · assets · manifest)만 가볍게 캐시한다.
   · 같은 출처(same-origin) GET 요청만 다룬다 — YouTube 임베드, Google Fonts,
     jsDelivr 등 외부 요청은 건드리지 않고 브라우저에 그대로 넘긴다.
   · 네트워크 우선: 온라인이면 항상 최신 파일을 받고(캐시도 갱신), 오프라인일
     때만 캐시로 떨어진다. 배포 직후 낡은 셸이 남지 않는다.
   ========================================================================== */
const CACHE_NAME = 'hondon-shell-v1';

const SHELL = [
  './',
  './index.html',
  './404.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/films.js',
  './js/app.js',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/og-cover.jpg',
  './assets/moon-1902.jpg',
  './assets/moon-1902-b.jpg',
  './assets/birth-1915.jpg',
  './assets/birth-1915-b.jpg',
  './assets/les-vampires-1915.svg'
];

/* ── install: 정적 셸 미리 캐시 ─────────────────────────────────────────── */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('[HONDON SW] precache failed:', err);
      })
  );
});

/* ── activate: 이전 셸 캐시 정리 ────────────────────────────────────────── */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('hondon-shell-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

/* ── fetch: same-origin GET 만 network-first + cache fallback ───────────── */
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // GET 이외(POST 등), Range 요청은 간섭하지 않는다.
  if (request.method !== 'GET' || request.headers.has('range')) return;

  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }

  // 외부 요청(YouTube 임베드 · Google Fonts · jsDelivr 등)은 그대로 통과.
  if (url.origin !== self.location.origin) return;

  // 페이지 내비게이션: 네트워크 우선 → 오프라인 시 캐시된 셸(index.html)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => cache.put('./index.html', copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true })
          .then((cached) => cached || caches.match('./')))
    );
    return;
  }

  // 정적 자산: 네트워크 우선(배포 즉시 반영) → 오프라인 시 캐시
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true })
        .then((cached) => cached || Response.error()))
  );
});
