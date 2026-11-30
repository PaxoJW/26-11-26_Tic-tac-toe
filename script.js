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
        const selectedCell = gameboard[row - 1][col - 1];
        if (selectedCell.getValue() === 0) {
            gameboard[row - 1][col - 1].addSymb(player);
            validity = true;
        } else {
            console.log("Choose an empty spot");
        }
        return validity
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

    return {play, getActivePlayer, startRound};
}

const game = GameController();