const timeUp = function() {
  alert("Time's Up!");
}
setTimeout(timeUp, 3000);

console.log('Exe first');
setTimeout( ()=>{
  console.log('Exe last')
}, 2000)
console.log('Exe second');