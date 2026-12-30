
// Create an array of words
var words = ["javascript", "donkey", "amazing", "princess", "cutie"]; 

// Pick a random word
var word = words[Math.floor(Math.random() * words.length)];

// Set up the answer array
var answerArray = [];
for ( var i = 0; i <word.length; i++ ) {
    answerArray[i] = "_"; 
}

var remainingLetters = word.length;

// The game loop
while (remainingLetters > 0) {
    // Show the player progress
    alert(answerArray.join(" "));

    // Get a guess from the player
    var guess = prompt("Guess a letter, or Click Cancle to stop playing.")
    if (guess === null) {
        // Exist the game loop
        berak;
    }
    else if (guess.length !== 1) {
        alert("please enter a single letter.")
    }
    else {
        // Update the game state with the guess
        for (var j = 0; j < word.length; j++) {
            if (word[j] === guess) {
                answerArray[j] = guess;
                remainingLetters--;
            }
        }
    }
    // The end of the game loop
}

// Show the answer and congratulate the player
alert(answerArray.join(" "));
alert ("Congratulations! the answer was " + word);  
