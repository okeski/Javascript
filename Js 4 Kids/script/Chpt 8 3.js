var words = ["Planet", "Worm", "Flower", "Computer"];           
function pickRandomWord(array) {
    return array[Math.floor(Math.random() * array.length)];
}
console.log(pickRandomWord(words));
 