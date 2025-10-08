// Service Worker para PuroFit PWA
// Versão do cache - incrementar para forçar atualização
const CACHE_VERSION = 'purofit-v1.0.0';
const CACHE_NAME = `purofit-cache-${CACHE_VERSION}`;

// Recursos para cache (estratégia Cache First)
const STATIC_CACHE_URLS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/favicon.ico',
  // Assets críticos
  '/src/main.tsx',
  '/src/App.tsx',
  '/src/index.css',
  '/src/App.css',
  // Fontes e ícones
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  // Imagens otimizadas
  '/assets/hero-fitness.jpg',
  '/assets/placeholder.svg'
];

// Recursos dinâmicos (estratégia Network First)
const DYNAMIC_CACHE_PATTERNS = [
  /^https:\/\/fonts\.googleapis\.com/,
  /^https:\/\/fonts\.gstatic\.com/,
  /^https:\/\/api\.purofit/,
  /\/api\//,
  /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
  /\.(?:js|css|json)$/
];

// URLs que nunca devem ser cacheadas
const NEVER_CACHE_PATTERNS = [
  /\/admin/,
  /\/api\/auth/,
  /\/api\/analytics/,
  /\?.*timestamp/
];

// Instalar Service Worker
self.addEventListener('install', (event) => {
  console.log('[SW] Instalando Service Worker v' + CACHE_VERSION);
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Cache aberto:', CACHE_NAME);
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => {
        console.log('[SW] Recursos estáticos cacheados');
        return self.skipWaiting(); // Ativa imediatamente
      })
      .catch((error) => {
        console.error('[SW] Erro ao cachear recursos estáticos:', error);
      })
  );
});

// Ativar Service Worker e limpar caches antigos
self.addEventListener('activate', (event) => {
  console.log('[SW] Ativando Service Worker v' + CACHE_VERSION);
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Removendo cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[SW] Service Worker ativado');
      return self.clients.claim(); // Controla todas as páginas imediatamente
    })
  );
});

// Interceptar requisições (estratégias de cache)
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Ignorar requisições que não devem ser cacheadas
  if (NEVER_CACHE_PATTERNS.some(pattern => pattern.test(request.url))) {
    return;
  }
  
  // Estratégia para recursos estáticos (Cache First)
  if (STATIC_CACHE_URLS.includes(url.pathname) || request.destination === 'document') {
    event.respondWith(cacheFirst(request));
    return;
  }
  
  // Estratégia para recursos dinâmicos (Network First)
  if (DYNAMIC_CACHE_PATTERNS.some(pattern => pattern.test(request.url))) {
    event.respondWith(networkFirst(request));
    return;
  }
  
  // Estratégia padrão (Network First com fallback)
  event.respondWith(networkFirst(request));
});

// Estratégia Cache First
async function cacheFirst(request) {
  try {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      console.log('[SW] Cache hit:', request.url);
      return cachedResponse;
    }
    
    console.log('[SW] Cache miss, buscando na rede:', request.url);
    const networkResponse = await fetch(request);
    
    // Cachear a resposta se for bem-sucedida
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    console.error('[SW] Erro em cacheFirst:', error);
    
    // Fallback para página offline se for uma navegação
    if (request.destination === 'document') {
      const offlinePage = await caches.match('/offline.html');
      return offlinePage || new Response('Offline', { status: 503 });
    }
    
    // Fallback para imagem placeholder
    if (request.destination === 'image') {
      const placeholder = await caches.match('/assets/placeholder.svg');
      return placeholder || new Response('', { status: 404 });
    }
    
    return new Response('Network error', { status: 503 });
  }
}

// Estratégia Network First
async function networkFirst(request) {
  try {
    console.log('[SW] Network first:', request.url);
    const networkResponse = await fetch(request);
    
    // Cachear resposta bem-sucedida
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    console.log('[SW] Rede falhou, tentando cache:', request.url);
    
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Fallbacks específicos
    if (request.destination === 'document') {
      const offlinePage = await caches.match('/offline.html');
      return offlinePage || new Response('Offline', { status: 503 });
    }
    
    if (request.destination === 'image') {
      const placeholder = await caches.match('/assets/placeholder.svg');
      return placeholder || new Response('', { status: 404 });
    }
    
    return new Response('Offline', { status: 503 });
  }
}

