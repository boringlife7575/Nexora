// ================= TOURNAMENT MODE =================

const tournamentMode =
    new URLSearchParams(window.location.search)
        .get("tournament") === "true";

function getTournamentData() {

    const data =
        sessionStorage.getItem(
            "nexoraBotTournament"
        );

    if (!data) {
        return null;
    }

    return JSON.parse(data);

}

/* ==========================
   NEXORA XO
========================== */


/* ==========================
   DOM
========================== */

const cells = [
    document.getElementById("cell-0"),
    document.getElementById("cell-1"),
    document.getElementById("cell-2"),
    document.getElementById("cell-3"),
    document.getElementById("cell-4"),
    document.getElementById("cell-5"),
    document.getElementById("cell-6"),
    document.getElementById("cell-7"),
    document.getElementById("cell-8")
];

const statusElement =
    document.getElementById("status");

const turnBadge =
    document.getElementById("turn-badge");

const twoPlayerButton =
    document.getElementById("two-player-btn");

const botButton =
    document.getElementById("bot-btn");

const difficultyBox =
    document.getElementById("difficulty-box");

const difficultySelect =
    document.getElementById("difficulty");

const newGameButton =
    document.getElementById("new-game");

const headerNewGameButton =
    document.getElementById("header-new-game");


const xScoreElement =
    document.getElementById("x-score");

const oScoreElement =
    document.getElementById("o-score");

const drawScoreElement =
    document.getElementById("draw-score");

const yourWinsElement =
    document.getElementById("your-wins");

const yourLossesElement =
    document.getElementById("your-losses");


/* ==========================
   CHECK BOARD
========================== */

if (cells.some(function (cell) {
    return !cell;
})) {
    throw new Error(
        "Nexora XO: One or more board cells are missing."
    );
}


/* ==========================
   GAME STATE
========================== */

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";

let gameOver = false;

let playAgainstBot = false;

let difficulty = "easy";

let botTimer = null;


/* ==========================
   WINNING LINES
========================== */

const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


/* ==========================
   SCORES
========================== */

let xWins =
    Number(localStorage.getItem("nexoraXWins")) || 0;

let oWins =
    Number(localStorage.getItem("nexoraOWins")) || 0;

let draws =
    Number(localStorage.getItem("nexoraDraws")) || 0;

let yourWins =
    Number(localStorage.getItem("nexoraYourWins")) || 0;

let yourLosses =
    Number(localStorage.getItem("nexoraYourLosses")) || 0;


/* ==========================
   SCORE UPDATE
========================== */

function updateScores() {

    xScoreElement.textContent =
        xWins;

    oScoreElement.textContent =
        oWins;

    drawScoreElement.textContent =
        draws;

    yourWinsElement.textContent =
        yourWins;

    yourLossesElement.textContent =
        yourLosses;
}


/* ==========================
   SAVE SCORES
========================== */

function saveScores() {

    localStorage.setItem(
        "nexoraXWins",
        xWins
    );

    localStorage.setItem(
        "nexoraOWins",
        oWins
    );

    localStorage.setItem(
        "nexoraDraws",
        draws
    );

    localStorage.setItem(
        "nexoraYourWins",
        yourWins
    );

    localStorage.setItem(
        "nexoraYourLosses",
        yourLosses
    );
}


/* ==========================
   CELL CLICK
========================== */

for (let i = 0; i < cells.length; i++) {

    cells[i].addEventListener(
        "click",
        function () {

            handlePlayerMove(i);

        }
    );

}


/* ==========================
   PLAYER MOVE
========================== */

