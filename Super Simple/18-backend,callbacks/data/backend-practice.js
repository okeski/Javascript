const xhr = new XMLHttpRequest();
//waiting for the response//
xhr.addEventListener('load', ()=>{
  console.log(xhr.response);
})

//setting up the request//
xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();