const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    if (str.length === 0) {
        console.log("String is empty");
    }
    else if (str[0] === str[str.length - 1]) {
        console.log("String starts and ends with the same character");
    }
    else {
        console.log("String starts and ends with different characters");
    }

    rl.close();
});