// Background Sync para ações offline
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync:', event.tag);
  
  if (event.tag === 'background-sync-newsletter') {
    event.waitUntil(syncNewsletterSignups());
  }
  
  if (event.tag === 'background-sync-analytics') {
    event.waitUntil(syncAnalyticsEvents());
  }
});

// Sincronizar inscrições de newsletter offline
async function syncNewsletterSignups() {
  try {
    const pendingSignups = await getStoredData('pending-newsletter-signups') || [];
    
    for (const signup of pendingSignups) {
      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(signup)
        });
        
        if (response.ok) {
          console.log('[SW] Newsletter signup sincronizada:', signup.email);
        }
      } catch (error) {
        console.error('[SW] Erro ao sincronizar newsletter:', error);
      }
    }
    
    // Limpar dados sincronizados
    await clearStoredData('pending-newsletter-signups');
    
  } catch (error) {
    console.error('[SW] Erro no background sync de newsletter:', error);
  }
}

// Sincronizar eventos de analytics offline
async function syncAnalyticsEvents() {
  try {
    const pendingEvents = await getStoredData('pending-analytics-events') || [];
    
    for (const event of pendingEvents) {
      try {
        // Enviar para Google Analytics
        if (typeof self.gtag === 'function') {
          self.gtag('event', event.action, {
            event_category: event.category,
            event_label: event.label,
            value: event.value
          });
        }
      } catch (error) {
        console.error('[SW] Erro ao enviar evento de analytics:', error);
      }
    }
    
    await clearStoredData('pending-analytics-events');
    
  } catch (error) {
    console.error('[SW] Erro no background sync de analytics:', error);
  }
}

// Push Notifications
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification recebida');
  
  let data = {};
  
  if (event.data) {
    try {
      data = event.data.json();
    } catch (error) {
      data = { title: 'PuroFit', body: event.data.text() };
    }
  }
  
  const options = {
    title: data.title || 'PuroFit Scientific',
    body: data.body || 'Novo conteúdo disponível!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    image: data.image,
    data: data.url ? { url: data.url } : undefined,
    actions: [
      {
        action: 'open',
        title: 'Abrir',
        icon: '/icons/open-action.png'
      },
      {
        action: 'close',
        title: 'Fechar',
        icon: '/icons/close-action.png'
      }
    ],
    requireInteraction: false,
    tag: 'purofit-notification',
    renotify: true
  };
  
  event.waitUntil(
    self.registration.showNotification(options.title, options)
  );
});

// Clique em notificações
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notificação clicada:', event.action);
  
  event.notification.close();
  
  if (event.action === 'close') {
    return;
  }
  
  const urlToOpen = event.notification.data?.url || '/';
  
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Verificar se já existe uma janela aberta
        for (const client of clientList) {
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        }
        
        // Abrir nova janela
        if (self.clients.openWindow) {
          return self.clients.openWindow(urlToOpen);
        }
      })
  );
});

// Utilitários para IndexedDB
async function getStoredData(key) {
  return new Promise((resolve) => {
    const request = indexedDB.open('purofit-sw-db', 1);
    
    request.onerror = () => resolve(null);
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction(['data'], 'readonly');
      const store = transaction.objectStore('data');
      const getRequest = store.get(key);
      
      getRequest.onsuccess = () => {
        resolve(getRequest.result?.value || null);
      };
      
      getRequest.onerror = () => resolve(null);
    };
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('data')) {
        db.createObjectStore('data', { keyPath: 'key' });
      }
    };
  });
}

async function clearStoredData(key) {
  return new Promise((resolve) => {
    const request = indexedDB.open('purofit-sw-db', 1);
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction(['data'], 'readwrite');
      const store = transaction.objectStore('data');
      store.delete(key);
      
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => resolve();
    };
    
    request.onerror = () => resolve();
  });
}

// Log de informações do SW
console.log('[SW] Service Worker PuroFit carregado - v' + CACHE_VERSION);