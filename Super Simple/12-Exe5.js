const addNum = (array, num) => {
  let add = array.map((value) => {
    return value + num; 
  })
  return add;
};
console.log(addNum([1, 2, 3], 2));
console.log(addNum([-2, -1, 0, 99], 2));

//In one line
const addNum1 = (array, num) =>{
  return array.map((value)=> value + num)
};
console.log(addNum1([1, 2, 3], 2));


const removeEgg = (foods) => {
  let removedEggs = 0;
  let result = foods.filter((food) => {
    if(food === 'egg' && removedEggs < 2) {
      removedEggs ++;
      return false;
    } else {
      return true;
    }
  })
  return result;
}
console.log(removeEgg(['egg', 'apple', 'egg', 'egg','ham']))