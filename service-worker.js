```javascript
/*==========================================================
    Basem Digital Card
    Production Service Worker
    Version 1.0.0
==========================================================*/

"use strict";

/*==========================================================
    CACHE
==========================================================*/

const CACHE_VERSION = "basem-card-v1";

const STATIC_CACHE = [

    "./",

    "./index.html",

    "./style.css",

    "./script.js",

    "./manifest.json",

    "./offline.html",

    "./profile.jpg"

];


/*==========================================================
    INSTALL
==========================================================*/

self.addEventListener(

    "install",

    (event)=>{

        event.waitUntil(

            caches.open(CACHE_VERSION)

            .then(cache=>{

                return cache.addAll(STATIC_CACHE);

            })

        );

        self.skipWaiting();

    }

);


/*==========================================================
    ACTIVATE
==========================================================*/

self.addEventListener(

    "activate",

    (event)=>{

        event.waitUntil(

            caches.keys()

            .then(keys=>{

                return Promise.all(

                    keys.map(key=>{

                        if(key!==CACHE_VERSION){

                            return caches.delete(key);

                        }

                    })

                );

            })

        );

        self.clients.claim();

    }

);


/*==========================================================
    FETCH
==========================================================*/

self.addEventListener(

    "fetch",

    (event)=>{

        if(event.request.method!=="GET") return;

        event.respondWith(

            caches.match(event.request)

            .then(cacheResponse=>{

                if(cacheResponse){

                    return cacheResponse;

                }

                return fetch(event.request)

                .then(networkResponse=>{

                    const clone = networkResponse.clone();

                    caches.open(CACHE_VERSION)

                    .then(cache=>{

                        cache.put(

                            event.request,

                            clone

                        );

                    });

                    return networkResponse;

                })

                .catch(()=>{

                    if(

                        event.request.mode==="navigate"

                    ){

                        return caches.match(

                            "./offline.html"

                        );

                    }

                });

            })

        );

    }

);


/*==========================================================
    MESSAGE
==========================================================*/

self.addEventListener(

    "message",

    (event)=>{

        if(

            event.data==="SKIP_WAITING"

        ){

            self.skipWaiting();

        }

    }

);


/*==========================================================
    END PART 1
==========================================================*/
```

