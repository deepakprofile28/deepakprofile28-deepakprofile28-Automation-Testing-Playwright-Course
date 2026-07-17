//conditional statement
//conditional statements are used to perform different actions based on different conditions. In JavaScript, we have several types of conditional statements, including if, else if, and else statements. These statements allow us to execute specific blocks of code depending on whether a condition is true or false.
// if (condition) {
//     // code to be executed if the condition is true
// }else
// {
//     // code to be executed if the condition is false
// }
// If Hour is between 6am and 12pm : Good Morning
// If Hour is between 12pm and 6pm : Good Afternoon
// Otherwise : Good Evening

var hour =10;

if(hour >=6 && hour < 12){
    console.log('Good Morning');
}
else if (hour >=12 && hour < 18){
    console.log('Good Afternoon');
}
else{
    console.log('Good Evening');
}

var agemorethaneightiteen = true;
var citizen = true;

if (agemorethaneightiteen && citizen){
console.log('the person is eligible to vote ');
} else {
    console.log('the person is not eligible to vote ');
}