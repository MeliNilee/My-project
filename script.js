const sizeButton = document.getElementById("sizbutton");
let currentSize = 16;
sizeButton.addEventListener("click", () => {
  currentSize += 2;
  document.body.style.fontSize = currentSize + "px";
});

const themeButton = document.getElementById("temka");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

function changeBackground() {

  const colors = [
    "rgba(167, 57, 37, 1)",     
    "rgba(65, 125, 148, 1)",   
    "rgb(144, 238, 144)",   
    "rgb(255, 215, 0)",     
    "rgb(173, 216, 230)",   
   
  ];


  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  
  document.body.style.backgroundColor = randomColor;
} 
