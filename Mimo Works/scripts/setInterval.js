 /*
 var counter = 1;
 var printMessage = function () {
    console.log("You have been starting your console for " + counter + " seconds");
    counter++;
  }
  setInterval(printMessage, 500); 

  let blinkerOn = false;
  const toggleBlinker = ()=>{
    if(blinkerOn){
      console.log('Blinker Off')
    } else {
      console.log('Bilnker on');
      blinkerOn = true;
    }
  };
  let intervalId = setInterval(toggleBlinker, 600); 

  let blinkerOn = false;
  let intervalId = setInterval(()=>{
    if(blinkerOn){
      console.log('Blinker Off')
    } else {
      console.log('Bilnker on');
      blinkerOn = true;
    }
  }, 600);
  setTimeout(()=>{
    clearInterval(intervalId);
    console.log('STOPPED!')
  }, 3000)    */

  let countdown = 3;
  const intervalId = setInterval(()=>{
    if(countdown > 0){
      console.log(countdown)
    }
    countdown--;
    if(countdown < 0){
      clearInterval(intervalId);
      console.log("GO!")
    }
  }, 1000)
  