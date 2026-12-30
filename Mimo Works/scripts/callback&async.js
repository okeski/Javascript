function callbackFunc() {
  console.log('Executed last cos its Async code.');
}
setTimeout(callbackFunc, 1500);
console.log('Executed first');
console.log('Executed second');