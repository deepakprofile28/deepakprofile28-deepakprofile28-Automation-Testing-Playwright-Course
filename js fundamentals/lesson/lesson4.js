

var Person = {
    name :"john",
    age : 30,
    city :"neywork",
    fruits : ["apple", "banana", "orange"]

}

//An Array in JavaScript is used to store multiple values in a single variable. 
var fruit = ["apple", "banana", "orange"];
console.log(fruit)
fruit[3]= "grapes"
console.log(fruit)
console.log(Person.fruits[1]);



//array method

//push() method is used to add an element at the end of the array
  fruit : ["apple", "banana", "orange"]
fruit.push("grapes");
console.log(fruit)

//pop() method is used to remove the last element from the array
  fruit : ["apple", "banana", "orange", "grapes"]
fruit.pop("grapes");
console.log(fruit)

//shift() method is used to remove the first element from the array
  fruit : ["apple", "banana", "orange", "grapes"]
fruit.shift("apple");
console.log(fruit)

//unshift() method is used to add an element at the beginning of the array
  fruit : ["apple", "banana", "orange", "grapes"]
fruit.unshift("mango");
console.log(fruit)

//indexOf() method is used to find the index of an element in the array
  fruit : ["apple", "banana", "orange", "grapes"]
var index = fruit.indexOf("orange");
console.log(index)

//length property is used to find the length of the array
  fruit : ["apple", "banana", "orange", "grapes"]
console.log(fruit.length)

//slice() method is used to extract a portion of the array
  fruit : ["apple", "banana", "orange", "grapes"]
var sliced = fruit.slice(1, 3);
console.log(sliced)

//splice() method is used to add or remove elements from the array
  fruit : ["apple", "banana", "orange", "grapes"]
fruit.splice(1, 2, "mango", "kiwi");
console.log(fruit)

//concat() method is used to merge two or more arrays
  fruit : ["apple", "banana", "orange", "grapes"]
var moreFruits = ["mango", "kiwi"];
var allFruits = fruit.concat(moreFruits);
console.log(allFruits)

//join() method is used to join all elements of the array into a string
var fruitString = fruit.join(", ");
console.log(fruitString)
