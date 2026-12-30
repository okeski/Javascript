/*
class Human {
  constructor(weapon){
    this.weapon = weapon;
    this.health = 100;
  }
  receiveDamage() {
    this.life = this.health - 10;
  }
  attack(){
    console.log('Swing ' + this.weapon);
  }
}

class Warrior extends Human{
  constructor(weapon, warCry){
    super(weapon);
    this.warCry = warCry;
  }
  attack(){
    super.attack();
    console.log('Barritus!');
  }
   receiveDamage() {
    this.life = this.health - 5;
  }
}

const warrior = new Warrior('sword', 'Barritus!');
console.log(warrior.warCry);
*/


class Human {
  constructor(weapon){
    this.weapon = weapon;
    this.health = 100;
  }
  receiveDamage() {
    this.life = this.health - 10;
  }
  attack(){
    console.log('Swings ' + this.weapon);
  }
}

class Warrior extends Human{
  constructor(weapon, warCry){
    super(weapon);
    this.warCry = warCry;
  }
   receiveDamage() {
    this.life = this.health - 5;
  }
  attack(){
    super.attack();
    console.log(this.warCry);
  }
}

const human = new Human('axe');
human.attack();

const warrior = new Warrior('sword', 'Barritus!');
warrior.attack();

const alexander = new Warrior('sword', 'Alala');
const leonidas = new Warrior('spear', 'Ahhh!');
alexander.attack();
leonidas.attack();