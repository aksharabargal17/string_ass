
// Get input and result elements
let input = document.getElementById("inputString");
let result = document.getElementById("result");


// 1. Count Vowels
function checkVowels() {
    let str = input.value;
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch === 'a' || ch === 'e' || ch === 'i' ||
            ch === 'o' || ch === 'u') {
            count++;
        }
    }

    result.innerHTML = "Number of vowels: " + count;
}


// 2. Count Consonants
function checkConsonants() {
    let str = input.value;
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch >= 'a' && ch <= 'z' &&
            !(ch === 'a' || ch === 'e' || ch === 'i' ||
              ch === 'o' || ch === 'u')) {
            count++;
        }
    }

    result.innerHTML = "Number of consonants: " + count;
}


// 3. Count Spaces
function countSpaces() {
    let str = input.value;
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            count++;
        }
    }

    result.innerHTML = "Number of spaces: " + count;
}


// 4. Count New Lines
function countNewLines() {
    let str = input.value;
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === "\n") {
            count++;
        }
    }

    result.innerHTML = "Number of new lines: " + count;
}


// 5. Convert to Lowercase
function convertToLowerCase() {
    let str = input.value;

    result.innerHTML = str.toLowerCase();
}


// 6. Capitalize First Letter
function capitalize() {
    let str = input.value;

    if (str.length === 0) {
        result.innerHTML = "Please enter a string";
        return;
    }

    let updated = str[0].toUpperCase() + str.slice(1).toLowerCase();

    result.innerHTML = updated;
}


// 7. Title Case
function titleCase() {
    let str = input.value;
    let words = str.split(" ");
    let updated = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
            updated += words[i][0].toUpperCase() +
                       words[i].slice(1).toLowerCase();
        }

        updated += " ";
    }

    result.innerHTML = updated.trim();
}


// 8. Check Palindrome
function checkPalindrome() {
    let str = input.value;
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    if (str === reverse) {
        result.innerHTML = "String is a Palindrome";
    } else {
        result.innerHTML = "String is not a Palindrome";
    }
}


// 9. Extract First Word
function extractFirstWord() {
    let str = input.value.trim();

    if (str.length === 0) {
        result.innerHTML = "Please enter a string";
        return;
    }

    let words = str.split(/\s+/);

    result.innerHTML = "First word: " + words[0];
}


// 10. Replace Spaces with Hyphens
function replaceSpaces() {
    let str = input.value;
    let updated = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            updated += "-";
        } else {
            updated += str[i];
        }
    }

    result.innerHTML = updated;
}


// 11. Reverse Characters
function reverseString() {
    let str = input.value;
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    result.innerHTML = reverse;
}


// 12. Sort Words Alphabetically
function sortWords() {
    let str = input.value.trim();

    if (str.length === 0) {
        result.innerHTML = "Please enter a string";
        return;
    }

    let words = str.split(/\s+/);

    words.sort();

    result.innerHTML = words.join(" ");
}
