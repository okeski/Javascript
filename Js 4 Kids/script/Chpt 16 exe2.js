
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
      drawBorder();

      //drawing the score function //

      var drawScore = function () {
        ctx.font = "20px Courier";
        ctx.fillStyle = "Black";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText("Score: " + score, blockSize, blockSize);
      };
      drawScore();

      // Ending the game //

      var gameOver = function () {
        //clearInterval(intervalId);//
        ctx.font = "60px Courier";
        ctx.fillStyle = "Black";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Game Over", width / 2, height / 2);
      }
      
      gameOver();

      setInterval(() => {
        ctx.clearRect(0, 0, width, height);
        drawBorder();
        drawScore();
        score++;
      }, 100);
    