function fifthLetter (name) {
    if (name.length < 5) {
        return;
    }
    return "The Fifth letter of your name is " + name[4] + ".";
}
console.log(fifthLetter("Nicholas"));
