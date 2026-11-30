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

    function displayBoard() {
        const printedBoard = gameboard.map((row) => 
            row.map((cell) => cell.getValue())
        );
        console.log(printedBoard);
    }

    const getBoard = () => gameboard;

    return {getBoard, displayBoard, checkValidity};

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
    const winner = false;
    let activePlayer = player1;
    const board = Gameboard();
    

    const startRound = () => {
        board.displayBoard();
        displayTurn(activePlayer);
    }

    function play(r, c) {
        let state = board.checkValidity(r, c, activePlayer);
        if (state) {
            checkWinner();
        } else {
            startRound();
        }
    }

    function switchTurn() {
        activePlayer = activePlayer === player1 ? player2 : player1;
    }

    function displayTurn(player) {
        console.log(`It's ${player.name}'s turn. Play on!`);
    }

    function checkWinner() {
        if (winner) {
            console.log(`The winner is ${activePlayer}`);
        } else {
            switchTurn();
            startRound();
        }
    }

    const getActivePlayer = () => activePlayer;

    return {play, getActivePlayer, startRound};
}

const game = GameController();