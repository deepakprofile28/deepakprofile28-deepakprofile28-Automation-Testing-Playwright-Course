//objects in JavaScript are collections of key-value pairs, where each key is a string (or symbol) and each value can be of any data type, including other objects. Objects are used to store and organize data in a structured way, allowing you to represent real-world entities and their properties. You can create objects using object literals, constructors, or classes, and you can access and manipulate their properties using dot notation or bracket notation.
var Person = {
    name :"john",
    age : 30,
    city :"neywork"
}
console.log(Person);

var Person = {
    name :"john",
    age : 30,
    city :"neywork"
}
console.log(Person.name);
var Person = {
    name :"john",
    age : 30,
    city :"neywork"
}
//Replace
console.log(Person.name="Ajith");
//Add
console.log(Person.Addess="Adhinagar");

console.log(Person);


//Delete

delete Person.age 
console.log(Person);



//DOTNOTATION
Person.name = "Jack";
//Bracket Notation
Person['lastname'] = "Smith";
console.log(`${Person.name} ${Person.lastname}`)




var Person = {
    name :"john",
    age : 30,
    city :"neywork"
}
console.log(Person);
console.log(Object.keys(Person));
console.log(Object.values(Person));