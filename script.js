"use strict";

/* ===========================
    DOM
=========================== */

const body = document.body;

const loader = document.getElementById("loader");

const shareButton = document.getElementById("shareButton");

const installButton = document.getElementById("installButton");

const toast = document.getElementById("toast");

const qrCanvas = document.getElementById("qrCode");

const profileImage = document.querySelector(".profile-image");

const socialCards = document.querySelectorAll(".social-card");

const blurOne = document.querySelector(".blur.one");

const blurTwo = document.querySelector(".blur.two");

const blurThree = document.querySelector(".blur.three");


/* ===========================
    APP
=========================== */

const APP = {

    title: "Bassem Digital Card",

    description: "Connect with me",

    get url() {

        return window.location.href;

    }

};


/* ===========================
    LOADER
=========================== */

window.addEventListener("load", () => {

    generateQRCode();

    requestAnimationFrame(() => {

        setTimeout(() => {

            body.classList.add("loaded");

        }, 900);

    });

});


/* ===========================
    TOAST
=========================== */

let toastTimer;

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* ===========================
    QR CODE
=========================== */

let qr = null;

function generateQRCode() {

    if (!qrCanvas) return;

    if (typeof QRious === "undefined") return;

    if (!qr) {

        qr = new QRious({

            element: qrCanvas,

            value: APP.url,

            size: 170,

            level: "H",

            foreground: "#0A84FF",

            background: "#FFFFFF"

        });

    } else {

        qr.value = APP.url;

    }

}


/* ===========================
    COPY LINK
=========================== */

async function copyLink() {

    try {

        await navigator.clipboard.writeText(APP.url);

        showToast("Link copied");

    }

    catch {

        showToast("Unable to copy");

    }

}


/* ===========================
    SHARE
=========================== */

let sharing = false;

async function shareCard() {

    if (sharing) return;

    sharing = true;

    try {

        if (navigator.share) {

            await navigator.share({

                title: APP.title,

                text: APP.description,

                url: APP.url

            });

        }

        else {

            await copyLink();

        }

    }

    catch (error) {

        console.log(error);

    }

    setTimeout(() => {

        sharing = false;

    }, 1000);

}


if (shareButton) {

    shareButton.addEventListener(

        "click",

        shareCard

    );

}
/* ===========================
    REVEAL ANIMATION
=========================== */

const revealElements = document.querySelectorAll(
    ".social-card, .qr-container, #shareButton"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.animate(

                    [
                        {
                            opacity: 0,
                            transform: "translateY(30px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],

                    {
                        duration: 600,
                        easing: "ease",
                        fill: "forwards"
                    }

                );

                observer.unobserve(entry.target);

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


/* ===========================
    PROFILE FLOAT
=========================== */

if (profileImage) {

    let angle = 0;

    function animateProfile() {

        angle += 0.02;

        profileImage.style.transform =
            `translateY(${Math.sin(angle) * 5}px)`;

        requestAnimationFrame(animateProfile);

    }

    animateProfile();

}


/* ===========================
    BACKGROUND PARALLAX
=========================== */

let mouseX = 0;
let mouseY = 0;
let raf = null;

function updateBackground() {

    if (blurOne) {

        blurOne.style.transform =
            `translate(${mouseX * 25}px, ${mouseY * 25}px)`;

    }

    if (blurTwo) {

        blurTwo.style.transform =
            `translate(${-mouseX * 35}px, ${-mouseY * 35}px)`;

    }

    if (blurThree) {

        blurThree.style.transform =
            `translate(${mouseX * 15}px, ${-mouseY * 20}px)`;

    }

    raf = null;

}

document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX / window.innerWidth;

    mouseY = event.clientY / window.innerHeight;

    if (!raf) {

        raf = requestAnimationFrame(updateBackground);

    }

});
/* ===========================
    ONLINE / OFFLINE
=========================== */

window.addEventListener("online", () => {

    showToast("Back Online");

});

window.addEventListener("offline", () => {

    showToast("You're Offline");

});


/* ===========================
    KEYBOARD SHORTCUT
=========================== */

document.addEventListener("keydown", (event) => {

    if (event.ctrlKey && event.key.toLowerCase() === "s") {

        event.preventDefault();

        shareCard();

    }

});


/* ===========================
    WINDOW RESIZE
=========================== */

window.addEventListener("resize", () => {

    generateQRCode();

});


/* ===========================
    BUTTON HOVER
=========================== */

if (shareButton) {

    shareButton.addEventListener("mouseenter", () => {

        shareButton.animate(

            [

                {
                    transform: "scale(1)"
                },

                {
                    transform: "scale(1.03)"
                },

                {
                    transform: "scale(1)"
                }

            ],

            {

                duration: 350,
                easing: "ease"

            }

        );

    });

}


/* ===========================
    PAGE VISIBILITY
=========================== */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        console.log("Page Hidden");

    } else {

        console.log("Page Visible");

    }

});


/* ===========================
    SERVICE WORKER
=========================== */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./service-worker.js")
            .then(() => {

                console.log("Service Worker Registered");

            })
            .catch((error) => {

                console.error(error);

            });

    });

}


/* ===========================
    PERFORMANCE
=========================== */

console.log(

    "%cBassem Digital Card",

    "color:#0A84FF;font-size:18px;font-weight:bold"

);

console.log(

    "%cProduction Build",

    "color:#ffffff"

);