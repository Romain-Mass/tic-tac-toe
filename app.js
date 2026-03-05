const $btnCroix = document.querySelector("#croix");
const $btnRond = document.querySelector("#rond");
const $btnSub = document.querySelector(".PLAYER");
const $dialog = document.querySelector(".menu");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = false;

const winningCombinations = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8], // lignes
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8], // colonnes
	[0, 4, 8],
	[2, 4, 6], // diagonales
];

function createGrid() {
	const $section2 = document.createElement("section");
	$section2.classList.add("ticTac");

	for (let i = 0; i < 9; i++) {
		const $btn = document.createElement("button");
		$btn.classList.add(`btn${i + 1}`);
		$btn.dataset.index = i;
		$btn.addEventListener("click", handleCellClick);
		$section2.appendChild($btn);
	}

	document.body.appendChild($section2);
}

function handleCellClick(e) {
	const index = e.target.dataset.index;

	if (board[index] !== "" || !gameActive) return;

	board[index] = currentPlayer;
	e.target.textContent = currentPlayer;
	e.target.disabled = true;

	if (checkWinner()) {
		setTimeout(() => {
			alert(`🎉 Le joueur ${currentPlayer} a gagné !`);
			resetGame();
		}, 100);
		return;
	}

	if (board.every((cell) => cell !== "")) {
		setTimeout(() => {
			alert("Match nul !");
			resetGame();
		}, 100);
		return;
	}

	currentPlayer = currentPlayer === "X" ? "O" : "X";
	updateTurnDisplay();
}

function checkWinner() {
	return winningCombinations.some(
		([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
	);
}

function updateTurnDisplay() {
	const display = document.querySelector(".turn-display");
	if (display) display.textContent = `Tour du joueur : ${currentPlayer}`;
}

function resetGame() {
	board = ["", "", "", "", "", "", "", "", ""];
	gameActive = false;
	currentPlayer = "X";

	const grid = document.querySelector(".ticTac");
	if (grid) grid.remove();

	const display = document.querySelector(".turn-display");
	if (display) display.remove();

	$dialog.style.display = "block"; // ou classList selon ton HTML
}

// Choix du symbole
$btnCroix.addEventListener("click", () => {
	$btnCroix.classList.add("gray-text");
	$btnRond.classList.remove("gray-text");
	currentPlayer = "X";
});

$btnRond.addEventListener("click", () => {
	$btnRond.classList.add("gray-text");
	$btnCroix.classList.remove("gray-text");
	currentPlayer = "O";
});

// Lancement de la partie
$btnSub.addEventListener("click", () => {
	$dialog.remove();

	// Affichage du tour actuel
	const turnDisplay = document.createElement("p");
	turnDisplay.classList.add("turn-display");
	turnDisplay.textContent = `Tour du joueur : ${currentPlayer}`;
	document.body.appendChild(turnDisplay);

	gameActive = true;
	createGrid();
});
