/*
async function example() {
  const promise = new Promise((resolve) => {
    setTimeout(()=>resolve('The operation is finished'), 1500);
  });
  const output = await promise;
  console.log(output);
}
example(); 
console.log('Big Toto');


setTimeout(function(){
  console.log('timeout')
}, 1000)
const value = function(){
  console.log('yello');
}
setTimeout(value, 4000);
console.log('see You');


let beverages = ['tea', 'coffee', 'apple cider', 'chocolate'];
function pickRandomBeverage(){
  return new Promise((resolve, reject)=>{
    //let randomIndex = Math.floor(Math.random() * beverages.length);
    let selectedBeverage = beverages[Math.floor(Math.random() * beverages.length)];
    setTimeout(()=>{
      console.log(`${selectedBeverage} selected`);
      resolve(selectedBeverage)
    }, 3000)
  })
}
pickRandomBeverage();

// without async/await //
function fetchuserOld(id){
  return fetch(`/api/user/${id}`)
  .then((res)=>{res.json()})
  .then((user)=>{console.log(user.name)})
  .catch((err)=>{console.error(err)})
}

//with async/await //
async function fetchUser(id){
  try{
    const res = await fetch('`/api/user/${id}`');
    const user = await res.json;
    console.log(user.name);
    return user;
  } catch (err){    // catches rejections from any awaited promise//
    console.error(err)
  }
}a

fetchUser(3);
*/

function fetchData(){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      resolve('Data fetched!')
    }, 3000)
  })
}

// async function using await//
async function getData(){
  console.log('Fetching data...');
  const data = await fetchData() // waits for promise to resolve//
  console.log(data);
}

getData()