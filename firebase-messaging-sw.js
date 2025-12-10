// File: firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// Config giống hệt trong file HTML của bạn
const firebaseConfig = {
    apiKey: "AIzaSyAJasDp1jt-1WpmWcdSO7CMmm4XyOEdlxs",
    authDomain: "vinhprintshop.firebaseapp.com",
    projectId: "vinhprintshop",
    storageBucket: "vinhprintshop.firebasestorage.app",
    messagingSenderId: "210161218724",
    appId: "1:210161218724:web:d60b386d4cc814b5b46231",
    measurementId: "G-NJX87GF0NH"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Xử lý thông báo khi app đang chạy ngầm (Background)
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Nhận tin nhắn background: ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: 'https://cdn-icons-png.flaticon.com/512/149/149071.png', // Thay bằng logo của bạn
    data: payload.data // Dữ liệu đi kèm (ví dụ link đơn hàng)
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Sự kiện khi người dùng bấm vào thông báo
self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    // Mở lại trang web khi bấm vào
    event.waitUntil(
        clients.matchAll({type: 'window'}).then( windowClients => {
            for (var i = 0; i < windowClients.length; i++) {
                var client = windowClients[i];
                if (client.url.indexOf('/') !== -1 && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('/'); // Link trang chủ của bạn
            }
        })
    );
});