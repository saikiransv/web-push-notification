importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "REPLACE WITH UR CONFIG",
  authDomain: "REPACE WITH UR CONFIG",
  projectId: "REPLACE WITH UR CONFIG",
  messagingSenderId: "REPLACE WITH UR CONFIG",
  appId: "REPLACE WITH UR CONFIG",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: "/logo192.png",
    }
  );
});
