// methods and functions

//function is a block of code that performs a specific task and can be reused multiple times in a program. It can take input parameters, perform operations, and return a value. Functions are fundamental building blocks in programming and help in organizing code, improving readability, and promoting code reusability.
// 1.Regular function or declarative function
function AelloOne(){
    console.log("Hello EveryOne !👋");
}
AelloOne()
 

//2. return function
function HelloTwo(x,y){
    return x+y
}
console.log(HelloTwo(10,20))

//anoymous function using Var keyword Duplicate function name is possible in var keyword but not in function keyword
var HelloOne = function(){
        console.log("Hello EveryOne Say Hi !👋");

}
HelloOne()

//Es6 Arrow function syntax instead of function keyword
var EelloOne = () => {
    console.log("Hello EveryOne Say Hi !👋");
}
EelloOne()

//function with Arguments
function Hellofour(name , age  ,city){
    console.log(name + " "+" "+age + " "+city);
}
Hellofour("Alica Smith", 25 , "Newyork")

//no

function multiplybytwo(num)
{
    return num * 2
}
var myresult =  multiplybytwo(30)
console.log(myresult)

import {printage} from'../helper/printhelper.js'
printage(25)

