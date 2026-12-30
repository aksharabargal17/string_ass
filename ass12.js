const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    let result = str.toLowerCase();

    console.log("Lowercase string:", result);

    rl.close();
});