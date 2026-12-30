var alphabet = "abcdefghijklmnopqrstuvwxyz";
var randomString = "";
while(randomString.length < 6) {
    var randomIndex = Math.floor(Math.random() * alphabet.length);
    var randomLetter = alphabet[randomIndex];
    randomString += randomLetter
}
console.log(randomString);
