class Food {
  constructor(name, calories){
    this.name = name;
    this.calories = calories;
  }
}
const banana = new Food('banana', 150)
console.log(banana);
const rice = new Food("rice", 50);
banana.calories = banana.calories/2;
console.log(banana);
console.log(rice);