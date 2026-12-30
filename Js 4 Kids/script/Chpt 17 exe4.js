
      // setting up the canvas//
      const canvas = document.getElementById('canvas');
      const ctx = canvas.getContext('2d');

      const width = canvas.width;
      const height = canvas.height;

      // dividing the canvas into blocks//
      const blockSize = 10;
      const widthInBlocks = width/blockSize;
      const heightInBlocks = height/blockSize;

      // variable score//
      let score = 0;

      // Drawing the border//

      const drawBorder = function () {
        ctx.fillStyle = 'skyblue';
        ctx.fillRect(0, 0, width, blockSize);
        ctx.fillRect(0, height-blockSize, width, blockSize);
        ctx.fillRect(0, 0, blockSize, height);
        ctx.fillRect(width-blockSize, 0, blockSize, height);
      }

      //drawing the score function //

      var drawScore = function () {
        ctx.font = "20px Courier";
        ctx.fillStyle = "Black";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText("Score: " + score, blockSize, blockSize);
      };

      // Ending the game //

      var gameOver = function () {
        playing = false;
        ctx.font = "60px Courier";
        ctx.fillStyle = "Black";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Game Over", width / 2, height / 2);
      }
      
      // Draw a circle using circle function//
      const circle = function(x, y, radius, fillCircle){
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI*2, false);
        if(fillCircle){
          ctx.fill();
        }else{
          ctx.stroke();
        }
      };

      //The Block constructor//
      const Block = function(col, row){
        this.col = col;
        this.row = row;
      }

      //Draw a square at the block's location//
      Block.prototype.drawSquare = function(color){
        var x = this.col * blockSize;
        var y = this.row * blockSize;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, blockSize, blockSize);
      };

      //Draw a circle at the block's location//
      Block.prototype.drawCircle = function(color){
        var centerX = this.col*blockSize + blockSize/2;
        var centerY = this.row*blockSize + blockSize/2;
        ctx.fillStyle = color;
        circle(centerX, centerY, blockSize/2, true);
      }

      //Check if this block is in the same location as another block//
      Block.prototype.equal = function(otherBlock){
        return this.col === otherBlock.col && this.row === otherBlock.row;
      };

      //The Snake constructor//
      const Snake = function(){
        this.segments = [
          new Block(7, 5),
          new Block(6, 5),
          new Block(5, 5)
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
      };

      // Draw a square for each segment of snake body//
      Snake.prototype.draw = function(){
        this.segments[0].drawSquare('LimeGreen');
        let isEvenSegment = false;

        for(i=1; i<this.segments.length; i++){
          if(isEvenSegment){
            this.segments[i].drawSquare('blue');
          }else {
            this.segments[i].drawSquare('Yellow');
          }

          isEvenSegment = !isEvenSegment; // Next segment will be odd
        }
      };

      //Create a new head and add to begining of the snake to move the snake in current direction//
      Snake.prototype.move = function(){
        const head = this.segments[0];
        var newHead;

        this.direction = this.nextDirection;

        if(this.direction === 'right'){
          newHead = new Block(head.col + 1, head.row);
        }else if(this.direction === 'down'){
          newHead = new Block(head.col, head.row + 1);
        }else if(this.direction === 'left'){
          newHead = new Block(head.col - 1, head.row);
        }else if(this.direction === 'up'){
          newHead = new Block(head.col, head.row -1);
        }

        if(this.checkCollision(newHead)){
          gameOver();
          return;
        }

        this.segments.unshift(newHead);

        if(newHead.equal(apple.position)){
          score++;
          animationTime -= 5;
          apple.move(this.segments);
        }else {
          this.segments.pop();
        }
      };

      //Check if snake's new head has collided with wall or itself//
      Snake.prototype.checkCollision = function(head){
        let leftCollision = (head.col === 0);
        let topCollision = (head.row === 0);
        let rightCollision = (head.col === widthInBlocks - 1);
        let bottomCollision = (head.row === heightInBlocks - 1);

        let wallCollision = leftCollision || topCollision || rightCollision || bottomCollision;

        let selfCollision = false;

        for(i=0; i<this.segments.length; i++){
          if(head.equal(this.segments[i])){
            selfCollision = true;
          }
        }
        return wallCollision || selfCollision;
      };

      //Set snake's next direction based on keyboard//
      Snake.prototype.setDiretion = function(newDirection){
        if(this.direction === 'up' && newDirection === 'down'){
          return;
        }else if (this.direction === 'right' && newDirection === 'left'){
          return;
        }else if (this.direction === 'down' && newDirection === 'up'){
          return;
        }else if(this.direction === 'left' && newDirection === 'right'){
          return;
        }

        this.nextDirection = newDirection;
      }

      // The Apple constructor//
      let Apple = function(){
        this.position = new Block(10, 10);
      }

      //Draw a circle in the apple's location//
      Apple.prototype.draw = function(){
        this.position.drawCircle('limeGreen')
      };

      //Move the apple to a new random location//
      Apple.prototype.move = function(occupiedBlocks){
        let randomCol = Math.floor(Math.random() * (widthInBlocks - 2)) + 1;
        let randomRow = Math.floor(Math.random() * (heightInBlocks - 2)) + 1;
        this.position = new Block(randomCol, randomRow);

        //Cheeck if apple is on occupied block//
        for(i=0; i<occupiedBlocks.length; i++){
          if(this.position.equal(occupiedBlocks[i])){
            this.move(occupiedBlocks); // calls the move mthd again//
            return;
          }
        }
      };
      
      //Create the snake and apple objects//
      let snake = new Snake();
      let apple = new Apple();

      let playing = true;
      let animationTime = 100;

      //Create game loop//
      let gameLoop = function (){
        ctx.clearRect(0, 0, width, height);
        drawBorder();
        drawScore();
        snake.draw();
        snake.move();
        apple.draw();
        

        // This is set to false by the gameOver()//
        if(playing){
          setTimeout(gameLoop, animationTime);
        }
      };

      // Start the game loop//
      gameLoop();

      //Convert keycodes to direction//
      let directions = {
        37: 'left',
        38: 'up',
        39: 'right', 
        40: 'down'
      };

      
      //Adding keydown handler for directions//
      /*
      $('body').keydown((event)=>{
        let newDirection = directions[event.keyCode];
        if(newDirection !== undefined){
          snake.setDiretion(newDirection);
        }
      });
      */
      document.body.addEventListener('keydown', (event)=>{
        let newDirection = directions[event.keyCode];
        if(newDirection !== undefined){
          snake.setDiretion(newDirection);
        }
      });
