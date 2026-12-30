class Book{
  constructor(author, title) {
    this.author = author;
    this.title = title;
  }
}
const book1 = new Book('Leo', 'War and Peace');
const book2 = new Book('Peter', 'Anchorage');
console.log(book1);
console.log(book2);


class VirtualPet{
  constructor(name){
    this.name = name;
  }
  eat(food) {
    if(food === 'treats') {
      console.log('nom nom');
    } else{
      console.log('discard');
    }
  }
}
const pet = new VirtualPet('Tom');
pet.eat('treats');



class Inventory{
  constructor(size){
    this.size = size;
  }
  increase(unit){
    this.size += unit;
  }
}
const bag = new Inventory(10);
bag.increase(5);
console.log(bag);  