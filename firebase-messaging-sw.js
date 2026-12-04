/* NIVORA Firebase Cloud Messaging service worker.
   Hosted at /NIVORA/firebase-messaging-sw.js for GitHub Pages. */
importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyASh2Due4edOqk4Dqyk5FiiWpmYKOYTtnA",
  authDomain: "nivora-2fc8c.firebaseapp.com",
  databaseURL: "https://nivora-2fc8c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "nivora-2fc8c",
  storageBucket: "nivora-2fc8c.firebasestorage.app",
  messagingSenderId: "131418334016",
  appId: "1:131418334016:web:e5b7072318c45f6cff50a5"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  const data = payload.data || {};
  const notification = payload.notification || {};
  const title = notification.title || data.title || "NIVORA";
  const options = {
    body: notification.body || data.body || "आपके पास नया संदेश है।",
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: data.tag || "nivora-message",
    renotify: true,
    data: { url: data.url || "./", call: data.type === "call" }
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "./", self.location.href).href;
  event.waitUntil((async () => {
    const clientsList = await clients.matchAll({type:"window", includeUncontrolled:true});
    for (const client of clientsList) {
      if ("focus" in client) { await client.focus(); client.navigate(target); return; }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
