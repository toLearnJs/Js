const resultElement = document.getElementById("result");
resultElement.textContent="Эсептоону баштадык";
let count = 0;
const targetInput = document.getElementById("targetInput");

const button = document.getElementById("changeBtn");
button.addEventListener("click", function() {
  count++;
  if (count===Number(targetInput.value) {
    resultElement.style.color="green";
    resultElement.textContent="Жениш!"+count+"."}
  
  else {
    resultElement.textContent=count}
});
const rButton = document.getElementById("resetBtn");
rButton.addEventListener("click", function() {
  count = 0;
  resultElement.textContent="Эсептоону кайра баштадык";
  resultElement.style.color="red";
});
