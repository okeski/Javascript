function pickRandomWord(array) {
    return array[Math.floor(Math.random() * array.length)]; 
}

function generateInsult() {
var randomBodyParts = ["Face", "Nose", "Hair"];
var randomAdjectives = ["Smelly", "Boring", "Stupid"];
var randomWords = ["Fly", "Marmot", "Stick", "Monkey", "Rat"];
   
// Join all random strings into a sentence:
var randomString = "Your " + pickRandomWord(randomBodyParts) + " is like a " 
                   + pickRandomWord(randomAdjectives) + " " + 
                    pickRandomWord(randomWords) + "!!!";

return randomString;
}

console.log(generateInsult());
  