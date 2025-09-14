"use strict";
function displayNumbers(callback, delay) {
    let current = 1;
    setInterval(() => {
        callback(current);
        current++;
    }, delay);
}
displayNumbers((value) => {
    console.log(`Số thứ tự: ${value}`);
}, 1000);
