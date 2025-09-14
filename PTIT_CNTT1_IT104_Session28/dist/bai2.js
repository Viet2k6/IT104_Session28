"use strict";
function delayedCallback(callback, delay) {
    setTimeout(() => {
        callback();
    }, delay);
}
delayedCallback(() => {
    console.log("Hello!");
}, 2000);
