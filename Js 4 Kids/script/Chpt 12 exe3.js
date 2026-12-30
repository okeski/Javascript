const Car = function(x, y) {
  this.x = x;
  this.y = y;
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

  $('body').append(this.carElement);
};

Car.prototype.moveLeft = function(distance) {
  this.x -= distance;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

Car.prototype.moveRight = function(distance) {
  this.x = distance;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

Car.prototype.moveUp = function(distance) {
  this.y -= distance;
  
  this.carElement.css({
    left: this.x,
    top: this.y
  })
}

Car.prototype.moveDown = function(distance) {
  this.y += distance;

  this.carElement.css({
    left: this.x,
    top: this.y
  });
}

const nissan = new Car(20, 20);
const bmw = new Car(100, 200);

setInterval(()=> {
  nissan.moveRight(Math.random() * 5);
  bmw.moveRight(Math.random() * 5);
}, 30);

