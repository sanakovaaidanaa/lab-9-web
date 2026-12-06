const button = document.querySelector("#toggle");
const example = document.querySelector("#example");
const hint = example.textContent;
const solution = "Мысал: бет /help.html мекенжайында тұр. "
  + "/hep.html деп жазсаңыз, сервер 404 қайтарады.";
let isShown = false;

button.addEventListener("click", () => {
  isShown = !isShown;
  example.textContent = isShown ? solution : hint;
  button.textContent = isShown ? "Мысалды жабу" : "Мысалды көрсету";
});
