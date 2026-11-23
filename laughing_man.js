const SQUARE_COUNT = 3;
const TIMER_SPEED = 10;
const SPEED = 2;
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

Array.from(box.children).forEach((element) =>{
    let dx = SPEED; //speeds
    let dy = SPEED;
    let x = parseInt(element.style.left);
    let y = parseInt(element.style.top);

    setInterval(()=>{
        x = x + dx;
        y = y + dy;
        element.style.left = x + "px";
        element.style.top = y + "px";
    },TIMER_SPEED); //every 10ms
});

