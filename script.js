const cell = document.querySelectorAll(".b0x");
const playersturn = document.getElementById("playersTurn");
const buttone = document.getElementById("btn");
const finish = document.getElementById("but");

let courrentplayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;


const winningCombo = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

cell.forEach((cells) => {
  cells.addEventListener("click", handeleclick);
});

function handeleclick(e) {
  const indexNum = e.target.getAttribute("index");

  if (board[indexNum] !== "" || !gameActive) return;
  board[indexNum] = courrentplayer;

  e.target.textContent = courrentplayer;

  if (cheeckwinning()) {
    playersturn.textContent = `Player ${courrentplayer} win the Game`;
    gameActive = false;
    finish.style.display = "block";
    buttone.style.display = "none";
  } else if (board.every((cel) => cel !== "")) {
    playersturn.textContent = `match draw`;
    gameActive = false;
    finish.style.display = "block";
    buttone.style.display = "none";
  } else {
    courrentplayer = courrentplayer === "X" ? "O" : "X";
    playersturn.textContent = `player ${courrentplayer}'s turn`;
  }
}
function cheeckwinning() {
  return winningCombo.some((combo) => {
    const [a, b, c] = combo;
    console.log(a);
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

buttone.addEventListener("click", restart);
finish.addEventListener("click", restart);

function restart() {
  courrentplayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  playersturn.textContent = `player ${courrentplayer}'s turn`;
  cell.forEach((cell) => (cell.textContent = ""));
  finish.style.display = "none";
  buttone.style.display = "block";
}
