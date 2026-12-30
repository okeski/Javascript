

let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

/*
function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.draw = 0;
  localStorage.removeItem('score');
  updateScoreElem();
}
*/

document.querySelector('.js-reset')
 .addEventListener('click', () => {
  resetScore();
 })

let isAutoPlaying = false;
let intervalId;

function autoplay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;

    document.querySelector('.js-autoPlay')
     .innerHTML = 'Stop Playing';

  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;

    document.querySelector('.js-autoPlay')
    .innerHTML = 'Auto Play';
  }
}

document.querySelector('.js-rock')
  .addEventListener('click', () => {playGame('rock');}
);

document.querySelector('.js-paper')
  .addEventListener('click', () => {playGame('paper');}
);

document.querySelector('.js-scissors')
  .addEventListener('click', () => {playGame('scissors');}
);

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('rock');
  } else if (event.key === 'p') {
    playGame('paper');
  } else if (event.key === 's') {
    playGame('scissors');
  } else if (event.key === 'a'){
    autoplay();
  } else if(event.key === 'Backspace'){
    resetScore();
  }
})

function updateScoreElem () {
  document.querySelector('.js-score').innerHTML
    = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}


document.querySelector('.js-autoPlay')
  .addEventListener('click', () => {autoplay();}
);

/*
document.querySelector('.js-reset')
  .addEventListener('click', () => {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;

    localStorage.removeItem('score');
    updateScoreElem();
  }
);
*/

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScoreElem();
}

function pickComputerMove() {
  const randomNumber = Math.random();
  if(randomNumber < 1/3) {return 'rock';}
  if(randomNumber < 2/3) {return 'paper';}
  return 'scissors'; 
}

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = ' ';

  if(playerMove === computerMove) {
    result = 'Tie'
  } else if((playerMove === 'rock' && computerMove === 'scissors') || (playerMove === 'paper' && computerMove === 'rock') || (playerMove === 'scissors' && computerMove === 'paper')) {
    result = 'You win!';
  }else {
    result = 'You lose.';
  }

  if (result === 'You win!') {
    score.wins ++;
  } else if (result === 'You lose.') {
    score.losses ++;
  } else {
    score.ties ++;
  } 

  localStorage.setItem('score', JSON.stringify(score));
  updateScoreElem();
  
  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-moves').innerHTML = `You
  <img src="images/${playerMove}.png" class="move-icon">
  <img src="images/${computerMove}.png" class="move-icon">
  Computer`;
}
