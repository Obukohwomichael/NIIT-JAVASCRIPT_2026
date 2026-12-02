function doHomework(subject, whenDone) {
    console.log(`Doing ${subject} homework...`);
    whenDone();         // call it back
}

function celebrate() {
    console.log("Done! Time to play.");
}

doHomework("maths", celebrate);  // no () on celebrate

// Or write the callback right there:
doHomework("English", () => console.log("Yay!"));

// A function that takes a function  = higher-order
 function calculate(a, b, c,operation) {
 return operation(a, b , c);
}

console.log(calculate(5, 3 , 2 , (x, y, z) => x + y - z));
console.log(calculate(5, 3, 2 , (x, y, z,) => x / y * z));
console.log(calculate(5, 3, 2 , (x, y, z,) => x * y % z));

// this is for letter
function appendName(name, append){
return append (name)
}
console.log(appendName("Esther", () => "NIIT IKD"+"Esther"))
console.log(appendName("Titi", () => "NIIT ikj"+"titi"))
console.log(appendName("bolu", () => "NIIT Ajah"+"Sunday"))



//higher order array methods
const products = [
    { name: "Rice", price: 45000, inStock: true},
    {name: "Garri", price: 8000, inStock: true},
    {name: "Yam", price: 6500, inStock: true},
    {name: "Beans", price: 12000, inStock: false},
];
products.forEach(p => {
    console.log(p.name);
});

// Rice, Beans, Garri, Yam

// You also get the position (index):
products.forEach((p, i) => {
    console.log(`${i + 1}.${p.name}`);
});
// 1. Rice 2. Beans 3.Garri 4.Yam

products.forEach(p => {
    console.log(p.inStock === true);
});
//this print out individually
let arrOfNums = [1,2,3,4,5,6,7,8,9,10]
arrOfNums.forEach(num => {
//reason for this *2 is to times the number by 2
    console.log(num * 2);
});

//MAPS METHODS
const getAllNamesOfProducts = products.map(p => p.name) 
const getAllPricesOfProducts = products.map(p => {
    return p.price
})
console.log(getAllNamesOfProducts)
console.log(getAllPricesOfProducts)

const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)


//Classwork
const nam = ["Esther", "Blessing", "Steph", "Aanu"]
const append = nam.map(nam=> {
    return`NIIT IKD ${nam}`
})
console.log(append)
// console.log(appendName("Esther", () => "NIIT IKD"+"Esther"))
// console.log(appendName("Blessing", () => "NIIT IKD"+"Blessing"))
// console.log(appendName("Steph", () => "NIIT IKD"+"Steph"))
// console.log(appendName("Aanu", () => "NIIT IKD"+"Aanu"))

const places=[
    {city: "Lagos", Population: 230000},
    {city: "Abuja", Population: 100000},
    {city: "Abia", Population: 50000},
    {city: "Ibadan", Population: 12000}
]
const city = places.map(p => p.city)
console.log(city)

const Population = places.map(p => p.Population)
console.log(Population)

const appendCity = places.map(p=>{
    return`Nigeria ${p.city}`
})
console.log(appendCity)
//FILTER METHODS 
const inStockProducts = products.filter(p => p.inStock === true)
console.log(inStockProducts)

const populatedCity = places.filter((el)=>{
    return el.Population >= 200000
})
console.log(populatedCity)

const cheap = products.filter(p => p.price < 10000);
const available = products.filter(p => p.inStock);
const results = products.filter(p =>
    p.name.toLowerCase().includes(p.name.toLowerCase()),
);
console.log(available);
console.log(cheap);
console.log(results);

console.log("This is me testing git");