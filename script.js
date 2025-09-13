const btn = document.getElementById("btn");
const mode = document.querySelector(".container");

btn.addEventListener("click", ()=>{
mode.classList.toggle("dark-theme");
btn.classList.toggle("dark-theme");
});

//other code with function( this option is better  )

// const btn = document.getElementById("btn");
// const mode = document.querySelector(".container");

// function toggleTheme() {
//     mode.classList.toggle("dark-theme");
//     btn.classList.toggle("dark-theme");
// }

// btn.addEventListener("click", toggleTheme);