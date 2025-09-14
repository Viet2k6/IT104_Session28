type CallbackFunction = () => void;

function delayedCallback(callback: CallbackFunction, delay: number): void {
  setTimeout(() => {
    callback(); 
  }, delay);
}

delayedCallback(() => {
  console.log("Hello!");
}, 2000);
