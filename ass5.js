const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a sentence: ", function(str) {

    let words = str.split(" ");

    console.log("Array of words:", words);

    rl.close();
});