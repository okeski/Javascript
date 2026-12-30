
      // Setting up the canvas//
      const canvas = document.getElementById('canvas');
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;

      // Defining the circle function//
      const circle = function (x, y, radius, fillCircle) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI*2, false);
        if(fillCircle) {
          ctx.fill();
        } else {
          ctx.stroke();
        }
      };

      //Creating The Ball Constructor//
      const Ball = function() {
        this.x = width/2;
        this.y = height/2;
        this.speed = 5;
        this.xSpeed = 1;
        this.ySpeed = 0;  
      }

      //Defining The Ball Movement//
      Ball.prototype.move = function() {
        this.x += this.xSpeed * this.speed;
        this.y += this.ySpeed * this.speed;

        if(this.x < 0 || this.x > width){
          this.xSpeed = -this.xSpeed;
        } else if(this.y < 0 || this.y > height) {
          this.ySpeed = -this.ySpeed;
        } 
      };

      // Defining The Draw Method//
      Ball.prototype.draw = function() {
        ctx.fillStyle = 'blue';
        circle(this.x, this.y, 8, true);
      }

      // Creating SetDirection Method//
      Ball.prototype.setDirection = function (direction) {
        if (direction === "up") {
          this.xSpeed = 0;
          this.ySpeed = -1;
        } else if (direction === "down") {
          this.xSpeed = 0;
          this.ySpeed = 1;
        } else if (direction === "left") {
          this.xSpeed = -1;
          this.ySpeed = 0;
        } else if (direction === "right") {
          this.xSpeed = 1;
          this.ySpeed = 0;
        } else if (direction === "stop") {
          this.xSpeed = 0;
          this.ySpeed = 0;
        } else if(direction === 'start') {
          this.xSpeed = 1;
          this.ySpeed = 1;
        }
      }; 

      // Set the new speed of the ball//

      Ball.prototype.setSpeed = function(newSpeed) {
        if(newSpeed !== undefined)  {
          this.speed = newSpeed;
        }
      }
      
      //Creating the ball//

      const ball = new Ball();

      // Reacting To The Keyboard//

      const keyActions = {
        13: 'start', 
        32: 'stop',
        37: 'left',
        38: 'up',
        39: 'right',
        40: 'down'
      };

      const speeds = {
        49: 1,
        50: 2,
        51: 3,
        52: 4, 
        53: 5,
        54: 6,
        55: 7,
        56: 8,
        57: 9
      };

      document.body.addEventListener('keydown', (event)=>{
        const direction = keyActions[event.keyCode];
        const speed = speeds[event.keyCode];
        ball.setDirection(direction);
        ball.setSpeed(speed);
      })

        

      // Animating The Ball//
      setInterval(() => {
        ctx.clearRect(0, 0, width, height);

        ball.draw();
        ball.move();

        ctx.strokeRect(0, 0, width, height);
      }, 30);
