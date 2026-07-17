//Concatenation and interpolation
var firstName = "John";
var lastName = "Doe";
var fullName = firstName + " " + lastName;
console.log(fullName); // John Doe

var age = 25;
var message = "My name is " + fullName + " and I am " + age + " years old.";// Concatenation using the + operator to combine strings and variables.
var message1 = `My name is ${fullName} and I am ${age} years old.`; // Interpolation using template literals (backticks) and ${} to embed variables directly within the string.
console.log(message); // My name is John Doe and I am 25 years old.
console.log(message1); // My name is John Doe and I am 25 years old.