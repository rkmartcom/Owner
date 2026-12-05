// Service Worker for Riddhi Siddhi Electronic Customer Store
// Enables rich system notifications on mobile screens & clears stale caches

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
            .then(() => clients.claim())
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const productId = event.notification.data ? event.notification.data.productId : null;
    const action = event.action;
    
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if ('focus' in client) {
                    client.focus();
                    client.postMessage({
                        type: 'NOTIFICATION_CLICK',
                        productId: productId,
                        action: action
                    });
                    return;
                }
            }
            if (clients.openWindow) {
                const targetUrl = productId ? `index.html?openProduct=${productId}` : 'index.html';
                return clients.openWindow(targetUrl);
            }
        })
    );
});
