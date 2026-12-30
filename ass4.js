const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(str) {

    let newStr = "";

    for (let i = 0; i < str.length; i++) {

        if (str[i] === " ") {
            newStr += "-";
        } 
        else {
            newStr += str[i];
        }
    }

    console.log("Updated string:", newStr);

    rl.close();
});