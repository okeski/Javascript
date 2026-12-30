const img = document.querySelector('button');
function like(){
  document.querySelector('p').innerHTML = 'Liked!';
}

img.ondblclick = like;