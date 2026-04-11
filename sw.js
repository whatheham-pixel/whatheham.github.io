// sw.js - 欣依藥局預假系統服務員
self.addEventListener('install', (event) => {
  console.log('欣依系統 Service Worker 已安裝');
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // 保持空邏輯即可，Android 只要看到這段代碼就會觸發「安裝提示」
});
