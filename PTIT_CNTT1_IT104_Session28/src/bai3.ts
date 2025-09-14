type ArrayHandler = (element: number) => void;

function processArray(arr: number[], callback: ArrayHandler): void {
  arr.forEach((element, index) => {
    setTimeout(() => {
      callback(element);
    }, index * 1000); 
  });
}

processArray([1, 2, 3, 4, 5], (element) => {
  console.log(`Phần tử thứ: ${element}`);
});
