// Service worker: deixa o app abrir sem internet.
// Ao publicar uma versão nova, troque o número abaixo para os celulares baixarem os arquivos novos.
const VERSAO = 'financas-v1';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const EXTERNOS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const proprio = url.origin === self.location.origin;
  if (!proprio && !EXTERNOS.includes(url.hostname)) return; // Firebase (dados e login) passa direto

  if (proprio && (req.mode === 'navigate' || url.pathname.endsWith('.js'))) {
    // Rede primeiro: pega atualizações; sem internet, usa a cópia salva.
    e.respondWith(fetch(req).then(r => {
      const copia = r.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Cópia salva primeiro, atualiza em segundo plano.
  e.respondWith(caches.match(req).then(salvo => {
    const rede = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); }
      return r;
    }).catch(() => salvo);
    return salvo || rede;
  }));
});
