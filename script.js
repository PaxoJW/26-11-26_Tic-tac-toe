function Gameboard() {
    const gameboard = [];
    const rows = 3;
    const cols = 3;

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < cols; j++) {
            board[i].push(Cell());
        }
    }

    function displayBoard() {
        console.log(gameboard);
    }

    const getBoard = () => gameboard;

    return {getBoard, displayBoard};

}

function Cell() {
    let value = '';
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
    const activePlayer = player1;
    const board = Gameboard();
    

    const startRound = () => {
        board.displayBoard();
        dispalyTurn(activePlayer);
    }

    function play(r, c) {
        if (board.gameboard[r - 1][c - 1] !== '') {
            console.log("Choose an empty spot");
        } else {
            board.gameboard[r - 1][c - 1] = activePlayer.symbol;
        }
        checkWinner();
    }

    function switchTurn() {
        activePlayer = activePlayer === player1 ? player2 : player1;
    }

    function dispalyTurn(player) {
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
    return {play};
}

const game = GameController();


