# Array, object och JSON
I det här avsnittet har jag testat array, object och JSON i webbläsarens konsol.

## Array
- En array är en lista i ordning, markeras med [ ] och platsnummer börjar på 0.

- Kodexempel:
```js
// Skapa en array med fyra personer
let personer = ["Anna", "Bella", "Cissi", "Denise"];

// Hämta en person med platsnummer (index). Räkningen börjar på 0!
personer[0];        // "Anna"
personer[1];        // "Bella"

// Hur många finns i listan?
personer.length;    // 4

// Lägg till en person sist i listan
personer.push("Ella");
personer;           // ["Anna", "Bella", "Cissi", "Denise", "Ella"]

// Platsnummer som inte finns
personer[10];       // undefined = det finns inget här
```
- Först blev jag lite förvirrad av att den första personen i listan har nummer 0 och inte 1. Det blev lättare när jag tänkte att numret visar hur många steg från början man står. Anna står först, alltså 0 steg från början, och Bella står ett steg från början, alltså 1.

## Object
- Ett object är fakta om en sak, samlade. Använder { } och innehåller nyckel och värde.

- Kodexempel:
```js
// Skapa ett object med nyckel–värde-par
let person = { namn: "Anna", alder: 25, stad: "Eskilstuna" };

// Hämta ett värde med nyckelns namn
person.namn;            // "Anna"
person.alder;           // 25

// Lägg till ett nytt nyckel–värde-par
person.yrke = "student";
person;                 // {namn: "Anna", alder: 25, stad: "Eskilstuna", yrke: "student"}
```

## JSON
- JSON är ett object som text, används för att skicka och spara.

- Kodexempel:
```js
// Object → JSON-text (för att skicka eller spara)
let text = JSON.stringify(person);
text;                   // '{"namn":"Anna","alder":25,"stad":"Eskilstuna","yrke":"student"}'

// Det går inte att hämta värden ur texten, den är bara tecken
text.namn;              // undefined

// JSON-text → object igen
let tillbaka = JSON.parse(text);
tillbaka.namn;          // "Anna"
```

## Likheter och skillnader

|  | Array | Object | JSON |
| --- | --- | --- | --- |
| Tecken | [] | {} | '' |
| Hämta ett värde med | [0] | .person | text |
| Används till | lista | fakta | kopia, för att spara och skicka |

[Tillbaka till huvud-README](../README.md)
