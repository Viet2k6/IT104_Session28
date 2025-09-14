type SumCallback = (result: number) => void;
function calculate(a: number, b: number, callback: SumCallback): void {
  const sum = a + b;
  callback(sum); 
}

calculate(2, 8, (result) => {
  console.log("Kết quả:", result);
});
