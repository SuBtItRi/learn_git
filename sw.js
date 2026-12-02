/* Service worker: shows study reminders for Кодшаг */
const BASE = self.registration.scope;

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = BASE || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          if ('navigate' in client) {
            try {
              client.navigate(target);
            } catch {
              /* ignore */
            }
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    }),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'SHOW_REMINDER') return;

  const title = data.title || 'Кодшаг';
  const body = data.body || 'Пора учиться frontend';
  const icon = data.icon || `${BASE}favicon.svg`;

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon,
      badge: icon,
      tag: data.tag || 'kodshag-study',
      renotify: true,
      data: { url: BASE },
    }),
  );
});
