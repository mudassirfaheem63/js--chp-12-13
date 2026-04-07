const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";

let checker = prompt("Enter a single character to check:");

if (checker.length !== 1) {
    document.write("Please enter exactly ONE character.<br>");
}
else if (numbers.includes(checker)) {
    document.write("You have entered a number<br>");
}
else if (upperCase.includes(checker)) {
    document.write("You have entered an upper case letter<br>");
}
else if (lowerCase.includes(checker)) {
    document.write("You have entered a lower case letter<br>");
}
else {
    document.write("You have entered an invalid character<br>");
}

var smallNum = +prompt("Enter a small number:");
var largeNum = +prompt("Enter a large number:");

if (smallNum > largeNum) {
    document.write("The small number is greater than the large number.<br>");
}
else {
    document.write("The large number is greater than the small number.<br>");
}

var num = +prompt("Enter a number:");

if (num >= 1) {
    document.write("The number is positive.<br>");
} else if (num === 0) {
    document.write("The number is zero.<br>");
} else {
    document.write("The number is negative.<br>");
}

var vowel = prompt("Enter a single character to check if it's a vowel:");
var vowels = "AEIOUaeiou";

if (vowel.length !== 1) {
    document.write("Please enter exactly ONE character.<br>");
}
else if (vowels.includes(vowel)) {
    document.write("You have entered a vowel.<br>");
}
else {
    document.write("You have entered a consonant.<br>");
}

var password = prompt("Enter your password:");
var correctPassword = "password123";

if (password === correctPassword) {
    document.write("Correct! The password you entered matches the original password.<br>");
}
else {
    document.write("Incorrect password.<br>");
}

var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

var enteredHour = +prompt("Enter the current hour:");
if (enteredHour >= 0 && enteredHour < 18) {
    document.write('Good day<br>');
} else {
    document.write("Good evening<br>");
}