var counter = 1;
var printMessage = function () {
    console.log("You have been starting your console for " + counter + " seconds");
    counter++;
}
var intervalid = setInterval(printMessage, 5000);
 

