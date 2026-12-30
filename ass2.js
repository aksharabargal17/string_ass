let str = prompt("Enter a string: ");
let reverse = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
}

if (str === reverse) {
    console.log("String is a Palindrome");
} else {
    console.log("String is not a Palindrome");
}