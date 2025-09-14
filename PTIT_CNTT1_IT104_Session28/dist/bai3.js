"use strict";
function processArray(arr, callback) {
    arr.forEach((element, index) => {
        setTimeout(() => {
            callback(element);
        }, index * 1000);
    });
}
processArray([1, 2, 3, 4, 5], (element) => {
    console.log(`Phần tử thứ: ${element}`);
});
