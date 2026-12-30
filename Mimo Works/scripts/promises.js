/*
const dessertStock = {
  cheeseCake: 10,
  moltenCake: 7,
  spongCake: 0
};
function orderCheeseCake(){
  return new Promise(function(resolve, reject)  {
    if(dessertStock.cheeseCake > 0){
      resolve('CheeseCake is available in the stock. Order has been processed.')
    } else {
      reject('Cheesecake is sold out.');
    }
  })
}
const makeOrder = orderCheeseCake();
console.log(makeOrder); 



const grades = {
  math: 70,
  science: 83,
  history: 63
};
function checkMathGrades() {
  return new Promise(function(resolve, reject) {
    if(grades.math > 50){
      resolve('Congratulations. You have passed the math exam!');
    } else{
      reject('Unfortunately, you have failed the math exam.')
    }
  })
}
let checkGrades = checkMathGrades();
console.log(checkGrades);  



const travelTicket = {
  type: 'Return',
  airline: 'Air France',
  fare: 'Economy',
  price: 800,
  airports: {
    departure: 'CAI',
    destination: 'JFK'
  }
}; 
function ticketPrice() {
  return new Promise(function(resolve, reject){
    if(travelTicket.fare === "Economy" && travelTicket.price < 800){
      resolve('Good price. Reserving the ticket..');
    } else{
      reject('Too expensive for economy. Searching for alternatives...');
    }
  })
}
let checkPrice = ticketPrice();
console.log(checkPrice);


const dessertStock = {
  cheeseCake: 10,
  moltenCake: 7,
  spongCake: 0
};
function orderCheeseCake(){
  return new Promise(function(resolve, reject)  {
    if(dessertStock.cheeseCake > 0){
      resolve('CheeseCake is available in the stock. Order has been processed.')
    } else {
      reject('Cheesecake is sold out.');
    }
  })
}
const makeOrder = orderCheeseCake();
makeOrder.then((successValue)=>{
  console.log(successValue);
});

//simplyfing the above code//
const dessertStock = {
  cheeseCake: 10,
  moltenCake: 7,
  spongCake: 0
};
function orderCheeseCake(){
  return new Promise(function(resolve, reject)  {
    if(dessertStock.cheeseCake > 0){
      resolve('CheeseCake is available in the stock. Order has been processed.')
    } else {
      reject('Cheesecake is sold out.');
    }
  })
}
function handleSuccess (onResolved){
  console.log(onResolved);
}
const makeOrder = orderCheeseCake();
makeOrder.then(handleSuccess);




const dessertStock = {
  cheeseCake: 10,
  moltenCake: 7,
  spongCake: 0
};
function orderSpongeCake(){
  return new Promise(function(resolve, reject)  {
    if(dessertStock.spongCakeCake > 0){
      resolve('Sponge Cake is available in the stock. Order has been processed.')
    } else {
      reject('Sponge cake is sold out.');
    }
  });
}
function handleSuccess(onResolved) {
  console.log(onResolved);
}
function handleFailure(onRejected) {
  console.log(onRejected);
}
const makeOrder = orderSpongeCake();
makeOrder.then(handleSuccess).catch(handleFailure);

// chaining promises//

const dessertStock = {
  cheeseCake: {
    inStockAmount: 10,
    price: 5
  },
  spongCake: {
    inStockAmount: 0,
    price: 7
  }
};
const budget = 10;
//checks if the chesscake is available//
function isAvailable(){
  return new Promise(function(resolve, reject){
    if(dessertStock.cheeseCake.inStockAmount > 0){
      resolve(true);
    } else {
      reject(false);
    }
  });
} 
// when true it then checks if the price is within budget//
function checkPrice(productAvailable){
  return new Promise(function(resolve, reject){
    if(productAvailable && dessertStock.cheeseCake.price <= budget){
      resolve('Resonable price. Purchasing..')
    } else{
      reject('Too expensive. Canceling the order..')
    }
  });
}
function handleIsAvailable(isAvailable){ 
  return checkPrice(isAvailable);
}
function handleCheckPrice(successValue){
  console.log(successValue);
}
const checkAvailability = isAvailable();
checkAvailability.then(handleIsAvailable).then(handleCheckPrice);



// handling success and failure values//
const dessertStock = {
  cheeseCake: {
    inStockAmount: 10,
    price: 5
  },
  spongCake: {
    inStockAmount: 0,
      price: 7
  }
};
const budget = 10;
// checks if the spong cake is available//
function isAvailable(){
  return new Promise(function(resolve, reject){
    if(dessertStock.spongCake.inStockAmount > 0){
      resolve(true);
    } else {
      reject('The sponge cake is out of stock... Canceling order');
    }
  });
} 
//when true it the checks if the price is within budget//
function checkPrice(productAvailable){
  return new Promise(function(resolve, reject){
    if(productAvailable && dessertStock.spongCake.price <= budget){
      resolve('Resonable price. Purchasing..')
    } else{
      reject('Too expensive. Canceling the order..')
    }
  });
}

function handleIsAvailable(isAvailable){
  return checkPrice(isAvailable);
}

function handleCheckPrice(successValue, failureValue){
  console.log(successValue);
}

function handleFailure(failureValue){
  console.log(failureValue);
}

const checkAvailability = isAvailable();
checkAvailability.then(handleIsAvailable).then(handleCheckPrice).catch(handleFailure);
*/

import { loadProducts } from "../../Super Simple/18-backend,callbacks/data/products";
import { renderCheckoutHeader } from "../../Super Simple/18-backend,callbacks/scripts/checkout/checkoutHeader";
import { renderOrderSumary } from "../../Super Simple/18-backend,callbacks/scripts/checkout/orderSummary";
import { renderPaymentSummary } from "../../Super Simple/18-backend,callbacks/scripts/checkout/paymentSummary";


// using promise.all //
let promise1 = Promise.resolve(3);
let promise2 = Promise.resolve(5);
let promise3 = new Promise((resolve)=>
    setTimeout(resolve, 100, 10)); 

Promise.all([promise1, promise2, promise3]).then((results)=>{
  console.log(results)
});

new Promise((resolve)=>{
  loadProducts(()=>{
    resolve();
  })
}).then(()=>{
  renderCheckoutHeader
  renderOrderSumary();
  renderPaymentSummary()
});

// using promise.all //
Promise.all([
  new Promise((resolve)=>{
    loadProducts(()=>{
      resolve('value1');
    });
  }),
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  })

]).then(()=>{
  renderCheckoutHeader();
  renderOrderSumary();
  renderPaymentSummary();
});