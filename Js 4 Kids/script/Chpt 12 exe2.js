const Car = function(x, y) {
  this.x = x;
  this.y = y;
  this.speed = 5;
  this.draw(); 
};

Car.prototype.draw = function () {
  const carHtml = '<img src="Images/car.png">';

  this.carElement = $(carHtml);

  this.carElement.css({
    position: 'absolute',
    left: this.x,
    top: this.y
  });

  $("body").append(this.carElement);
};

Car.prototype.moveLeft = function() {
  this.x -= this.speed;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

Car.prototype.moveRight = function() {
  this.x += this.speed;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

Car.prototype.moveUp = function() {
  this.y -= this.speed;
  
  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

Car.prototype.moveDown = function() {
  this.y += this.speed;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

const bmw = new Car(20, 20);
const nissan = new Car(100, 100);
