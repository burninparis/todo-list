const spisok = document.getElementById("spisok");
const userInput = document.getElementById("userInput");
const userSubmit = document.getElementById("userSubmit");
const eraseElem = document.getElementById("eraseElem");
const lightMode = document.getElementById("lightMode");


lightMode.addEventListener('click',function(){
    document.body.classList.toggle("dark-theme");
})

userSubmit.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = userInput.value;
    if (text === "") return;

    const newItem = document.createElement("li");
    newItem.textContent = text;

    // Двойной клик добавляет или убирает класс .selected
    newItem.addEventListener("click", function() {
        newItem.classList.toggle("selected");
    });

    spisok.appendChild(newItem);
    userInput.value = "";
});

// При клике на кнопку «Стереть» удаляем все выделенные пункты
eraseElem.addEventListener("click", function() {
    const selectedItems = document.querySelectorAll(".selected");

    selectedItems.forEach(function(item) {
        item.remove();
    });
});
