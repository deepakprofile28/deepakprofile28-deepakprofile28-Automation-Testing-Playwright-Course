//Task 1 – Variables
//English

//Create two variables in JavaScript:

//Create a variable called name and store your name.
//Create a variable called experience and store your years of experience (number).
//Print both variables using console.log().

var name ="Deepak";
var experience =5;
console.log(name + " "+ "Your Experience is :"+ " " + experience +""+ "Years");

// Task 2 – Data Types

// Create the following variables:

// name → String value
// age → Number value
// isTester → Boolean value

// Print the data type of each variable using JavaScript.
var name = "Deepak";
var age = 30;
var isTester = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isTester);


// Task 3 – If / Else
// English

// Create a variable:

// var score = 75;

// Check the score using if...else:

// If score is greater than or equal to 50, print "Pass".
// Otherwise, print "Fail".

var score =75;

if(score >= 50){
    console.log("pass")
}
 else{
if(score < 50){
    console.log("fail")

}
   }


//    Task 4 – For Loop
// English

// Using a for loop, print numbers from 1 to 5.
var i=1
for(i=1;i<=5;i++){
    console.log(i)
}

// Task 5 – Array & Loop
// English

// Create an array:

// const fruits = ["Apple", "Mango", "Orange"];

// Using a for loop, print all fruits one by one.
const fruits = ["Apple", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
        console.log(fruits[i])
}
    


// Task 6 – Function
// English

// Create a function named greet.

// When the function is called, it should print:

// Hello Deepak

// Then call the function.

function greet(){
 console.log("Hello Deepak")  
}
greet()

// Task 7 – Function with Parameters
// English

// Create a function named greetUser that accepts a parameter called name.

 function greetUser(name) {
    console.log("Hello " + name);
}

greetUser("Deepak");
greetUser("Nelson");

// Task 8 – Return Keyword
// English

// Create a function called add.

// It should:

// Accept two parameters: a and b
// Return the sum of a + b
// Store the returned value in a variable called result
// Print result

function add(a , b){
    return a+b
}
console.log(add(10 , 7))