const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a sentence: ", function(str) {

    let words = str.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {

        let word = words[i];

        let newWord = word[0].toUpperCase() + word.slice(1);

        result += newWord + " ";
    }

    console.log("Updated string:", result.trim());

    rl.close();
});