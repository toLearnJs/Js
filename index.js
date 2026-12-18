
const resultElement = document.getElementById("result");
resultElement.textContent = "Эсептөөнү баштадык";

let count = 0;
button.disabled = false;
const targetInput = document.getElementById("targetInput");

const button = document.getElementById("changeBtn");

button.addEventListener("click", function() {
    
    resultElement.style.color = "black";
    if (targetInput.value === "") {
        resultElement.textContent = "Адегенде максаттуу санды жазыңыз";;
        button.disabled = true;
        return;
    }
    else {
        if (button.disabled === false) {
            count++;
        }
        else if (count === Number(targetInput.value)) {
            resultElement.style.color = "green";
            resultElement.textContent = "Жеңиш! " + count + ".";
            button.disabled = true;
        }
        else {
            resultElement.textContent = count;
        }
    }
});

const rButton = document.getElementById("resetBtn");

rButton.addEventListener("click", function() {
    count = 0;
    resultElement.textContent = "Эсептөөнү кайра баштадык";
    resultElement.style.color = "red";
    button.disabled = false;
});
