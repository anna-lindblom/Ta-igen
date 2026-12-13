# Knapp som byter färg
Här kommer ett exempel på en knapp som byter bakgrundsfärgen på rubriken. Det slumpas fram en ny färg varje gång du klickar på knappen.

## Länk till knappen
[Knappen som ändrar bakgrundsfärg på rubriken](https://anna-lindblom.github.io/Ta-igen/knapp-byter-farg/)

## Kodexempel script.js
```js
// Hämtar rubriken och knappen genom att leta efter deras id i HTML-koden.
// Variablerna sparar själva elementen så att vi kan använda dem i JavaScript.
const rubrik = document.getElementById("rubrik");
const knapp = document.getElementById("knapp");

// Skapar en lista med alla färger som kan slumpas fram.
const farger = ["beige", "pink", "#CC5500", "plum", "forestgreen"];

// Sparar numret på den senaste färgen.
// Börjar på -1 eftersom ingen färg har valts ännu.
let tidigareIndex = -1;

// Lägger till en händelse på knappen. Funktionen körs varje gång knappen klickas.
knapp.addEventListener("click", function () {
  let i;

  // Slumpar ett nummer inom listans längd.
  // Repetera slumptalet om det blir samma färg som förra gången.
  do {
    i = Math.floor(Math.random() * farger.length);
  } while (i === tidigareIndex);

  // Sparar det nya numret så att nästa klick kan undvika samma färg.
  tidigareIndex = i;

  // Hämtar färgen på det slumpade numret och ändrar rubrikens bakgrundsfärg.
  rubrik.style.backgroundColor = farger[i];

  // Skriver den nya färgen i webbläsarens konsol. Konsolen öppnas med F12.
  console.log("Ny färg: " + farger[i]);
});
```

## Vad är DOM?
DOM (Document Object Model) är webbläsarens kopia av sidan, den som visas på skärmen just nu. När jag klickar på knappen ändrar JavaScript i DOM:en, och färgen byts live. Ändringen sparas inte i HTML-filen. Laddar jag om sidan bygger webbläsaren upp en ny DOM från HTML-filen, och då är jag tillbaka på utgångsläget igen.

## Manipulering av DOM - konsoltest
<img src="dom-manipulering.png" alt="Manipulering av DOM i webbläsaren" width="500">

[Tillbaka till huvud-README](../README.md)
