var dog = {
    name: "pancake",
    legs: 4,
    isAwsome: true
};
dog.age = 6;

dog.bark = function () {
    console.log("Woof woof! My name is " + this.name + "!")
};
dog.bark();
