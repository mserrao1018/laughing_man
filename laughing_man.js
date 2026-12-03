const SQUARE_COUNT = 50;
const TIMER_SPEED = 10;
const SPEED = 2;
//First square
const firstSquare = document.querySelector("#square");

function getColor(){
    let red = Math.floor(Math.random()*256);
    let green = Math.floor(Math.random()*256);
    let blue = Math.floor(Math.random()*256);

    return "rgb(" + red + "," + green + "," + blue + ")";
}

firstSquare.style.left = "225px"; //boxwidth/2-squarewidth/2 to get center
firstSquare.style.top = "175px" ;

firstSquare.addEventListener("click", ()=>{
    alert("YOU CLICKED");
});

firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor = getColor();
});

//All other squares
let box = document.querySelector("#box");
for (let i = 0; i < SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className = "square";
    square.style.left = "225px"; 
    square.style.top = "175px" ;
    box.appendChild(square);

    square.addEventListener("mouseover", ()=>{
        square.src = "orochimaru_50x50.jpg";
    });

    square.addEventListener("mouseout", ()=>{
        square.src = "laughing_man.jpg";
    });
}

Array.from(box.children).forEach((element) =>{
    let dx = SPEED * (Math.random()*2-1); // Generates a random horizontal movement value between -SPEED and SPEED
    let dy = SPEED * (Math.random()*2-1);
    let x = parseInt(element.style.left);
    let y = parseInt(element.style.top);

    setInterval(()=>{
        if(x <= 0 || x >= 450){
            dx *= -1;
            element.style.borderColor = getColor();

        }
        if(y <= 0 || y >= 350){
            dy *= -1;
            element.style.borderColor = getColor();
        }
        x = x + dx;
        y = y + dy;
        element.style.left = x + "px";
        element.style.top = y + "px";
    },TIMER_SPEED); //every 10ms
});

