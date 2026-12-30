/*
class Animal{
  constructor(name){
    this.name = name;
  }
}
class Dog extends Animal{}



class Appliance{
  constructor(brand){
    this.brand = brand;
  }
}
class Dishwasher extends Appliance{}
const kitchenAppliance = new Dishwasher('Laundrys');
console.log(kitchenAppliance);



class Animal{
  constructor(name){
    this.name = name;
  }
}
class Dog extends Animal{}
const dog = new Dog('Pug')
console.log(dog.name);


class Animal{
  constructor(name){
    this.name = name;
  }
  eat(){
    console.log(this.name + ' is eating');
  }
}
class Dog extends Animal{}
const dog = new Dog('Pug')
dog.eat();
*/


class Animal{
  constructor(name){
    this.name = name;
  }
  eat(){
    console.log(this.name + ' is eating');
  }
}
class Dog extends Animal{
  bark(){
    console.log('Woof!')
  }
}
const dog = new Dog('Pug')
dog.eat();
dog.bark();