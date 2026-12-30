const word = 'enola';
function reverseCallback() {
  const result = word.split('').reverse().join('');
  console.log(`The string is reversed: "${result}"`)
  console.log('Executed last cos of asynchronous code');
}
setTimeout(reverseCallback, 1500);
console.log('Execute first'); 