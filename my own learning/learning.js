window.onload=function() {
    alert('hiiiiii');
};
const darkBtn= document.querySelector('#darkBtn');

darkBtn.onclick = () => {
    document.body.classList.toggle('darkmode');
};

//greet me
const greetBtn= document.querySelector('#greetBtn');

greetBtn.onclick= () =>{
    alert('hello');
};

const countEl = document.querySelector("#count");
const minusBtn = document.querySelector("#minus");
const plushBtn = document.querySelector("#plus");
const resetBtn = document.querySelector("#reset");

let count = 0;
function show() {countEl.textContent = count;}

minusBtn.addEventListener("click", ()=> {count--; show(); });
plushBtn.addEventListener("click", ()=> {count++; show(); });
resetBtn.addEventListener("click", ()=> {count = 0; show(); });