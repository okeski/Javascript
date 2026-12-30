var input = "javascript is awsome";
var output = "";
for(var i = 0; i < input.length; i=i+1){
    var letter = input[i];
    if (letter === "a") {output += "4"}
    else if (letter === "e") {output += "3"}
    else if (letter === "i") {output += "1"}
    else if (letter === "o") {output += "0"}
    else {output += letter;}
}
console.log(output); 