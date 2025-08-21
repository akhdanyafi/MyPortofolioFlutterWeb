'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a8297d555dd34879e8e48e1cf12acefa",
".git/config": "16c3d8d9c791842c0120726998e02be1",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "6014384f4683a03315a67d26160e9075",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "655129dfe2a6e330e8e4f301d5b15a5e",
".git/logs/refs/heads/main": "3ff3212087c488ea50b5c2fa100e4850",
".git/logs/refs/remotes/origin/main": "601bad170c97e3fcb415a703ef99df9f",
".git/objects/00/8b93a1029b0c2852042bed12b6743457557a93": "6913373c5bf995307c7950a01f6c35f6",
".git/objects/00/ccaece997208a040fb83e882cd6767c0ee0df4": "4311c7c3f7e7d4192a6495964422b068",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/14/a345482dd72c0e0dc87bef5bbaf4d7cb176c87": "61e119a9ea0d1ef40810b9ad72f931c3",
".git/objects/17/55ab00551e9c192801b60f79ced584e083f72a": "08acf09d27f6f87dea0697bc6949c776",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/23/bd24bfd08c3d7aa8c9cef5f9591e16734456e2": "809038343c94bd83147661053f35a7ca",
".git/objects/28/af53df8da37f4dc97818351a9777c5c003a84a": "5a48ae0d5a20b2b1e4b92db717b77594",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2b/8403b71f56f847481f23b3ffd2e95d1304facd": "13c81f222006b16890b18d881b86db2a",
".git/objects/2f/6a5fc46137edcd47d0a1fae825bc3d2c187bd9": "37fd091d3bb37211804d9d7864c4c3e8",
".git/objects/2f/ba82370d4fccb05cc733917e0d8268da79f77a": "97f561c6a639194ff21aafb7b719e941",
".git/objects/37/33c67e21b713691bad4bfeb05ed2dd9cf04730": "4f7f601ac91cdcd2a8dcc74b0daf69cf",
".git/objects/43/552701fcc937efbec385e32ef1c7c003627786": "da32cf2be57942c210cf060f61894ab3",
".git/objects/48/20fed2ebe4c33cd294fb35663649f248c2efb6": "529f7c0ff44a1a3d41ae9845b7fc3c10",
".git/objects/4d/545bd7ab8def466c6fd1b546d19ca87e2effe7": "559d984d2b2b56131171d1e0994f19bd",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4e/65e8aec55a73d56a493a092a1bf52d6ab71d86": "c5fc600ff8e040fbe2bb215e16c53c91",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/51/d9f0b03a4020dd208d1c57a664194d49350e13": "31e824c90d4fbc552e207c24f51a2ad6",
".git/objects/58/e9dc36506ad17f566c9b2e6f230ffa86b820ee": "182c07d8efc67d31ef6cb113a50f06ce",
".git/objects/5c/705ca1a6d7e297dbec4c886562351f26dd7113": "f7a7c1291d953f921645c9effcd15196",
".git/objects/5d/39dde4e087f2e437d6558d23ca352f0324c2e2": "b10a8f91c9487e60b06057e6baefd6b7",
".git/objects/60/1f394e72159b1987bba52115bff2f338ab712f": "cc42cd61c9fed658e90f7a64875f67e0",
".git/objects/60/64d16ba6499fcc203df2badc14c90bd108b353": "dda044dabe259f801811b073740199b8",
".git/objects/68/55d8b4dea2d5102c90074e252e92338ebdcc0a": "162aab9da4cd243a333850d0ef06c081",
".git/objects/6a/bb5994722ed176aee8aa8f4c92fed1a584b062": "1cc2a8e09005472e14ea1b9ef6fa3b77",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/70/5966cc86d28e92926b5cc8731e906fe92a8c39": "af9af07a039b97d0a5fda1ff84ecb48d",
".git/objects/76/6db1d1c07ec2a209e585256a33bf182e1f4573": "f6803915e2ccd12c3a273b43317e7d67",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/7d/422656edd05761cd806dd85b572d72703f1a9b": "ac87f3004df73d90c3d6f15e53576a01",
".git/objects/7d/e7280c85d498111def4f819bebfe58b3875333": "246996eb5ab862ba1f2a6b5ffbba7550",
".git/objects/89/525f7536f9911412d4a781d551028d97eddef3": "211d95142a0f0674102bace01e415c3c",
".git/objects/8d/6dc809a78658ee3c56778a01eaa7fa5a47d78c": "5771a663a2d3053c6545f590b4da5d92",
".git/objects/94/b2d1a7e415184484242cb4b6357a92297e1479": "c15475890a63c707536ab5bb7d9955aa",
".git/objects/96/c4df88ac82b0fd85196f7c8cc8d74e4c8f7eea": "d6b6302b050becdbeb2a5f660982d864",
".git/objects/96/d1e123e49289f506784a2b20b50ed39efc4491": "01270726dc44b7f408cf16588638baee",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9d/3abe5f646fb0584773281ec3d89080b7bacfd8": "7b1c7b8d36c4be5226f0678e6712158e",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/a7/c51e4fe46e4d9ab599af4f394fb9ed961b70e4": "128e97276cd8141e4ae13588f45f332d",
".git/objects/ab/0aa35702bc6aa0d1cb399caaa82784cefdde56": "f46e8e4bbfa45ca20981b3c50f39b9ef",
".git/objects/ac/5fb66e69650cea19910208e0bd1769db0deb4a": "7d0de70fd66a3a2d2849c9bafcbfa060",
".git/objects/af/2538c7e35ff345ceaadd588b20c8f647bdad45": "678f4f227c88129bf8fd8c3bd24e6de3",
".git/objects/b0/054aea50aec7d9d01bdcdedb9414cb9e35a932": "ed0c974579c2856d05e9089a1ae77000",
".git/objects/b5/d86f15360b2e7931180ceccfa0f936d5e068d2": "b192e7e5c362594f1f10ccfc46c4b322",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/c2/bc26233aa3e882199006082b9027afb0f6cf33": "ec87b80b9c40adf6477193ea2a952e8f",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/d1/c5bef743df41991834fee43da8364fdc8d1611": "3ef7bdf65d7a1bbb3d4125ca0f9dc552",
".git/objects/d1/d39683a3ae09e5c90990fefb6f2754718e2677": "c608061be41547199fe637d2d5ed25a1",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/5647e3c7c14eb9947e1eada036d1e232e216a1": "9b2fd2173320f3691af327ea88ae48f8",
".git/objects/d5/a844fd789124e05b642aaf4526314ee0c6ea2b": "932d98d71bba47e90aa33814aab8ec84",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/dd/71c43e6b63e8447249b86c6ba0a2fffd23877f": "14b3929ae1e95ca6e8f3c361abec1660",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e6/2449fbc643405f534a36b2402fcc3cd8376c68": "1b2f414f98483461001787ec7c7c313f",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/e9/ada4c6836b34d151d61fe9dd190734b83d16d4": "b26c8ae4c32ee094a3a971b02de860c8",
".git/objects/ea/29b80109487df3c1b231e7736c5fabc533561a": "184c4d8beb206b108ee3460c21160af6",
".git/objects/ea/ba0c5e088000b49012647832aaabe5da3afba3": "ad22838b8bc6a7175af573d164ec20be",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/refs/heads/main": "f85bf1b46de83316aadef55abbb2050c",
".git/refs/remotes/origin/main": "f85bf1b46de83316aadef55abbb2050c",
"assets/AssetManifest.bin": "07a74af0eb3ccb8d9314e0784778737c",
"assets/AssetManifest.bin.json": "91914287d5cec7f3fa447cb77b5ffe39",
"assets/AssetManifest.json": "8c2fadd32dab88de10becbec3f01fd9a",
"assets/assets/fonts/Coolvetica%2520Rg%2520Cond.otf": "f84d42d5ce5638e10972ba3c584c6f50",
"assets/assets/fonts/OpenSans-Regular.ttf": "554f2471c4a6d6dfc92939ea0a418f00",
"assets/assets/fonts/OpenSans-SemiBold.ttf": "a0551be4db7f325256eeceb43ffe4951",
"assets/assets/fonts/OpenSans_Condensed-Bold.ttf": "9a8b3d4395da2a08ae86ec6392408b78",
"assets/assets/icon/figma.png": "396dc84f0aa0722bf115ddb567be0462",
"assets/assets/icon/github.png": "c705dd26ada9050cebe8a63316ed28b3",
"assets/assets/icon/icon_flutter.png": "4262c71228b7aa391e995fe5f1d57795",
"assets/assets/icon/instagram.png": "8ce47fd872187bfa8d11505b3bd8944e",
"assets/assets/icon/linkedin.png": "d604727cedcd27fcc981ffdb1f318a66",
"assets/assets/icon/lockup_flutter_vertical_wht.png": "20cea5b9f0a95bf3e7680598335834f6",
"assets/assets/icon/sql_server.png": "2026610088fd672afb16f7bce78aeadc",
"assets/assets/img/fotokopi_uai.png": "3b4d6a6aa0b3deaa6579a390e119a7ef",
"assets/assets/img/goevent.png": "3e34c49090008601e3a08381f71a76fa",
"assets/assets/img/image14.jpg": "a9482826f34da9f510e676a40e478021",
"assets/assets/img/maself.jpg": "6cfe143c13eb43d69110f92a6aca4e1f",
"assets/assets/img/myself.jpg": "7197c347313e346e05bdc7a124e6ba71",
"assets/assets/img/zuppa.jpeg": "833f7e8a10e4d00494c525e0b1e42226",
"assets/FontManifest.json": "ec8ac6b4f7ebda9e814184d616972825",
"assets/fonts/MaterialIcons-Regular.otf": "f8e17edf9ce33f2c78f141551a267829",
"assets/NOTICES": "8e9cc83485319c9f1218f31e1b560214",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Brands-Regular-400.otf": "b46db48182a2e87d75409b989d92346a",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Regular-400.otf": "df86a1976d76bd04cf3fcaf5add2dd0f",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Solid-900.otf": "e151d7a6f42f17e9ea335c91d07b3739",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "c6af88780281f62c7ccbc586a208adb7",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "733b0ef532486d5efa374395cd4a3529",
"icons/Icon-192.png": "8d2518b38e2b91a61cba2632b7f98722",
"icons/Icon-512.png": "c6af88780281f62c7ccbc586a208adb7",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "fbcb9f33b2b4baec707822e2223129bf",
"/": "fbcb9f33b2b4baec707822e2223129bf",
"main.dart.js": "1bf2b3089709ece6cdb06952b552ec4a",
"manifest.json": "8b0f8690fd771fb4126bb4f2f2f4d6f3",
"version.json": "3c26f85907045e138fda40d62f6d1c7a"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