function handlePlayerMove(index) {

    if (gameOver) {
        return;
    }


    /* Cell occupied */

    if (board[index] !== "") {
        return;
    }


    /* Human cannot move during bot turn */

    if (
        playAgainstBot &&
        currentPlayer === "O"
    ) {
        return;
    }


    placeMove(
        index,
        currentPlayer
    );


    if (gameOver) {
        return;
    }


    /* ==========================
       TWO PLAYERS
    =========================== */

    if (!playAgainstBot) {

        currentPlayer =
            currentPlayer === "X"
                ? "O"
                : "X";

        updateTurn();

        return;
    }


    /* ==========================
       BOT
    =========================== */

    currentPlayer = "O";

    statusElement.textContent =
        "BOT IS THINKING...";

    statusElement.className =
        "status bot-thinking";

    turnBadge.textContent =
        "O'S TURN";

    turnBadge.className =
        "turn-badge o-turn";


    cancelBotTimer();


    botTimer = setTimeout(
        function () {

            botTimer = null;


            if (gameOver) {
                return;
            }


            if (!playAgainstBot) {
                return;
            }


            if (currentPlayer !== "O") {
                return;
            }


            const botMove =
                chooseBotMove();


            if (
                botMove < 0 ||
                botMove > 8 ||
                board[botMove] !== ""
            ) {

                console.error(
                    "Nexora XO: Invalid bot move:",
                    botMove
                );

                currentPlayer = "X";

                updateTurn();

                return;
            }


            placeMove(
                botMove,
                "O"
            );


            if (gameOver) {
                return;
            }


            currentPlayer = "X";

            updateTurn();

        },
        350
    );

}


/* ==========================
   PLACE MOVE
========================== */

function placeMove(
    index,
    player
) {

    if (
        index < 0 ||
        index > 8 ||
        board[index] !== "" ||
        gameOver
    ) {
        return;
    }


    /* Update data */

    board[index] = player;


    /* Update exact button */

    cells[index].textContent =
        player;


    cells[index].classList.add(
        "used",
        "placed"
    );


    if (player === "X") {

        cells[index].classList.add(
            "x-cell"
        );

    } else {

        cells[index].classList.add(
            "o-cell"
        );

    }


    /* ==========================
       WIN
    =========================== */

    const winningLine =
        getWinningLine(board);


    if (winningLine) {

        finishWin(
            player,
            winningLine
        );

        return;
    }


    /* ==========================
       DRAW
    =========================== */

    if (isBoardFull(board)) {

        finishDraw();

    }

}


/* ==========================
   WIN
========================== */

function finishWin(
    player,
    line
) {

    gameOver = true;


    for (
        let i = 0;
        i < line.length;
        i++
    ) {

        cells[line[i]].classList.add(
            "winner"
        );

    }


    if (player === "X") {

        xWins++;

        if (playAgainstBot) {
            yourWins++;
        }

    } else {

        oWins++;

        if (playAgainstBot) {
            yourLosses++;
        }

    }


    saveScores();

    updateScores();


    statusElement.textContent =
        player + " IS THE WINNER!";

    statusElement.className =
        "status winner-message";

        if (tournamentMode) {

    finishTournamentGame(
        player === "X"
            ? "player"
            : "bot"
    );

}

}


/* ==========================
   DRAW
========================== */

function finishDraw() {

    gameOver = true;

    draws++;

    saveScores();

    updateScores();


    statusElement.textContent =
        "IT'S A DRAW!";

    statusElement.className =
        "status draw-message";

        if (tournamentMode) {

    finishTournamentGame("draw");

}

}


/* ==========================
   WINNING LINE
========================== */

function getWinningLine(position) {

    for (
        let i = 0;
        i < winningLines.length;
        i++
    ) {

        const line =
            winningLines[i];

        const a = line[0];
        const b = line[1];
        const c = line[2];


        if (
            position[a] !== "" &&
            position[a] === position[b] &&
            position[a] === position[c]
        ) {

            return line;

        }

    }


    return null;
}


/* ==========================
   WINNER
========================== */

function getWinner(position) {

    const line =
        getWinningLine(position);


    if (!line) {
        return null;
    }


    return position[line[0]];

}


/* ==========================
   FULL BOARD
========================== */

function isBoardFull(position) {

    for (
        let i = 0;
        i < 9;
        i++
    ) {

        if (position[i] === "") {
            return false;
        }

    }

    return true;
}


