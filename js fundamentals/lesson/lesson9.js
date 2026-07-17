//loop
//loops are used to repeat a block of code multiple times until a certain condition is met. In JavaScript, we have several types of loops, including for loops, while loops, and do-while loops. Loops are essential for performing repetitive tasks and iterating over data structures like arrays and objects.
// for (statement1; statement2; statement3) {
    
// }
console.log('Loop without Concatination');

for (let i =0 ; i<5; i++){
    console.log('name');
}

console.log('Loop with Concatination');
for (let i =0 ; i<5; i++){
    console.log('name' + i);
}


// for of loop
var names = ["john", "doe", "smith"];
for (let name of names){
    console.log(name);
}

//break and continue
for (let i =0 ; i<5; i++){
    if(i === 2){
        break;
    }
    console.log(i);
}
//loop break
var names = ["john", "Ajith", "doe", "smith"];
for (let name of names){
     if(name === "doe"){
        break;
    }
    console.log(name);
    
}

//Es6 Syntax for each loop arrow function

//array.forEach(function(item, index) {
    // code
//});

var cars = ["BMW", "Audi", "Mercedes"];
cars.forEach(car => {
    console.log(car)
})