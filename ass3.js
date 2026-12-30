const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a sentence: ", function(str) {

    let firstWord = "";

    for (let i = 0; i < str.length; i++) {

        if (str[i] === " ") {
            break;
        }

        firstWord += str[i];
    }

    console.log("First word:", firstWord);

    rl.close();
});