/* ==========================
   AVAILABLE MOVES
========================== */

function getAvailableMoves(position) {

    const moves = [];


    for (
        let i = 0;
        i < 9;
        i++
    ) {

        if (position[i] === "") {

            moves.push(i);

        }

    }


    return moves;
}


/* ==========================
   BOT MOVE
========================== */

function chooseBotMove() {

    const available =
        getAvailableMoves(board);


    if (available.length === 0) {
        return -1;
    }


    /* EASY */

    if (difficulty === "easy") {

        const winningMove =
            findWinningMove(
                board,
                "O"
            );


        if (winningMove !== -1) {
            return winningMove;
        }


        return randomMove(
            available
        );
    }


    /* MEDIUM */

    if (difficulty === "medium") {

        const winningMove =
            findWinningMove(
                board,
                "O"
            );


        if (winningMove !== -1) {
            return winningMove;
        }


        const blockingMove =
            findWinningMove(
                board,
                "X"
            );


        if (blockingMove !== -1) {
            return blockingMove;
        }


        if (board[4] === "") {
            return 4;
        }


        return randomMove(
            available
        );
    }


    /* HARD */

    if (difficulty === "hard") {

        const result =
            minimax(
                board,
                "O",
                5
            );


        return safeBotMove(
            result.index,
            available
        );
    }


    /* IMPOSSIBLE */

    const result =
        minimax(
            board,
            "O",
            Infinity
        );


    return safeBotMove(
        result.index,
        available
    );
}


/* ==========================
   SAFE BOT MOVE
========================== */

function safeBotMove(
    index,
    available
) {

    if (
        Number.isInteger(index) &&
        index >= 0 &&
        index <= 8 &&
        board[index] === ""
    ) {

        return index;

    }


    return available[0];
}


/* ==========================
   RANDOM MOVE
========================== */

function randomMove(moves) {

    return moves[
        Math.floor(
            Math.random() * moves.length
        )
    ];
}


/* ==========================
   FIND WINNING MOVE
========================== */

function findWinningMove(
    position,
    player
) {

    const moves =
        getAvailableMoves(position);


    for (
        let i = 0;
        i < moves.length;
        i++
    ) {

        const move =
            moves[i];

        const testBoard =
            position.slice();


        testBoard[move] =
            player;


        if (
            getWinningLine(testBoard)
        ) {

            return move;
        }

    }


    return -1;
}


/* ==========================
   MINIMAX
========================== */

function minimax(
    position,
    player,
    depth
) {

    const winner =
        getWinner(position);


    if (winner === "O") {

        return {
            score: 10 + depth,
            index: -1
        };

    }


    if (winner === "X") {

        return {
            score: -10 - depth,
            index: -1
        };

    }


    const available =
        getAvailableMoves(position);


    if (available.length === 0) {

        return {
            score: 0,
            index: -1
        };

    }


    if (depth === 0) {

        return {
            score:
                evaluatePosition(
                    position
                ),

            index:
                available[0]
        };

    }


    let bestMove = -1;


    if (player === "O") {

        let bestScore =
            -Infinity;


        for (
            let i = 0;
            i < available.length;
            i++
        ) {

            const move =
                available[i];

            const testBoard =
                position.slice();


            testBoard[move] =
                "O";


            const result =
                minimax(
                    testBoard,
                    "X",
                    depth === Infinity
                        ? Infinity
                        : depth - 1
                );


            if (
                result.score >
                bestScore
            ) {

                bestScore =
                    result.score;

                bestMove =
                    move;

            }

        }


        return {
            score: bestScore,
            index: bestMove
        };

    }


    let bestScore =
        Infinity;


    for (
        let i = 0;
        i < available.length;
        i++
    ) {

        const move =
            available[i];

        const testBoard =
            position.slice();


        testBoard[move] =
            "X";


        const result =
            minimax(
                testBoard,
                "O",
                depth === Infinity
                    ? Infinity
                    : depth - 1
            );


        if (
            result.score <
            bestScore
        ) {

            bestScore =
                result.score;

            bestMove =
                move;

        }

    }


    return {
        score: bestScore,
        index: bestMove
    };
}


