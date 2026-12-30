let food = ['chicken', 'rice', 'salad', 'soup'];
let isVeganPreson = true;

function buyFood() {
  return new Promise(function(resolve, reject){
    resolve(food);
  });
}

function cookFood(food){
  return new Promise(function(resolve, reject){
    if(food.length === 4){
      resolve(food);
    } else {
      reject(false);
    }
  })
}

function serveFood(food) {
  return new Promise(function(resolve, reject){
    if(food.includes('chicken') && !isVeganPreson){
      resolve('Lunch served...enjoy your meal')
    } else{
      reject('Appologies.... not suitable for you.')
    }
  })
}
let handleCookFood = function(result){
  return serveFood(result);
}
let handleServeFood = function(result){
  console.log(result);
}
buyFood().then(handleCookFood).catch(handleServeFood);