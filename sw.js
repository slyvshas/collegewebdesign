const CACHE_NAME = 'techspire-cultural-hub-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/about.html',
  '/events.html',
  '/gallery.html',
  '/blog.html',
  '/contact.html',
  '/join.html',
  '/assets/css/styles.css',
  '/assets/js/app.js',
  '/assets/img/techspire.png',
  '/assets/img/hero.svg',
  '/assets/img/events.svg',
  '/assets/img/gallery-1.svg'
];

// Install event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});

// Activate event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Push notification handling
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'New event update available!',
    icon: '/assets/img/techspire.png',
    badge: '/assets/img/techspire.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: '2'
    },
    actions: [
      {
        action: 'explore',
        title: 'View Events',
        icon: '/assets/img/events.svg'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/assets/img/hero.svg'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('Techspire Cultural Hub', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/events.html')
    );
  } else if (event.action === 'close') {
    event.notification.close();
  } else {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});
