const title = document.querySelector("#title");
title.textContent = "welcome!";
title.Style.color = "purple";
title.style.backgroundColor = "white";
title.classList.add("big");
title.classList.remove("big");
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> wedlcome";

const note = document.querySelector(".note");
const notes = document.querySelectorAll(".note");
const button = document.querySelector("#button");
button.addEventListener("click", function (){
    alert("you clicked me")
});