/* ==========================
   EVALUATION
========================== */

function evaluatePosition(position) {

    let score = 0;


    if (position[4] === "O") {
        score += 3;
    }

    if (position[4] === "X") {
        score -= 3;
    }


    const corners = [
        0,
        2,
        6,
        8
    ];


    for (
        let i = 0;
        i < corners.length;
        i++
    ) {

        const index =
            corners[i];


        if (position[index] === "O") {
            score++;
        }

        if (position[index] === "X") {
            score--;
        }

    }


    return score;
}


/* ==========================
   UPDATE TURN
========================== */

function updateTurn() {

    if (gameOver) {
        return;
    }


    statusElement.className =
        "status";


    if (playAgainstBot) {

        if (currentPlayer === "X") {

            statusElement.textContent =
                "YOUR TURN (X)";

            turnBadge.textContent =
                "X'S TURN";

            turnBadge.className =
                "turn-badge x-turn";

        } else {

            statusElement.textContent =
                "BOT'S TURN (O)";

            turnBadge.textContent =
                "O'S TURN";

            turnBadge.className =
                "turn-badge o-turn";

        }

    } else {

        statusElement.textContent =
            currentPlayer + "'S TURN";


        if (currentPlayer === "X") {

            turnBadge.textContent =
                "X'S TURN";

            turnBadge.className =
                "turn-badge x-turn";

        } else {

            turnBadge.textContent =
                "O'S TURN";

            turnBadge.className =
                "turn-badge o-turn";

        }

    }

}


/* ==========================
   CANCEL BOT
========================== */

function cancelBotTimer() {

    if (botTimer !== null) {

        clearTimeout(botTimer);

        botTimer = null;

    }

}


/* ==========================
   RESET GAME
========================== */

function resetGame() {

    cancelBotTimer();


    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];


    currentPlayer = "X";

    gameOver = false;


    for (
        let i = 0;
        i < cells.length;
        i++
    ) {

        cells[i].textContent = "";

        cells[i].className =
            "cell";

    }


    updateTurn();

}


/* ==========================
   TWO PLAYER
========================== */

twoPlayerButton.addEventListener(
    "click",
    function () {

        playAgainstBot = false;

        twoPlayerButton.classList.add(
            "active"
        );

        botButton.classList.remove(
            "active"
        );

        difficultyBox.classList.remove(
            "show"
        );

        resetGame();

    }
);


/* ==========================
   BOT MODE
========================== */

botButton.addEventListener(
    "click",
    function () {

        playAgainstBot = true;

        botButton.classList.add(
            "active"
        );

        twoPlayerButton.classList.remove(
            "active"
        );

        difficultyBox.classList.add(
            "show"
        );

        resetGame();

    }
);


/* ==========================
   DIFFICULTY
========================== */

difficultySelect.addEventListener(
    "change",
    function () {

        difficulty =
            difficultySelect.value;

        resetGame();

    }
);


/* ==========================
   NEW GAME
========================== */

newGameButton.addEventListener(
    "click",
    resetGame
);


headerNewGameButton.addEventListener(
    "click",
    resetGame
);


/* ==========================
   START
========================== */

updateScores();

updateTurn();

function finishTournamentGame(result) {

    const tournament =
        getTournamentData();

    if (!tournament) {
        return;
    }

    if (result === "player") {

        tournament.playerWins++;

    } else if (result === "bot") {

        tournament.botWins++;

    } else {

        tournament.draws++;

    }

    tournament.currentRound++;

    sessionStorage.setItem(
        "nexoraBotTournament",
        JSON.stringify(tournament)
    );

    setTimeout(() => {

        window.location.href =
            "../design.html?tournament-result=true";

    }, 1200);

}

// ================= TOURNAMENT BOT MODE =================

if (tournamentMode) {

    if (botButton) {

        botButton.click();

    }

}