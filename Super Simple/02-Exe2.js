let items = 4793;
let shipping = 499;
let totalBeforeTax = items + shipping;

let tax = totalBeforeTax * 0.1;

let orderTotal = Math.round((totalBeforeTax + tax)) / 100;
console.log(orderTotal);


console.log((25 * 9/5) + 32);

console.log((86 - 32) * 5/9);

console.log((-5 * 9/5) + 32); 