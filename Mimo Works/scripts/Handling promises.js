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
      reject('Cheescake cake is sold out.');
    }
  })
}
const makeOrder = orderCheeseCake();
makeOrder.then(function(successValue){
  console.log(successValue);
}) 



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
      reject('Sponge cake is sold out.');
    }
  })
}
const makeOrder = orderCheeseCake();
makeOrder.then(function(onResolved){
  console.log(onResolved)
}) 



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
      reject('Cheese cake is sold out.');
    }
  })
}
function handleSuccess(successValue) {
  console.log(successValue);
}
function handleFailure(failureValue) {
  console.log(handleFailure);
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
  })
}
function handleSuccess(successValue) {
  console.log(successValue);
}
function handleFailure(failureValue) {
  console.log(failureValue);
}
const makeOrder = orderSpongeCake();
makeOrder.then(handleSuccess).catch(handleFailure); 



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

// checks if the cheescake is available//
function isAvailable(){
  return new Promise(function(resolve, reject){
    if(dessertStock.cheeseCake.inStockAmount > 0){
      resolve(true);
    } else {
      reject(false);
    }
  });
} 

//when true it then checks if the price is within budget//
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

*/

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

// checks if the sponge cake is available//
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


/*
let isRainy = true;

function checkWeather() {
  return new Promise(function(resolve, reject){
    if(isRainy){
      resolve('Its raining... Bringing an Umbrella');
    }else{
      reject('Its not raining... No need for an umbrella.')
    }
  })
}

checkWeather().then(function(resolvedValue){
  console.log(resolvedValue);
}) 



let isRainy = true;

function checkWeather() {
  return new Promise(function(resolve, reject){
    if(isRainy){
      resolve('It is raining....');
    }else{
      reject('Not raining')
    }
  })
}

function handleSuccess(successValue){
  console.log(successValue);
}
function handleFailure(failureValue){
  console.log(failureValue);
}

let check = checkWeather();
check.then(handleSuccess).catch(handleFailure); */