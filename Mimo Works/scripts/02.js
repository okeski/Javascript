const item = document.querySelector('div');
function changeColor() {
  item.classList.toggle('pink');
  item.removeEventListener('click', changeColor);   
}
/*item.ondblclick = changeColor; */
item.addEventListener('click', changeColor)


const textArea = document.querySelector('textarea');
function changeOnScroll() {
  textArea.style.backgroundColor = 'red';
}
textArea.addEventListener("click", changeColor);