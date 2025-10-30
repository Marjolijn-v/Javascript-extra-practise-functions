// -------------------------------  LEVEL 1


/* Opdracht 1 */
// Schrijf een functie die een cijfer verwacht en teruggeeft of het cijfer groter is dan nul
// ---- Verwachte uitkomsten:
// -3 geeft false
// 0 geeft false
// 300 geeft true

function biggerThan(a) {
    return a > 0;
}

console.log(biggerThan(-3));


/* Opdracht 2 */
// Schrijf een functie die twee getallen verwacht en teruggeeft of ze, opgetelt, gróter zijn dan 100.
// ---- Verwachte uitkomsten:
// 1 en 23 geeft false
// 8 en 92 geeft false
// 89 en 14 geeft true

function addUp(a, b) {
    return (a + b) > 100;
}

const outcome = addUp(89, 23);
console.log(outcome);



/* Opdracht 3 */
// Schrijf een functie die een zin verwacht en de eerste letter uit de zin omzet naar een hoofdletter.
// ---- Verwachte uitkomsten:
// "de kat krabt de krullen van de trap" geeft "De kat krabt de krullen van de trap"
// "programmeren is super leuk!" geeft "Programmeren is super leuk!"

function startCapital(sentence) {
    const firstLetter = sentence[0];
    const rest = sentence.slice(1);
    return firstLetter.toUpperCase() + rest;
}

const result = startCapital("de kat krabt de krullen van de trap");
console.log(result);

/* Opdracht 4 */
// Schrijf een functie die een argument verwacht en het datatype teruggeeft (boolean, object, undefined, number, string,function)
// Tip: gebruik typeof (https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
// { name: 1 } geeft object
// undefined geeft undefined
// "Hallo" geeft string
// [1, 2, 3] geeft object (ja echt!)

function dataType(data) {
    return typeof data;
}

const dataType1 = dataType({ name: 1 });
const dataType2 = dataType(undefined);
const dataType3 = dataType("Hallo");
const dataType4 = dataType([1, 2, 3]);

console.log(dataType1, dataType2, dataType3, dataType4);




/* Opdracht 5 */
// Schrijf een functie die een array van strings verwacht. Hoe lang die array is weet je niet van tevoren - het zouden zomaar 100 entries kunnen zijn.
// De functie geeft alle strings aan elkaar geplakt terug. Je mag hier géén array- of string methoden voor gebruiken zoals .concat()
// ---- Verwachte uitkomsten:
// ["abra", "cadabra"] geeft "abracadabra"
// ["a", "b", "c", "d", "e"] geeft "abcde"

function allStrings(stringArray) {
    let result = "";

    for (let i = 0; i < stringArray.length; i++) {
        result = result + stringArray[i];
    }
    return result;
}

console.log(allStrings(["abra", "cadabra"]));
console.log(allStrings(["a", "b", "c", "d", "e"]));

/* Opdracht 6 */
// Schrijf een functie die een zin verwacht en het langste woord uit die zin teruggeeft. Als er meerdere woorden het langst zijn, wordt het laatste langste woord terug gegeven.
// ---- Verwachte uitkomsten:
// "Frontend web development" geeft "development"
// "De eindopdracht telt voor 30 ECTS" geeft "eindopdracht"
// "Een API staat voor Application Programming Interface. Met deze technologie zul je vaak gaan werken." geeft "technologie"

// maak van de zin een array
// ga alle woorden uit de array bij langs
// check bij ieder woord of het langer is dan het vorige woord
// return het langste woord

function longestWord(sentence) {
    let words = "";
    const makeArray = sentence.split(" ");


    for (let i = 0; i < makeArray.length; i++) {
        const longWord = makeArray[i];

        if (longWord.length >= words.length) {
            words = longWord;
        }
    }
    return words;
}

console.log(longestWord("Frontend web development"));
console.log(longestWord("De eindopdracht telt voor 30 ECTS"));
console.log(longestWord("Een API staat voor Application Programming Interface. Met deze technologie zul je vaak gaan werken."));

// -------------------------------  LEVEL 2

/* Opdracht 6 */
// 6a. Schrijf een functie die een woord verwacht en dit omgedraait teruggeeft. Je kunt dit zowel handmatig
// als met ingebouwde methoden doen, de keus is aan jou.
// ---- Verwachte uitkomsten:
// "koekje" geeft "ejkeok"
// "vrienden" geeft "nedneirv"

