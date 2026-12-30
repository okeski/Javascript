/*
class User {
  constructor(){}
  sayHi(){
    console.log('Hello');
  }
}
const user1 = new User();
user1.sayHi();



class User {
  sayHi(){
    console.log('Hello');
  }
}
const user1 = new User();
user1.sayHi();  

class User {
  constructor(name){
    this.name = name;
    this.isOnline = true;
  }
  sayHi(){
    console.log('Hello');
  }
}
const user1 = new User("Arya");
const user2 = new User('Brian');
const user3 = new User('Jon');
user1.isOnline = false;
user2.isOnline = false;
console.log(user1);
console.log(user2);
console.log(user3);
*/

class User {
  constructor(name){
    this.name = name;
    this.isOnline = true;
  }
  sayHi(){
    console.log("Hi, I'm " + this.name);
  }
}
const user1 = new User("Arya");
const user2 = new User('Brian');
const user3 = new User('Jon');
user1.sayHi();
user2.sayHi();
