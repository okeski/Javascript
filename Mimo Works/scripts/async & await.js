/*
let tradtionalPromise = new Promise((resolve, reject)=>{
  setTimeout( ()=>
    resolve('This promise will always be resolved after 2 seconds'), 2000)
});

async function asyncFunction() {
  let value = await tradtionalPromise;
  console.log(value);
}

asyncFunction(); */



let beverages = ['tea', 'coffee', 'apple cider'];

function pickRandomBeverage() {
  return new Promise(function(resolve, reject){
    let randomIndex = Math.floor(Math.random() * beverages.length);
    let selectedBeverage = beverages[randomIndex];
    setTimeout(function(){
      console.log(`${selectedBeverage} selected`);
      resolve(selectedBeverage);
    }, 1000)
  })
}
function checkIfHotWaterIsReady(isBeverageSelected){
  return new Promise(function(resolve, reject){
    setTimeout(function(){
      if(isBeverageSelected){
        console.log('Preparing...');
        resolve(isBeverageSelected);
      }else{
        reject('No beverage has been picked up.')
      }
    }, 1000)
  })
}
function prepareDrink(selectedBeverage){
  return new Promise(function(resolve, reject){
    setTimeout(function(){
      if(selectedBeverage){
        console.log(`Enjoy your ${selectedBeverage} !`)
      } else {
        reject('Drink not ready yet...')
      }
    }, 1000);
  })
}
async function asyncAwaitPromiseHandling(){
  const pickedDrink = await pickRandomBeverage();
  const isHotWaterReady = await checkIfHotWaterIsReady(pickedDrink);
  const isDrinkPrepared = await prepareDrink(isHotWaterReady);
  return isDrinkPrepared;
}

asyncAwaitPromiseHandling();