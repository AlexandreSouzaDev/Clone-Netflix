// Guarda o site para abrir sem internet. Os vídeos nunca passam por aqui.
const CACHE = 'poltrona-v1'

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.add('./')))
  self.skipWaiting()
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (evento) => {
  const { request } = evento
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return

  // A página vem da rede para pegar versões novas. O resto tem nome único e pode vir do cache.
  evento.respondWith(request.mode === 'navigate' ? daRede(request) : doCache(request))
})

async function guardar(request, resposta) {
  if (resposta.ok) {
    const cache = await caches.open(CACHE)
    await cache.put(request, resposta.clone())
  }
  return resposta
}

async function daRede(request) {
  try {
    return await guardar('./', await fetch(request))
  } catch {
    return caches.match('./')
  }
}

async function doCache(request) {
  return (await caches.match(request)) ?? guardar(request, await fetch(request))
}
