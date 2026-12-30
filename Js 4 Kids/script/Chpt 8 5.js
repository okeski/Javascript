function pickRandomWord (array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateInsult() {
    var randomBodyParts = ["Face", "Nose", "Hair", "Feet"];
    var randomAdjectives = ["Smelly", "Boring", "Stupid",];
    var randomWords = ["Fly", "Marmot", "Rat", "Monkey"];

    var insult = "Your " + pickRandomWord(randomBodyParts) + " is like that of a " + pickRandomWord(randomAdjectives) + " " + pickRandomWord(randomWords) + "!!!";
    
    return insult;
}

console.log(generateInsult());