const nam= " Chidinma Okafor "
console.log(nam.trim())
// Chidima Okafor

const word="javascript";
console.log(word.toUpperCase());
console.log(word.length)

const city="lagos";
console.log(city.charAt(0));
console.log(city.at(-1));

const sentence= "Welcome to TechCrush";
console.log(sentence.includes("Tech"));

const file="resume.pdf";
console.log(file.endsWith(".pdf"));
console.log(file.startsWith(".cv"));

const phrase="i love coding";
console.log(phrase.indexOf("love"));

console.log("ha".repeat(3));

const text="javaScript";
console.log(text.slice(4));
console.log(text.substring(0, 4));

//A9
const email = " Esther.Ogbu@Gmail.COM ";

const cleanEmail = email.trim().toLowerCase();

console.log(cleanEmail);
//A10
const fullName = "Ngozi Adaeze Bello";

const na = fullName.split(" ");

const username = nam[0].toLowerCase() + "_" + nam9[2].toLowerCase();

console.log(username);
//A11
const name = "Tunde Bakare";

const names = name.split(" ");

const initials = names[0][0] + names[1][0];

console.log(initials);
//A12

const msg = "i am a fronted developer";
console.log(msg.replace("fronted","frontend"));
//A13
const phone = "0810-345-9721";
console.log(phone.replaceAll("-", ""));
const acct = "0123456789";
//A14
const masked = 
acct.slice(-4).padStart(10, "*");
console.log(masked);
//15
const sentence1 = "Backend development is fun";
console.log(sentence.split("").length)
//A16
const wor = "hello";

const reversed = word.split("").reverse().join("");

console.log(reversed);
//A17
const lower = "nigeria";

const capitalised = lower[0].toUpperCase() + lower.slice(1);

console.log(capitalised);
//A18
const bio = "I am a software engineer who loves building products";

const shortBio = bio.slice(0, 20) + "...";

console.log(shortBio);
//A19
function isPalindrome(str) {
    const clean = str.toLowerCase().replaceAll(" ", "");

    return clean === clean.split("").reverse().join("");
}

console.log(isPalindrome("Level"));
console.log(isPalindrome("Nurses Run"));
console.log(isPalindrome("Lagos"));
//A20
function toTitleCase(str) {
    return str
        .split(" ")
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(toTitleCase("i love node and react"));
//A21
function countVowels(str) {
    const vowels = "aeiou";
    let count = 0;

    for (let letter of str.toLowerCase()) {
        if (vowels.includes(letter)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("TechCrush"));