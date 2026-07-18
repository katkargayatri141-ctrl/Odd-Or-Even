let number1 = 5;
let number2 = 10;
let message1 = "";
let message2 = "";

if (number1 % 2 === 0) {
    message1 = "The number " + number1 + " is even.";
} else {
    message1 = "The number " + number1 + " is odd.";
}

if (number2 % 2 === 0) {
    message2 = "The number " + number2 + " is even.";
} else {
    message2 = "The number " + number2 + " is odd.";
}

console.log(message1);
console.log(message2);