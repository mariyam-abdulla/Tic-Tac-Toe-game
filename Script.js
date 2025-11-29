
const cells = document.querySelectorAll(".cell");


const playerText = document.getElementById("player");


const restartBtn = document.getElementById("restart");

let currentPlayer = "X";


let gameBoard = ["", "", "", "", "", "", "", "", ""];


const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];


cells.forEach(cell => {
    cell.addEventListener("click", boxClick);
});

function boxClick() {

    const index = this.getAttribute("data-index"); 
    if (gameBoard[index] !== "") return; 

    gameBoard[index] = currentPlayer; 
    this.textContent = currentPlayer; 

    if (checkWin()) {         
        alert(currentPlayer + " Wins!");
        disableBoard();        
        return;
    }

    if (gameBoard.every(item => item !== "")) { 
        alert("It's a Draw!");
        return;
    }

   
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    playerText.textContent = currentPlayer; 
}


function checkWin() {
    return winPatterns.some(pattern => {
        return pattern.every(index => {
            return gameBoard[index] === currentPlayer;
        });
    });
}


function disableBoard() {
    cells.forEach(cell => cell.style.pointerEvents = "none");
}


restartBtn.addEventListener("click", () => {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => {
        cell.textContent = "";                
        cell.style.pointerEvents = "auto";    
    });
    currentPlayer = "X";                      
    playerText.textContent = currentPlayer;  
});