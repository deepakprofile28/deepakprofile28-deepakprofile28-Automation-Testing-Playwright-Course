//logical Operators
// && - AND operator
var a = 5 > 3 && 5 < 10;
console.log(a); // true
//Logical AND operator returns true if both conditions are true, otherwise it returns false. In this case, both conditions (5 > 3 and 5 < 10) are true, so the result is true.
console.log(true && true); //true
console.log( true && false); //true

var agemorethaneightiteen = true;
var citizen = false;

var eligible = agemorethaneightiteen && citizen;

console.log('the person is eligible to vote: ' + eligible);


// || - OR operator
var a = 5 > 3 || 5 < 10;
console.log(a); // true
var agemorethaneightiteen = false;
var citizen = true;

var eligible = agemorethaneightiteen || citizen;

console.log('the person is eligible to vote: ' + eligible);




// ! - NOT operator
var a = !(5 > 3);
console.log(a); // false
//The NOT operator returns the opposite of the condition. In this case, 5 > 3 is true, so !true becomes false.
console.log(6!==10)
console.log(6!==6)