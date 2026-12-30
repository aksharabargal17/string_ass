const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    rl.question("Enter a character to search: ", function(ch) {

        let count = 0;

        for (let i = 0; i < str.length; i++) {

            if (str[i] === ch) {
                count++;
            }
        }

        console.log("Occurrences of", ch, ":", count);

        rl.close();
    });
});