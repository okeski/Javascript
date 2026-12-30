var animals = ["Lion", "Flamingo", "Polar Bear", "Boa Constrictor"];
for(var i = 0; i < animals.length; i = i+1) {
    console.log("This Zoo has a " + animals[i] + ".");
}

var animals = ["Cat", "Fish", "Lemur", "Komodo Dragon"];
var awsomeAnimals = [];
for(var i = 0; i < animals.length; i = i+1) {
    awsomeAnimals[i] = "Awsome " + animals[i];
}
console.log(awsomeAnimals);


var alphabet = "abcdefghijklmnopqrstuvwxyz";
var randomString = "";
for(var i =0; i<= 6; i = i+1){
    randomString = randomString + alphabet[Math.floor(Math.random() * alphabet.length)];
}
console.log(randomString);