// 1. find the elements
const countEl = document.querySelector("#count");
const plushBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");
// 2. keep track of the number
let count = 0;
// 3. Update the screen
function show() {countEl.textContent = count;}
// 4.React to clicks
plushBtn.addEventListener("click", () => { count++; show(); });
minusBtn.addEventListener("click", () => { count--; show(); });
resetBtn.addEventListener("click", () => { count = 0; show(); });