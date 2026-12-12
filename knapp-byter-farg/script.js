// 1. Hitta elementen i DOM-trädet med hjälp av deras id
const rubrik = document.getElementById("rubrik");
const knapp = document.getElementById("knapp");

// 2. Säg vad som ska hända vid klick
// En lista med färger att slumpa mellan
const farger = ["lightgreen", "pink", "gold", "fuchsia", "mustard yellow"];

knapp.addEventListener("click", function () {
  rubrik.style.backgroundColor = "lightblue";
});