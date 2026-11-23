const SQUARE_COUNT = 3;
//First square
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //boxwidth/2-squarewidth/2 to get center
firstSquare.style.top = "175px" ;

firstSquare.addEventListener("click", ()=>{
    alert("YOU CLICKED");
});

//All other squares
let box = document.querySelector("#box");
for (let i = 0; i < SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughin man";
    square.className = "square";
    square.style.left = "225px"; 
    square.style.top = "175px" ;
    box.appendChild(square);
}