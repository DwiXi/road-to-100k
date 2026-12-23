// Verze vydané do 23. 12. 2026 se mohly na úvodu načítat dokola, když na ně čekala nová verze.
// Přechod z nich se proto aktivuje sám (stránku to nenačte znovu). Od téhle verze zase rozhoduje hráč.
const FIXED = 'r100k-update-fixed';
self.addEventListener('install', (e) => {
  e.waitUntil(caches.has(FIXED).then((ok) => (ok ? undefined : self.skipWaiting())));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.open(FIXED));
});
