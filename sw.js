/* Offline support for the installed app (D36).
   Strategy: network first, so a new version always shows when the server is reachable; the cache is only a fallback
   for when it isn't (offline, or opened from the Home Screen with no connection). Progress itself is NOT here: it stays
   in localStorage, which the service worker never touches. Bump CACHE when files are added or removed. */
var CACHE = "p0-shell-v16";
var ART = ["apple", "backpack", "bank", "banknote", "barchart", "basket", "bolt", "brain", "briefcase", "building", "bulb",
  "chartup", "crown", "farmer", "fire", "gift", "harvest", "informed", "juicebox", "label", "lemon", "lock", "medal", "memo",
  "moneybag", "news", "noentry", "numbers", "package", "people", "pizza", "puzzle", "rocket", "scale", "scroll", "shield",
  "shopper", "snowflake", "sparkles", "store", "sunrise", "target", "ticket", "trophy", "tshirt", "umbrella"];
var FILES = ["./", "index.html", "terms.html", "styles.css", "ui.js", "content.js", "rubrics.js", "grader.js", "stall.js",
  "bank.js", "install.js", "sfx.js", "app.js", "manifest.webmanifest", "sounds.html",
  "assets/fonts/fredoka-latin.woff2", "assets/fonts/inter-latin.woff2",
  "assets/icons/icon-180.png", "assets/icons/icon-192.png", "assets/icons/icon-512.png",
  "assets/licenses/FluentEmoji-MIT.txt", "assets/licenses/Fredoka-OFL.txt", "assets/licenses/Inter-OFL.txt"]
  .concat(ART.map(function (a) { return "assets/art/" + a + ".png"; }))
  .concat(["s0-1", "s0-2", "s0-3", "s0-4", "s0-5", "s0-6", "s0-7", "s1-1", "s1-2", "s1-3", "s1-4", "s1-5", "s1-6", "s1-7", "s1-8", "s1-9", "s1-10", "s2-1", "s2-2", "s2-3", "s2-4", "s2-5", "s2-6", "s2-7", "s2-8", "s2-9", "s2-10", "s2-11", "s2-12", "s2-13", "s3-1", "s3-2", "s3-3", "s3-4", "s3-5", "s3-6", "s3-7", "s3-8", "s3-9", "s3-10", "s4-1", "s4-2", "s4-3", "s4-4", "s4-5", "s4-6", "s4-7", "s4-8", "s5-1", "s5-2", "s5-3", "s5-4", "s5-5", "s5-6", "s5-7", "s5-8", "s5-9", "s5-10", "s5-11", "s5-12"].map(function (b) { return "bank/" + b + ".js"; }));

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("p0-shell-") === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html");
        return Response.error();
      });
    })
  );
});
