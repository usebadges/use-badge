/* USE Badges Center — استقبال إشعارات الجوال والمنصة مسكّرة (Firebase Cloud Messaging) */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  "apiKey": "AIzaSyD3RQZoWfSEAlsni5-AO-tKI3lZxy1hjzY",
  "authDomain": "use-badges.firebaseapp.com",
  "projectId": "use-badges",
  "storageBucket": "use-badges.firebasestorage.app",
  "messagingSenderId": "1085222414446",
  "appId": "1:1085222414446:web:e0093f08fdea5134cc9e7f"
});
firebase.messaging();
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
