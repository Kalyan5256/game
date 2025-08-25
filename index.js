
let currentPlayer = 'X';
let boardSize = 3;
let gameOver = false;

function updateTurnIndicator() {
    $('#turn-indicator')
        .text(`Your Turn: ${currentPlayer}`)
        .removeClass('playerX playerO')
        .addClass(currentPlayer === 'X' ? 'playerX' : 'playerO');
}



function createBoard(size) {
    boardSize = size;
    currentPlayer = 'X';
    gameOver = false;
    $('#result').text('');
    $('#board').empty();
    $('#board').css('grid-template-columns', `repeat(${size}, 60px)`);

    for (let i = 0; i < size * size; i++) {
        $('#board').append(`<div class="cell" data-index="${i}"></div>`);
    }
    $('#boardSize').prop('disabled', false);
    updateTurnIndicator();

}

function checkRowWin() {
    for (let r = 0; r < boardSize; r++) {
        let row = [];
        for (let c = 0; c < boardSize; c++) {
            let index = r * boardSize + c;
            row.push($(`.cell[data-index=${index}]`).text());
        }

        if (row.every(cell => cell === 'X')) return 'X';
        if (row.every(cell => cell === 'O')) return 'O';
    }
    return null;
}
function checkDiagonalWin() {
    let mainDiagonal = [];
    let antiDiagonal = [];

    for (let i = 0; i < boardSize; i++) {
        let mainIndex = i * boardSize + i;
        let antiIndex = i * boardSize + (boardSize - 1 - i);

        mainDiagonal.push($(`.cell[data-index=${mainIndex}]`).text());
        antiDiagonal.push($(`.cell[data-index=${antiIndex}]`).text());
    }

    if (mainDiagonal.every(cell => cell === 'X')) return 'X';
    if (mainDiagonal.every(cell => cell === 'O')) return 'O';
    if (antiDiagonal.every(cell => cell === 'X')) return 'X';
    if (antiDiagonal.every(cell => cell === 'O')) return 'O';

    return null;
}
function checkColWin() {
    for (let c = 0; c < boardSize; c++) {
        let col = [];
        for (let r = 0; r < boardSize; r++) {
            let index = r * boardSize + c;
            col.push($(`.cell[data-index=${index}]`).text());
        }

        if (col.every(cell => cell === 'X')) return 'X';
        if (col.every(cell => cell === 'O')) return 'O';
    }
    return null;
}



function handleClick() {
    if (gameOver) return;

    $('#boardSize').prop('disabled', true);

    const index = $(this).data('index');
    if ($(this).text() !== '') return;

    $(this).text(currentPlayer);
    $(this).addClass(currentPlayer === 'X' ? 'playerX' : 'playerO');

    let winner = checkRowWin() || checkDiagonalWin() || checkColWin();

    if (winner) {
        $('#result').text(`Player ${winner} wins!`).addClass(currentPlayer === 'X' ? 'playerX' : 'playerO');;
        gameOver = true;
        
        $('#turn-indicator').text('');
        return;
    }

    // Switch turn
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateTurnIndicator();
}


function resetBoard() {
    createBoard(boardSize);
}

$(document).ready(function () {
    createBoard(3);

    $('#boardSize').change(function () {
        let size = parseInt($(this).val());
        createBoard(size);
    });

    $(document).on('click', '.cell', handleClick);
});
