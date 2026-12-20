// Sortiu del Mig: recibe las notificaciones aunque la app esté cerrada
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyB-GpEqa-959enVEBsrEDc8SMmzwYwYeEc",
  authDomain: "sortiu-del-mig.firebaseapp.com",
  projectId: "sortiu-del-mig",
  storageBucket: "sortiu-del-mig.firebasestorage.app",
  messagingSenderId: "788915986756",
  appId: "1:788915986756:web:d06d0f70caebb3e7d1b711"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(function (p) {
  const d = (p && p.data) || {};
  return self.registration.showNotification(d.titulo || 'Sortiu del Mig', {
    body: d.cuerpo || '',
    icon: 'icon.png',
    badge: 'icon.png',
    tag: d.tag || undefined,
    data: { url: './' }
  });
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (const c of l) { if ('focus' in c) return c.focus(); }
    return clients.openWindow('./');
  }));
});
