const resultElement = document.getElementById("result");
resultElement.textContent="Hello!";
let count = 0;
const button = document.getElementById("changeBtn");
button.addEventListener("click", function() {
  count++
  resultElement.textContent=count});

