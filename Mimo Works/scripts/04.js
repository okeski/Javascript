function displayMessage() {
  document.getElementById('message').innerHTML = 'Reaper!';
}

document.getElementById('rip').addEventListener('touchstart', displayMessage)