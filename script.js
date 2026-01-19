const boardElement = document.getElementById("board");
const rollButton = document.getElementById("rollDice");
const diceResult = document.getElementById("diceResult");
const turnText = document.getElementById("turn");

let currentPlayer = "white";
let dice = null;

// Simple board: 24 points
let board = Array(24).fill(null).map(() => []);

// Initial pieces (simplified)
board[0] = ["white", "white"];
board[23] = ["black", "black"];

function drawBoard() {
  boardElement.innerHTML = "";

  board.forEach((point, index) => {
    const pointDiv = document.createElement("div");
    pointDiv.className = "point";

    point.forEach((checker, i) => {
      const checkerDiv = document.createElement("div");
      checkerDiv.className = `checker ${checker}`;
      checkerDiv.style.top = `${i * 30}px`;
      pointDiv.appendChild(checkerDiv);
    });

    pointDiv.addEventListener("click", () => moveChecker(index));
    boardElement.appendChild(pointDiv);
  });
}

function rollDice() {
  dice = Math.floor(Math.random() * 6) + 1;
  diceResult.textContent = `Dice: ${dice}`;
}

function moveChecker(fromIndex) {
  if (!dice) return;

  const point = board[fromIndex];
  if (point.length === 0) return;
  if (point[point.length - 1] !== currentPlayer) return;

  const direction = currentPlayer === "white" ? 1 : -1;
  const toIndex = fromIndex + dice * direction;

  if (toIndex < 0 || toIndex > 23) return;

  board[fromIndex].pop();
  board[toIndex].push(currentPlayer);

  dice = null;
  switchTurn();
  drawBoard();
}

function switchTurn() {
  currentPlayer = currentPlayer === "white" ? "black" : "white";
  turnText.textContent = `Turn: ${currentPlayer}`;
}

rollButton.addEventListener("click", rollDice);

drawBoard();
