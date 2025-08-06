//evento in line
const handleInlineEvent = function () {
  console.log("Evento Inline Attivato");
};

//evento associato allaproprieta del nodo
const secondBtn = document.getElementById("button2");
const secondBtn2 = document.getElementById("button22");
const buttonThird = document.getElementById("button3");
const handleSecondButton = function () {
  console.log("evetno scatenato");
};
const handleSecondButton2 = function () {
  console.log("evetno scatenato");
};
const handleSecondButton3 = function () {
  console.log("evetno scatenato");
};
secondBtn.onclick = handleSecondButton;
secondBtn2.onclick = handleSecondButton2;
buttonThird.onclick = handleSecondButton3;

window.onload = function () {
  console.log("Pagina Caricata");
};

//buttonThird.addEventListener("click", function () {
//console.log("evetno add event fatto");
//});
buttonThird.addEventListener("click", handleSecondButton3);
