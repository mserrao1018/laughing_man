const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //boxwidth/2-squarewidth/2 to get center
firstSquare.style.top = "175px" ;

firstSquare.addEventListener("click", ()=>{
    alert("YOU CLICKED");
});