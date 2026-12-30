function add(number1, number2, callback) {
  let result = number1 + number2;
  callback(result);
}
function logResult(result) {
  console.log(`the result is: ${result}`)
}
add(2, 3, logResult);



const arr =[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function callback(num){
  return num % 2 === 0;
}
const evenNumberArray = arr.filter(callback);
console.log(evenNumberArray);
console.log('Code is synchronous');



function greet(name, callback){
  console.log(`Hello, ${name}`);
  callback();
}
function sayGoodbye(){
  console.log('Goodbye');
}
greet('Teresa', sayGoodbye);


function run(param){
  param();
}
run(function(){
  console.log('hello');
});