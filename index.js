const resultElement = document.getElementById("result");
resultElement.textContent="Hello!";
let count = 0;
const button = document.getElementById("changeBtn");
button.addEventListener("click", function() {
  if (count===10) {
    resultElement.textContent="Win!"}
  else {
    count++;
    resultElement.textContent=count}
});

