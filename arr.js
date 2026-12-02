let arr0Fruits = ["Mango" , "Banana" , "Orange"]
console.log(arr0Fruits[1])
console.log(arr0Fruits.length)
console.log(arr0Fruits.push("Apple"))
console.log(arr0Fruits)
console.log(arr0Fruits.pop())
console.log(arr0Fruits.includes("Banana"))
console.log(arr0Fruits)

/*
//objects
let student = {
    name: "Ada",
    age: 21,
    isEnrolled: true,
    courses:["HTML", "CSS", "JS"] 
};
console.log(student.name)
console.log(student.age = 22)
*/
// CLASSWORK
//create a array that holds a shopping list
// create an object for a staff in NIIT
let ShoppingList = ["Milk", "Egg", "Bread", "Sugar"]
console.log(ShoppingList)
console.log(ShoppingList[1])
console.log(ShoppingList.push("Oats"))
console.log(ShoppingList)
console.log(ShoppingList.pop())
console.log(ShoppingList.includes("Banana"))
console.log(ShoppingList)

let staff = {
    name: "juwon",
    age: 21,
    isEnrolled: true,
    courses:["HTML", "CSS", "JS", "REACT", "LOGIC"] 
};
//OPERATORS
let hasID = false
let hasTicket = false
if(hasID && hasTicket){
    console.log("complete entry")
}else if(hasID || hasTicket){
    console.log("Complete entry")
}else{
console.log(hasID && hasTicket)
}
console.log(!hasTicket)
console.log(!hasID)

let score = 75;

if (score >= 70){
    console.log("Grade A");
} else if (score >= 50){
    console.log("Grade B");
} else {
    console.log("Try again");
}
// prints: Grade A