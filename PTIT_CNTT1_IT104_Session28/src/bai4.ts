type NumberCallback = (value: number) => void;

function displayNumbers(callback: NumberCallback, delay: number): void {
  let current = 1;

  setInterval(() => {
    callback(current);
    current++;
  }, delay);
}

displayNumbers((value: number) => {
  console.log(`Số thứ tự: ${value}`);
}, 1000);