// maak van het woord een array met losse letters
// draai de volgorde van de array om
// plak alle losse letters uit de array weer aan elkaar vast

// function reversedWords(word) {
//     const letterArray = word.split("");
//     const reversedArray = letterArray.reverse();
//     const joinLetters = reversedArray.join("");
//
//     return joinLetters;
// }
//
// console.log(reversedWords("koekje"));
// console.log(reversedWords("vrienden"));


// 6b. Schrijf een functie die een woord verwacht checkt of dit woord een palindroom is. Een palindroom is een
// spiegelwoord: het is hetzelfde zowel vooruit als achterstevoren. Als dit zo is, geeft de functie true terug,
// zo niet, dan false.
// ---- Verwachte uitkomsten:
// "lepel" geeft true
// "madam" geeft true
// "vrienden" geeft false

// sla een woord op
// draai dit woord om
// check of het omgedraaide woord hetzelfde is als het opgeslagen woord
// zo ja: true, zo niet: false

function isWordPalindrome(word) {
    const makeLetterArray = word.split("");
    const reverseLetters = makeLetterArray.reverse();
    const reversedWord = reverseLetters.join("");

    if (word === reversedWord) {
        return "true";
    } else {
        return "false";
    }

}

console.log(isWordPalindrome("lepel"));
console.log(isWordPalindrome("madam"));
console.log(isWordPalindrome("vrienden"));


/* Opdracht 7 */
// Schrijf een functie die een string en een letter verwacht. De functie telt hoe vaak die letter voorkomt in
// de string en geeft dit terug. Je mag hiervoor géén string- of array-methoden gebruiken.
// ---- Verwachte uitkomsten:
// "Hans en marietje lopen naar de supermarkt" en "e" geeft 6
// "Hans is zijn mondkapje vergeten" en "a" geeft 2

function numberOfLetters(sentence,letter) {
    let allSameLetters = 0;

    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === letter) {
            allSameLetters = allSameLetters + 1;
        }
    }
    return allSameLetters;
}

console.log(numberOfLetters("Hans en marietje lopen naar de supermarkt","e"));
console.log(numberOfLetters("Hans is zijn mondkapje vergeten","a"));


/* Opdracht 8 */
// Schrijf een functie die bij iedere aanroep een random string id genereert van 8 tekens. Er mag gebruik gemaakt worden van de volgende karakters:
// "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
// ---- Verwachte (mogelijke) uitkomsten:
// iizdX7Ax
// gajxBhGs




// ------------------------------- LEVEL 3 (optionele bonusopdrachten)

/* Opdracht 9 */
// Schrijf een functie genaamd lastEntry die de laatste entry van een array teruggeeft.
// Let op: Als er een getal als tweede argument wordt meegegeven (de parameter n), worden de laatste n entries van de array teruggegeven.
// ---- Verwachte uitkomsten:
// lastEntry([3, 6, 9, 17, 4, 6, 25, 8]) geeft 8
// lastEntry([46, 65, 34, 204, 190, 89], 3) geeft [204, 190, 89]



/* Opdracht 10 */
// Schrijf een functie die geen parameters verwacht en de getallen 1 tot 100 print.
// Voor getallen die deelbaar zijn door 3 print je "Fizz" in plaats van het getal.
// Voor getallen die deelbaar zijn door 5 print je "Buzz" in plaats van het getal.
// Voor getallen die zowel deelbaar zijn door 3 als door 5, print je "FizzBuzz".
// ---- Verwachte uitkomst:
// 1
// 2
// Fizz
// 4
// Buzz
// Fizz
// 7
// 8
// Fizz
// Buzz
// 11
// Fizz
// 13
// 14
// FizzBuzz
// 16
// 17
// Fizz
// 19
// Buzz
// Fizz
// 22
// 23
// Fizz
// Buzz
// 26
// Fizz
// 28
// 29
// FizzBuzz
// etc.



/* Opdracht 11 */
// Schrijf een functie die een array van strings verwacht en een gezamelijke groet teruggeeft, ongeacht hoeveel items er in de array staan.
// ---- Verwachte uitkomsten:
// ["Nick", "Nova", "Mitchel", "Arjen"] geeft "Hoi Nick, Nova, Mitchel en Arjen!"
// ["Piet", "Henk"] geeft "Hoi Piet en Henk!"
// ["A", "B", "C", "D", "E", "F"] geeft "Hoi A, B, C, D, E en F!"

