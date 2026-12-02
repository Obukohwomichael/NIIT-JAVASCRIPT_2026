const countEl = document.querySelector("#count")
const plushBtn= document.querySelector("#plus")
const minusBtn = document.querySelector("#minus")
const resetBtn = document.querySelector("#reset")

let count = "0";

function show () {countEl.textContent = count;}

plushBtn.addEventListener("click", () => { count++; show(); });
minusBtn.addEventListener("click", () => { count--; show(); });
resetBtn.addEventListener("click", () => { count = 0; show(); });

// s.includes("love");
// console.log(includes);

// s.includes("")

let fullName="Obukohwo Michael OgheneBrorhie"
let firstName=fullName.slice(0,8);
let lastName=fullName.slice(-13)
let middleAndLastName=fullName.slice(9);
let middleName = fullName.substring(9, 16);
console.log(firstName);
console.log(lastName);
console.log(middleAndLastName);
let article = "Esther is a woman, Esther loves reading , Esther can teach"
let replacing = article.replace("Esther", "She")
let replacingALL = article.replaceAll("Esther","She")
let cutString = article.slice(20)
let replaceSome = cutString.replaceAll("Esther", "She")
console.log(replaceSome)
console.log(replacing)
console.log(replacingALL)

let christmasCheer ="Ho"
let repeatCheer= christmasCheer.repeat() 
console.log(repeatCheer)