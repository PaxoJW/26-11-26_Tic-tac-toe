function Gameboard() {
    const gameboard = [];
    const rows = 3;
    const cols = 3;

    for (let i = 0; i < rows; i++) {
        gameboard[i] = [];
        for (let j = 0; j < cols; j++) {
            gameboard[i].push(Cell());
        }
    }

    function checkValidity(row, col, player) {
        let validity = false;
        let message = '';
        const selectedCell = gameboard[row][col];
        console.log(selectedCell, row, col);
        if (selectedCell.getValue() === 0) {
            gameboard[row][col].addSymb(player);
            validity = true;
        } else {
            message = "Choose an empty spot";
            console.log("Choose an empty spot");
        }
        return validity;
    }

    function checkWinner() {
        const winningCombination = [
            [[0,0],[0,1],[0,2]],
            [[1,0],[1,1],[1,2]],
            [[2,0],[2,1],[2,2]],

            [[0,0],[1,0],[2,0]],
            [[0,1],[1,1],[2,1]],
            [[0,2],[1,2],[2,2]],

            [[0,0],[1,1],[2,2]],
            [[0,2],[1,1],[2,0]]
        ]

        return winningCombination.some((combination) => {
            const [a, b, c] = combination;

            const firstCell = gameboard[a[0]][a[1]].getValue();

            return firstCell !== 0 &&
                firstCell === gameboard[b[0]][b[1]].getValue() &&
                firstCell === gameboard[c[0]][c[1]].getValue()
        });
    }

    function isBoardFull() {
        return gameboard.every(row => 
            row.every((cell) => cell.getValue() !== 0)
        )
    }


    function displayBoard() {
        const printedBoard = gameboard.map((row) => 
            row.map((cell) => cell.getValue())
        );
        console.log(printedBoard);
    }

    const getBoard = () => gameboard;

    return {getBoard, displayBoard, checkValidity, checkWinner, isBoardFull};
}

function Cell() {
    let value = 0;

    function addSymb(player) {
        value = player.symbol;
    }

    const getValue = () => value;

    return {addSymb, getValue};
}


class Player {
    constructor(symbol, name) {
        this.symbol = symbol;
        this.name = name;
    }
}

function GameController() {
    const player1 = new Player('X', 'player 1');
    const player2 = new Player('O', 'player 2');
    let winner = null;
    let activePlayer = player1;
    const board = Gameboard();
    

    const startRound = () => {
        board.displayBoard();
        displayTurn(activePlayer);
    }

    function play(r, c) {
        if (winner) {
            console.log(`The game is over and the winner is ${winner}. Start a new game to play`);
            return;
        }
        
        //assign state true is it's a valid input else we on't switch turn
        let validMove = board.checkValidity(r, c, activePlayer);
        if (validMove) {
            if (board.checkWinner()) {
                winner = activePlayer.name;
                console.log(console.log(`The winner is ${winner}`));
                return;
            }
            if (board.isBoardFull()) {
                board.displayBoard();
                console.log("It's a draw!");
                winner = "no winner";
                return;
            }
        } else {
            startRound();
            return;
        }
        switchTurn();
        startRound();
    }

    function switchTurn() {
        activePlayer = activePlayer === player1 ? player2 : player1;
    }

    function displayTurn(player) {
        console.log(`It's ${player.name}'s turn. Play on!`);
    }

    const getActivePlayer = () => activePlayer;
    const getWinner = () => winner;

    startRound();

    return {play, getActivePlayer, startRound, getWinner, getBoard:board.getBoard};
}

function screenController() {
    const game = GameController();
    
    const gameDisplay = document.querySelector(".display");
    const boardDiv = document.querySelector(".board");

    const updateScreen = () => {
        let board = game.getBoard();
        let activePlayer = game.getActivePlayer();

        let winner = game.getWinner();
        
        //clear the board
        boardDiv.textContent = '';
        
        //check if there is a winner
        if (winner) {
            gameDisplay.textContent = `The winner is ${winner}`;
            return;
        }
        
        //display the player's turn
        gameDisplay.textContent = `It's ${activePlayer.name}'s turn`;

        //display the board
        board.map((row, row_index) => {
            row.map((cell, col_index) => {
                const cellButton = document.createElement("button");
                cellButton.dataset.row = row_index;
                cellButton.dataset.column = col_index;
                cellButton.textContent = cell.getValue();
                cellButton.addEventListener("click", (e) => handleClick(e));
                boardDiv.appendChild(cellButton);
            });
        });
    };

    //wait for input on the board
    function handleClick(e) {
        const row = e.target.dataset.row;
        const col = e.target.dataset.column;

        //input will trigger game.play
        game.play(row, col);
        updateScreen();
    }

    updateScreen();
}

screenController();