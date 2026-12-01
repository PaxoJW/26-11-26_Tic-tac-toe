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

    function isCellEmpty(row, col) {
        let validity = false;
        const selectedCell = gameboard[row][col];
        console.log(selectedCell, row, col);
        if (selectedCell.getValue() === 0) {
            validity = true;
        } else {
            console.log("Choose an empty spot");
        }
        return validity;
    }

    function placeSymbol(row, col, player) {
        gameboard[row][col].addSymb(player);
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

    return {
        getBoard,
        displayBoard,
        isCellEmpty,
        checkWinner,
        isBoardFull,
        placeSymbol,
    };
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
    let statusMessage = null;
    let drawMessage = null;
    

    const startRound = () => {
        board.displayBoard();
        displayTurn(activePlayer);
    }

    function play(r, c) {    
        //assign state true is it's a valid input else we on't switch turn
        if (!board.isCellEmpty(r, c)) {
            statusMessage = "Choose an empty spot";
            console.log(statusMessage);
            return;
        };

        board.placeSymbol(r, c, activePlayer);
            
        if (board.checkWinner()) {
            winner = activePlayer.name;
            console.log(`The winner is ${winner}`);
            return;
        }

        if (board.isBoardFull()) {
            board.displayBoard();
            console.log("It's a draw!");
            drawMessage = "It's a draw!";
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
    const getStatusMessage = () => statusMessage;
    const getDrawMessage = () => drawMessage;

    startRound();

    return {
        play,
        getActivePlayer,
        startRound,
        getWinner,
        getBoard:board.getBoard,
        getStatusMessage,
        getDrawMessage
    };
}

function screenController() {
    const game = GameController();
    
    const gameDisplay = document.querySelector(".display");
    const boardDiv = document.querySelector(".board");

    const updateScreen = () => {
        let board = game.getBoard();
        let activePlayer = game.getActivePlayer();
        let statusMessage = game.getStatusMessage();
        let drawMessage = game.getDrawMessage();
        let winner = game.getWinner();
        
        //clear the board
        boardDiv.textContent = '';
        
        //check if there is a winner
        if (winner) {
            gameDisplay.textContent = `The winner is ${winner}`;
            return;
        } else if (statusMessage) {
            //Check if an invalid input was selected
            gameDisplay.textContent = statusMessage + `. It's ${activePlayer.name}'s turn`;
        } else if (drawMessage) {
            //Check if it's draw
            gameDisplay.textContent = drawMessage;
            return;
        } else {
            //display the player's turn
            gameDisplay.textContent = `It's ${activePlayer.name}'s turn`;
        }
        
        //display the board
        //Use forEach instead of map so that there aren't new arrays being created
        board.forEach((row, row_index) => {
            row.forEach((cell, col_index) => {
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
        //convert the strings to numbers to keep types consistent
        const row = Number(e.target.dataset.row);
        const col = Number(e.target.dataset.column);

        //input will trigger game.play
        game.play(row, col);
        updateScreen();
    }

    updateScreen();
}

screenController();