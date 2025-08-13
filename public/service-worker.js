/* eslint-disable no-restricted-globals */

// Set this to true for production
const isProd = process.env.NODE_ENV === 'production';

// CACHE NAMES
const CACHE_NAME = 'survey-pwa-cache-v1';
const RUNTIME_CACHE = 'survey-runtime-cache';

// URLS TO CACHE
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/static/js/bundle.js',
  '/static/js/main.chunk.js',
  '/static/js/1.chunk.js',
  '/static/js/0.chunk.js',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
  'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',
];

// INSTALL EVENT
self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(self.skipWaiting())
  );
});

// ACTIVATE EVENT
self.addEventListener('activate', event => {
  const currentCaches = [CACHE_NAME, RUNTIME_CACHE];
  event.waitUntil(
    caches
      .keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .map(cacheName => {
              if (!currentCaches.includes(cacheName)) {
                console.log('Deleting old cache:', cacheName);
                return caches.delete(cacheName);
              }
              return null;
            })
            .filter(Boolean)
        );
      })
      .then(() => self.clients.claim())
  );
});

// FETCH EVENT
self.addEventListener('fetch', event => {
  // Skip cross-origin requests, like those for Google Analytics
  if (
    !event.request.url.startsWith(self.location.origin) &&
    !event.request.url.startsWith('https://fonts.googleapis.com') &&
    !event.request.url.startsWith('https://fonts.gstatic.com')
  ) {
    return;
  }

  // Handle API requests with network-first strategy
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // Clone the response
          const responseToCache = response.clone();
          caches.open(RUNTIME_CACHE).then(cache => {
            cache.put(event.request, responseToCache);
          });
          return response;
        })
        .catch(() => {
          // If network fails, try to get from cache
          return caches.match(event.request);
        })
    );
    return;
  }

  // For all other requests, use cache-first strategy
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      // Return cached response if found
      if (cachedResponse) {
        return cachedResponse;
      }

      // Otherwise, fetch from network
      return caches.open(RUNTIME_CACHE).then(cache => {
        return fetch(event.request).then(response => {
          // Cache the fetched response if it's valid
          if (response.status === 200) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      });
    })
  );
});

// BACKGROUND SYNC
self.addEventListener('sync', event => {
  if (event.tag === 'sync-surveys') {
    console.log('Background sync for surveys');
    // TODO: Implement background sync logic
  }
});

// PUSH NOTIFICATIONS
self.addEventListener('push', event => {
  if (!event.data) return;

  const data = event.data.json();
  const title = data.title || 'New Notification';
  const options = {
    body: data.body || 'You have a new notification',
    icon: '/logo192.png',
    badge: '/logo192.png',
    data: {
      url: data.url || '/',
      ...data.data,
    },
    vibrate: [100, 50, 100],
    actions: data.actions || [],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  // Handle notification click
  if (event.notification.data && event.notification.data.url) {
    event.waitUntil(clients.openWindow(event.notification.data.url));
  } else if (event.action) {
    // Handle action buttons
    console.log('Action clicked:', event.action);
  } else {
    // Default behavior
    event.waitUntil(clients.openWindow('/'));
  }
});

// PERIODIC SYNC
self.addEventListener('periodicsync', event => {
  if (event.tag === 'update-surveys') {
    event.waitUntil(updateSurveys());
  }
});

async function updateSurveys() {
  // TODO: Implement periodic sync for surveys
  console.log('Updating surveys in the background');
}
