"use strict";
function calculate(a, b, callback) {
    const sum = a + b;
    callback(sum);
}
calculate(2, 8, (result) => {
    console.log("Kết quả:", result);
});
