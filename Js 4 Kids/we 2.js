/*
function medalScore (score) {
    if (score < 3) {
        return "Bronze";
    }
    if (score < 7) {
        return "silver";
    }
    return "Gold";
}
console.log(medalScore(5));
*/

groceries = ['apple', 'orange', 'lime', 'lemon', 'mango'];
groceries.forEach(groceryItem => {
  console.log(groceryItem + " is available!"); 
});

const go = false;
if(go === true){
    console.log("Program Running");
} else if(go === false) {
    console.log('Program Failed!')
} 