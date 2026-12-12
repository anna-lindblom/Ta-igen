// 1. Hitta elementen i DOM-trädet med hjälp av deras id
const rubrik = document.getElementById("rubrik");
const knapp = document.getElementById("knapp");

// 2. Säg vad som ska hända vid klick
// En lista med färger att slumpa mellan
const farger = ["beige", "pink", "#CC5500", "plum", "forestgreen"];
let tidigareIndex = -1;

knapp.addEventListener("click", function () {
  let i;
  do {
    i = Math.floor(Math.random() * farger.length);  // slumpa ett platsnummer
  } while (i === tidigareIndex);                   // välj inte samma färg två gånger i rad

  tidigareIndex = i;
  rubrik.style.backgroundColor = farger[i];             // välj färgen på den platsen
  console.log("Ny färg: " + farger[i]);                 // syns i konsolen (F12)
});