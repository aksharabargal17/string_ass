const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    let result = "";

    for (let i = 0; i < str.length; i++) {

        let ch = str[i];

        if (
            (ch >= 'A' && ch <= 'Z') ||
            (ch >= 'a' && ch <= 'z') ||
            (ch >= '0' && ch <= '9')
        ) {
            result += ch;
        }
    }

    console.log("Updated string:", result);

    rl.close();
});