var firstFunction = function () {
    console.log("Hello World!");
    }
firstFunction();


function firstFunction() { console.log("helllo"); }
firstFunction();


function sayHelloTo(name) {
    console.log("Hello " + name + "!");
 }
 sayHelloTo("Nick");


 function sayHello(howManyTimes) {
    for(i=0; i<howManyTimes; i++) {
        console.log(i + " Hello Boo!")
    }
 }
 sayHello(5);


 function print(times, draw) {
    for(i=0; i<times; i=i+1) {
        console.log(i + " " + draw);
    }
 }
 print(5, "%%%");
