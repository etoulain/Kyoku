const CACHE = 'kyokushin-v9';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './data.js',
  './kata-engine.js',
  './app.js',
  './poster-full.js',
  './poster-imgs.js',
  './technique-imgs.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './img/belts/00-belts.jpeg',
  './img/belts/01-brown.jpeg',
  './img/belts/02-brown.jpeg',
  './img/belts/03-green-stripe.jpeg',
  './img/belts/04-green.jpeg',
  './img/belts/05-yellow-stripe.jpeg',
  './img/belts/06-yellow.jpeg',
  './img/belts/07-blue-stripe.jpeg',
  './img/belts/08-blue.jpeg',
  './img/belts/09-orange-stripe.jpeg',
  './img/belts/10-orange.jpeg',
  './img/dachi/fudo-dachi.png',
  './img/dachi/hachi-ji-dachi.png',
  './img/dachi/hangetsu-dachi.png',
  './img/dachi/heisoku-dachi.png',
  './img/dachi/kiba-dachi.png',
  './img/dachi/kokutsu-dachi.png',
  './img/dachi/kosa-dachi.png',
  './img/dachi/musubi-dachi.png',
  './img/dachi/neko-ashi-dachi.png',
  './img/dachi/re-no-ji-dachi.png',
  './img/dachi/sanchin-dachi.png',
  './img/dachi/zenkutsu-dachi.png',
  './img/karate-techniques.jpeg',
  './img/keri-waza/mae-geri.png',
  './img/keri-waza/mae-hiza-geri.png',
  './img/keri-waza/mawashi-geri.png',
  './img/keri-waza/mawashi-hiza-geri.png',
  './img/keri-waza/ura-mawashi-geri.png',
  './img/keri-waza/ushiro-geri.png',
  './img/keri-waza/yoko-geri-keage.png',
  './img/keri-waza/yoko-geri-kekomi.png',
  './img/te-waza/age-empi-uchi.png',
  './img/te-waza/awase-zuki.png',
  './img/te-waza/gyaku-zuki.png',
  './img/te-waza/haito-uchi.png',
  './img/te-waza/hasami-zuki.png',
  './img/te-waza/kagi-zuki.png',
  './img/te-waza/kizami-zuki.png',
  './img/te-waza/mawashi-empi-uchi.png',
  './img/te-waza/morote-zuki.png',
  './img/te-waza/oi-zuki.png',
  './img/te-waza/otoshi-empi-uchi.png',
  './img/te-waza/shuto-uchi.png',
  './img/te-waza/tate-zuki.png',
  './img/te-waza/teisho-uchi.png',
  './img/te-waza/tettsui-uchi.png',
  './img/te-waza/ura-zuki.png',
  './img/te-waza/uraken-uchi.png',
  './img/te-waza/yama-zuki.png',
  './img/te-waza/yoko-empi-uchi.png',
  './img/uke-waza/age-uke.png',
  './img/uke-waza/gedan-barai.png',
  './img/uke-waza/gedan-nagashi-uke.png',
  './img/uke-waza/juji-uke.png',
  './img/uke-waza/kakiwake-uke.png',
  './img/uke-waza/manji-uke.png',
  './img/uke-waza/morote-uke.png',
  './img/uke-waza/shuto-uke.png',
  './img/uke-waza/soto-uke.png',
  './img/uke-waza/te-nagashi-uke.png',
  './img/uke-waza/uchi-uke.png'
];
const OPTIONAL = [
  'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@400;600&family=Inter:wght@300;400;500;600&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(async c => {
      // Core files must be cached; optional ones (fonts) must not break the install
      await c.addAll(ASSETS);
      await Promise.all(OPTIONAL.map(u => c.add(u).catch(() => {})));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Network-first for YouTube links, cache-first for everything else
  if (e.request.url.includes('youtube.com')) {
    e.respondWith(fetch(e.request).catch(() => new Response('Offline')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(resp => {
        if (!resp || resp.status !== 200 || resp.type === 'opaque') return resp;
        const clone = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return resp;
      });
    })
  );
});
