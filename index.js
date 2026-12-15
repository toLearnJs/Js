const resultElement = document.getElementById("result");
resultElement.textContent="Hello!";
let count = 0;
const button = document.getElementById("changeBtn");
button.addEventListener("click", function() {
  count++;
  if (count===10) {
    resultElement.style.color="green";
    resultElement.textContent="Win!"+count+"."}
  else {
    resultElement.textContent=count}
});
const rButton = document.getElementById("resetBtn");
rbutton.addEventListener("click", function() {
  count = 0;
  resultElement.textContent="Hello!"+ 0 + ".";
  resultElement.style.color="black";
});
