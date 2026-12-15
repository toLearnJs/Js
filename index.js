const resultElement = document.getElementById("result");
resultElement.textContent="Hello!";
let count = 0;
const button = document.getElementById("changeBtn");
button.addEventListener("click", function() {
  count++;
  if (count===10) {
    resultElement.textContent="Win!"+count+".";
    count=0}
  else {
    resultElement.textContent=count}
});

