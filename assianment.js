window.onload = function() { 
alert("Hello, michael!");
};

const age = 17;
console.log(`i am $(age) years old`);

const isEven = (n) => n % 2 ===0;

console.log(isEven(6));
console.log(isEven(5));

const changeBtn = document.querySelector('#changeBtn');

changeBtn.onclick = () => {
    document.body.style.backgroundColor = 'green';
};

const input = document.querySelector('input');
const greetBtn = document.querySelector('#greetBtn');

greetBtn.onclick =()=> {
    alert(`Hello, ${input.value}!`);
};

const darkBtn = document.querySelector('#darkBtn');

darkBtn.onclick = () => {
    document.body.classList.toggle('darkmode')
};