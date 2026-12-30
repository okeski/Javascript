/*
class Human {
  constructor(weapon){
    this.weapon = weapon;
    this.health = 100;
  }
  receiveDamage(){
    this.health = this.health - 10;
  }
}

class Wizard extends Human{
  receiveDamage(){
    this.health = this.health - 5;
  }
}

const human = new Human('axe');
console.log(human.health);
human.receiveDamage();
console.log(human.health);

const wizard = new Wizard('staff');
console.log(wizard.health);
wizard.receiveDamage();
console.log(wizard.health);
*/



class Human {
  constructor(weapon){
    this.weapon = weapon;
    this.health = 100;
  }
  attack(){
    console.log('Swing ' + this.weapon);
  }
}

class Wizard extends Human{
  attack(){
    super.attack();
    console.log('Zimzalabim');
  }
}

const human = new Human('axe');
console.log(human.health);


const wizard = new Wizard('staff');
wizard.attack();