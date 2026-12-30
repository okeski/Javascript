const Car = function (x, y) {
  this.x = x;
  this.y = y;
}

Car.prototype.draw = function() {
  const carHtml = '<img src="Images/car.png">';

  this.carElement = $(carHtml);

  this.carElement.css({
    position: 'absolute',
    left: this.x,
    top: this.y
  });

  $('body').append(this.carElement);
};

Car.prototype.moveLeft = function () {
  this.x -=5;

  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

Car.prototype.moveRight = function (){
  this.x += 5;

  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

Car.prototype.moveUp = function() {
  this.y -= 5;

  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

Car.prototype.moveDown = function(){
  this.y +=5;

  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

const tesla = new Car(20, 20);
const nissan = new Car(100, 100);
const bmw = new Car (210, 170);

tesla.draw();
nissan.draw();
bmw.draw();

bmw.moveLeft();
nissan.moveRight()
tesla.moveUp()
bmw.moveDown();


