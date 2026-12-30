const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    let result = "";

    if (str.length > 0) {
        result = str[0].toUpperCase() + str.slice(1).toLowerCase();
    }

    console.log("Capitalized string:", result);

    rl.close();
});