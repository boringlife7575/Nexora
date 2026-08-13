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

const boardElement =
    document.getElementById("connect4-board");

const messageElement =
    document.getElementById("game-message");

const localModeButton =
    document.getElementById("local-mode-btn");

const botModeButton =
    document.getElementById("bot-mode-btn");

const gameModeElement =
    document.getElementById("game-mode");

const turnPieceElement =
    document.getElementById("turn-piece");

const restartButton =
    document.getElementById("restart-btn");

    const difficultyModal =
    document.getElementById(
        "difficulty-modal"
    );

    let createdGameCode = null;

    let currentGameCode = null;

    let onlineGameActive = false;

    const createGameButton =
    document.getElementById(
        "create-game-btn"
    );

const closeDifficultyButton =
    document.getElementById(
        "close-difficulty"
    );

const difficultyButtons =
document.querySelectorAll(
    "#difficulty-modal .difficulty-btn"
);

const onlineModeButton =
    document.getElementById(
        "online-mode-btn"
    );

const onlineModal =
    document.getElementById(
        "online-modal"
    );

    const leaveGameButton =
    document.getElementById(
        "leave-game-btn"
    );

    const revokeGameButton =
document.getElementById(
    "revoke-game-btn"
);

const closeOnlineButton =
    document.getElementById(
        "close-online"
    );

    const gameCodeArea =
    document.getElementById(
        "game-code-area"
    );

const joinGameButton =
    document.getElementById(
        "join-game-btn"
    );

const joinGameArea =
    document.getElementById(
        "join-game-area"
    );

const gameCodeInput =
    document.getElementById(
        "game-code-input"
    );

const joinGameConfirm =
    document.getElementById(
        "join-game-confirm"
    );

    const restartRequestModal =
    document.getElementById(
        "restart-request-modal"
    );

const acceptRestartButton =
    document.getElementById(
        "accept-restart-btn"
    );

const declineRestartButton =
    document.getElementById(
        "decline-restart-btn"
    );

    console.log(
    "Join button element:",
    joinGameConfirm
);

    const socket = io("http://localhost:3000");

    leaveGameButton.addEventListener(
    "click",
    () => {

        // Waiting for player 2

        // Active online game
        if(currentGameCode){

            socket.emit(
                "leave-game",
                currentGameCode
            );

        }

    }
);

revokeGameButton.addEventListener(
    "click",
    () => {

        if(!createdGameCode){
            return;
        }

        socket.emit(
            "revoke-game",
            createdGameCode
        );

    }
);

socket.on(
    "restart-requested",
    () => {

        console.log(
            "🔥 RESTART REQUEST RECEIVED BY THIS PLAYER"
        );

        restartRequestModal.classList.add(
            "show"
        );

    }
);

declineRestartButton.addEventListener(
    "click",
    () => {

        restartRequestModal.style.display =
            "none";

        socket.emit(
            "restart-declined",
            currentGameCode
        );

    }
);

acceptRestartButton.addEventListener(
    "click",
    () => {

        restartRequestModal.style.display =
            "none";

        socket.emit(
            "restart-accepted",
            currentGameCode
        );

    }
);

socket.on(
    "game-revoked",
    () => {

        createdGameCode = null;

        revokeGameButton.style.display =
"none";

        gameCodeArea.innerHTML = "";

        onlineModal.classList.remove(
            "show"
        );

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "block";

        joinGameArea.style.display =
            "none";

        gameCodeInput.value = "";

        console.log(
            "Game revoked successfully."
        );

    }
);

socket.on(
    "game-restarted",
    (game) => {

        board = [];

        createBoard();

        gameOver = false;

        botThinking = false;

        winningLines = [];

        winningDirections = [];

        winningPieces = [];

        lastPlacedPiece = null;

        onlineGameActive = true;

        // Use the server's actual turn
        currentPlayer =
            game.currentPlayer === gamePlayer1
                ? "red"
                : "yellow";

        // Update turn indicator
        if(currentPlayer === "red"){

            turnPieceElement.textContent =
                "🔴";

        }
        else{

            turnPieceElement.textContent =
                "🟡";

        }

        // Update message
        if(currentPlayer === onlinePlayer){

            messageElement.textContent =
                "Your turn!";

        }
        else{

            messageElement.textContent =
                currentPlayer === "red"
                    ? "Waiting for Red..."
                    : "Waiting for Yellow...";

        }

        renderBoard();

        console.log(
            "🔄 Online game restarted:",
            game
        );

    }
);

socket.on("connect", () => {
    console.log(
        "Connected to Nexora server:",
        socket.id
    );
});

socket.on(
    "move-made",
    (move) => {

        console.log(
            "🎯 Move received:",
            move
        );

        board[move.row][move.column] =
            move.player === gamePlayer1
                ? "red"
                : "yellow";

        renderBoard();

        currentPlayer =
            move.nextPlayer === gamePlayer1
                ? "red"
                : "yellow";

                if(currentPlayer === "red"){

    turnPieceElement.textContent =
        "🔴";

}
else{

    turnPieceElement.textContent =
        "🟡";

}

        if(currentPlayer === onlinePlayer){

    messageElement.textContent =
        "Your turn!";

}
else{

    messageElement.textContent =
        currentPlayer === "red"
            ? "Waiting for Red..."
            : "Waiting for Yellow...";

}

    }
);

socket.on(
    "restart-declined",
    () => {

        messageElement.textContent =
            "❌ Your opponent declined the restart.";

        setTimeout(() => {

            if (onlineGameActive) {
                messageElement.textContent =
                    currentPlayer === onlinePlayer
                        ? "Your turn!"
                        : "Waiting for opponent...";
            }

        }, 2000);

    }
);

socket.on(
    "game-won",
    (game) => {

       gameOver = true;

        checkWin(
            game.row,
            game.column,
            game.winnerColor
        );

        renderBoard();

        messageElement.textContent =
            game.winnerColor === onlinePlayer
                ? "🏆 You won!"
                : "💀 You lost!";

        console.log(
            "🏆 Game won:",
            game
        );

    }
);

socket.on(
    "game-draw",
    () => {

        gameOver = true;

        messageElement.textContent =
            "🤝 It's a draw!";

        console.log(
            "🤝 Game draw"
        );

    }
);

socket.on(
    "opponent-disconnected",
    () => {

        gameOver = true;

        onlineGameActive = false;

        messageElement.textContent =
            "🚪 Your opponent left the game.";

        console.log(
            "🚪 Opponent disconnected"
        );

    }
);

socket.on(
    "game-start",
    (game) => {

        currentGameCode = game.code;

onlineModal.style.display =
    "none";

onlineModal.classList.remove(
    "show"
);

        leaveGameButton.textContent =
    "🚪 Leave Game";

    leaveGameButton.style.display =
    "block";

        gamePlayer1 = game.player1;
gamePlayer2 = game.player2;

board = [];

createBoard();

gameOver = false;

botThinking = false;

winningLines = [];

winningDirections = [];

winningPieces = [];

lastPlacedPiece = null;

currentPlayer = "red";

        if(socket.id === game.player1){

    onlinePlayer = "red";

}
else if(socket.id === game.player2){

    onlinePlayer = "yellow";

}

if(onlinePlayer === "red"){

    messageElement.textContent =
        "Your turn!";

}
else if(onlinePlayer === "yellow"){

    messageElement.textContent =
        "Waiting for Red...";

}

turnPieceElement.textContent =
    "🔴";

        onlineModal.style.display = "none";

        console.log(
            "🎮 Game started:",
            game
        );

        gameMode =
            "online";

            onlineGameActive = true;

        gameModeElement.textContent =
            "Online 2 Player";

            onlineModeButton.classList.add(
    "active"
);

localModeButton.classList.remove(
    "active"
);

botModeButton.classList.remove(
    "active"
);

    }
);

    let lastPlacedPiece = null;

    let winningPieces = [];

let winningLines = [];

let winningDirections = [];

const ROWS = 6;
const COLUMNS = 7;


let board = [];

let currentPlayer = "red";

let onlinePlayer = null;

let gamePlayer1 = null;

let gamePlayer2 = null;

let gameOver = false;

let gameMode = "local";

let botThinking = false;

let botDifficulty = "medium";

localModeButton.addEventListener(
"click",
() => {

    if(onlineGameActive){
        return;
    }

    gameMode = "local";

    localModeButton.classList.add(
        "active"
    );

    botModeButton.classList.remove(
        "active"
    );

    onlineModeButton.classList.remove(
        "active"
    );

    gameModeElement.textContent =
        "Local 2 Player";

    startGame();

}
);


botModeButton.addEventListener(
"click",
() => {

    if(onlineGameActive){
        return;
    }

    difficultyModal.classList.add(
        "show"
    );

}
);

onlineModeButton.addEventListener(
    "click",
    () => {

        // Reset Online menu state
        createdGameCode = null;
        currentGameCode = null;

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "block";

        joinGameArea.style.display =
            "none";

        gameCodeArea.innerHTML = "";

        gameCodeInput.value = "";

        leaveGameButton.style.display =
            "none";

        leaveGameButton.textContent =
            "🚪 Leave Game";

        onlineModal.style.display =
            "flex";

        onlineModal.classList.add(
            "show"
        );

    }
);

closeOnlineButton.addEventListener(
    "click",
    () => {

        onlineModal.classList.remove(
            "show"
        );

        onlineModal.style.display =
            "none";

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "block";

        joinGameArea.style.display =
            "none";

        leaveGameButton.style.display =
            "none";

        gameCodeArea.innerHTML = "";

        gameCodeInput.value = "";

    }
);

leaveGameButton.addEventListener(
    "click",
    () => {

        // =========================
        // REVOKE WAITING GAME
        // =========================

        if(
            createdGameCode &&
            !currentGameCode
        ){

            socket.emit(
                "revoke-game",
                createdGameCode
            );

            return;
        }


        // =========================
        // LEAVE ACTIVE GAME
        // =========================

        if(!currentGameCode){
            return;
        }

        socket.emit(
            "leave-game",
            currentGameCode
        );

        currentGameCode = null;
createdGameCode = null;

onlinePlayer = null;
gamePlayer1 = null;
gamePlayer2 = null;

onlineGameActive = false;

gameMode = "local";

        onlineModeButton.classList.remove(
            "active"
        );

        localModeButton.classList.add(
            "active"
        );

        botModeButton.classList.remove(
            "active"
        );

        gameModeElement.textContent =
            "Local 2 Player";

        leaveGameButton.style.display =
            "none";

        leaveGameButton.textContent =
            "❌ Revoke Game";

        onlineModal.classList.remove(
            "show"
        );

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "block";

        joinGameArea.style.display =
            "none";

        gameCodeArea.innerHTML = "";

        gameCodeInput.value = "";

        startGame();

        messageElement.textContent =
            "Red's turn";

    }
);

createGameButton.addEventListener(
    "click",
    () => {

        socket.emit("create-game");

    }
);

socket.on(
    "game-created",
    (gameCode) => {

        createdGameCode =
            gameCode;

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "none";

        joinGameArea.style.display =
            "none";

        leaveGameButton.style.display =
            "block";

        leaveGameButton.textContent =
            "❌ Revoke Game";

        gameCodeArea.className =
            "success";

        gameCodeArea.innerHTML = `
            <p>🎮 Your Game Code</p>

            <strong>
                ${gameCode}
            </strong>

            <p>
                Share this code with the other player.
            </p>
        `;

    }
);

socket.on(
    "game-created",
    (gameCode) => {

        createdGameCode =
            gameCode;

            document
    .getElementById(
        "online-main-menu"
    )
    .style.display = "none";

joinGameArea.style.display =
    "none";

leaveGameButton.textContent =
    "❌ Revoke Game";

        gameCodeArea.className =
            "success";

        gameCodeArea.innerHTML = `
            <p>🎮 Your Game Code</p>

            <strong>
                ${gameCode}
            </strong>

            <p>
                Share this code with the other player.
            </p>
        `;

    }
);

socket.on(
    "game-revoked",
    () => {

        console.log("GAME REVOKED EVENT RECEIVED");

        createdGameCode = null;
        currentGameCode = null;

        leaveGameButton.style.display =
            "none";

        leaveGameButton.textContent =
            "❌ Revoke Game";

        gameCodeArea.innerHTML = "";

        onlineModal.classList.remove(
            "show"
        );

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "block";

        joinGameArea.style.display =
            "none";

        gameCodeInput.value = "";

        console.log(
            "Game revoked successfully."
        );

    }
);

joinGameButton.addEventListener(
    "click",
    () => {

        document
            .getElementById(
                "online-main-menu"
            )
            .style.display = "none";

        joinGameArea.style.display =
            "block";

        gameCodeArea.innerHTML = "";

        leaveGameButton.style.display =
            "none";

        gameCodeInput.value = "";

        gameCodeInput.focus();

    }
);

document.addEventListener(
    "click",
    (event) => {

        if(
            event.target.id !==
            "join-game-confirm"
        ){
            return;
        }

        console.log(
            "JOIN BUTTON CLICKED"
        );

        const enteredCode =
            document
                .getElementById(
                    "game-code-input"
                )
                .value
                .trim()
                .toUpperCase();

        console.log(
            "Sending join request:",
            enteredCode
        );

        socket.emit(
            "join-game",
            enteredCode
        );

    }
);

gameCodeInput.addEventListener(
    "keydown",
    (event) => {

        if(event.key === "Enter"){

            event.preventDefault();

            document
                .getElementById(
                    "join-game-confirm"
                )
                .click();

        }

    }
);

socket.on(
    "join-game-result",
    (result) => {

        if(!result.success){

            gameCodeArea.textContent =
                result.message;

            return;
        }

        gameCodeArea.textContent =
            "Game joined successfully!";

        console.log(
            "Joined game:",
            result.code
        );

    }
);

difficultyButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                botDifficulty =
                    button.dataset.difficulty;

                gameMode = "bot";

                botModeButton.classList.add(
                    "active"
                );

                localModeButton.classList.remove(
                    "active"
                );

                onlineModeButton.classList.remove(
    "active"
);

                gameModeElement.textContent =
                    "Vs Bot - " +
                    botDifficulty
                        .charAt(0)
                        .toUpperCase() +
                    botDifficulty.slice(1);

                difficultyModal.classList.remove(
                    "show"
                );

                startGame();

            }
        );

    }
);


closeDifficultyButton.addEventListener(
    "click",
    () => {

        difficultyModal.classList.remove(
            "show"
        );

    }
);


function createBoard(){

    board = [];

    for(let row = 0; row < ROWS; row++){

        board[row] = [];

        for(let column = 0; column < COLUMNS; column++){

            board[row][column] = null;

        }

    }

}

function getDropRow(column){

    for(let row = ROWS - 1; row >= 0; row--){

        if(board[row][column] === null){

            return row;

        }

    }

    return -1;

}

function renderBoard(){

    boardElement.innerHTML = "";

    for(let row = 0; row < ROWS; row++){

        for(let column = 0; column < COLUMNS; column++){

            const cell =
                document.createElement("button");

            cell.classList.add(
                "connect4-cell"
            );

            cell.dataset.column =
    column;

cell.dataset.row =
    row;

            const piece =
                board[row][column];

            if(piece){

    const pieceElement =
        document.createElement("div");

    pieceElement.classList.add(
    "connect4-piece",
    piece
);

const isWinningPiece =
    winningLines.some(
        line =>
            line.some(
                ([winningRow, winningColumn]) =>
                    winningRow === row &&
                    winningColumn === column
            )
    );

if(isWinningPiece){

    pieceElement.classList.add(
        "winning-piece"
    );

}

if(
    lastPlacedPiece &&
    lastPlacedPiece.row === row &&
    lastPlacedPiece.column === column
){

    pieceElement.classList.add(
        "new-piece"
    );

}

    pieceElement.style.setProperty(
        "--drop-distance",
        (row + 1) * 100 + "%"
    );

    cell.appendChild(
        pieceElement
    );

}


            boardElement.appendChild(
                cell
            );

        }

    }

    /* Winning lines */

winningLines.forEach(
    (winningLine, index) => {

        if(winningLine.length < 4){
            return;
        }

        const line =
            document.createElement("div");

        line.classList.add(
            "winning-line",
            winningDirections[index]
        );

        boardElement.appendChild(line);


        const firstPiece =
            winningLine[0];

        const lastPiece =
            winningLine[
                winningLine.length - 1
            ];


        const firstCell =
            boardElement.querySelector(
                `[data-row="${firstPiece[0]}"][data-column="${firstPiece[1]}"]`
            );

        const lastCell =
            boardElement.querySelector(
                `[data-row="${lastPiece[0]}"][data-column="${lastPiece[1]}"]`
            );


        if(firstCell && lastCell){

            const x1 =
                firstCell.offsetLeft +
                firstCell.offsetWidth / 2;

            const y1 =
                firstCell.offsetTop +
                firstCell.offsetHeight / 2;


            const x2 =
                lastCell.offsetLeft +
                lastCell.offsetWidth / 2;

            const y2 =
                lastCell.offsetTop +
                lastCell.offsetHeight / 2;


            const distance =
                Math.hypot(
                    x2 - x1,
                    y2 - y1
                );


            const angle =
                Math.atan2(
                    y2 - y1,
                    x2 - x1
                ) * 180 / Math.PI;


            line.style.width =
                distance + "px";

            line.style.left =
                x1 + "px";

            line.style.top =
                y1 + "px";

            line.style.transform =
                `rotate(${angle}deg)`;

        }

    }
);

    /* Column hover preview */

for(let column = 0; column < COLUMNS; column++){

    const columnCells =
        boardElement.querySelectorAll(
            `[data-column="${column}"]`
        );

    columnCells.forEach(cell => {

        cell.addEventListener(
            "mouseenter",
            () => {

                if(gameOver){
                    return;
                }

                const dropRow =
                    getDropRow(column);

                if(dropRow === -1){
                    return;
                }

                const targetCell =
                    columnCells[dropRow];

                targetCell.classList.add(
    "preview",
    "preview-" +
        (
            gameMode === "online"
                ? onlinePlayer
                : currentPlayer
        )
);

            }
        );

        cell.addEventListener(
            "mouseleave",
            () => {

                columnCells.forEach(
                    targetCell => {

                        targetCell.classList.remove(
                            "preview",
                            "preview-red",
                            "preview-yellow"
                        );

                    }
                );

            }
        );

    });

}

}


function switchPlayer(){

    currentPlayer =
        currentPlayer === "red"
            ? "yellow"
            : "red";

    turnPieceElement.textContent =
        currentPlayer === "red"
            ? "🔴"
            : "🟡";

    messageElement.textContent =
        currentPlayer === "red"
            ? "Red's turn"
            : "Yellow's turn";

}


function dropPiece(column){

    if(gameOver){
        return;
    }

console.log(
    "ONLINE TURN CHECK:",
    {
        currentPlayer: currentPlayer,
        onlinePlayer: onlinePlayer,
        socketId: socket.id,
        gamePlayer1: gamePlayer1,
        gamePlayer2: gamePlayer2
    }
);

    if(
    gameMode === "online" &&
    currentPlayer !== onlinePlayer
){

    return;
}

if(gameMode === "online"){

    socket.emit(
        "make-move",
        {
            code: currentGameCode,
            column: column
        }
    );

    return;
}

    for(
        let row = ROWS - 1;
        row >= 0;
        row--
    ){

        if(board[row][column] === null){

            board[row][column] =
                currentPlayer;

            lastPlacedPiece = {
                row: row,
                column: column
            };


            if(checkWin(
    row,
    column,
    currentPlayer
)){

    gameOver = true;

    renderBoard();

    messageElement.textContent =
        currentPlayer === "red"
            ? "🎉 Red wins!"
            : "🎉 Yellow wins!";

    if (tournamentMode) {

        finishTournamentGame(
            currentPlayer === "red"
                ? "player"
                : "bot"
        );

    }

    return;
}


            renderBoard();


            if(checkDraw()){

    gameOver = true;

    messageElement.textContent =
        "🤝 It's a draw!";

    if (tournamentMode) {

        finishTournamentGame("draw");

    }

    return;
}


            switchPlayer();

if(
    gameMode === "bot" &&
    currentPlayer === "yellow"
){

messageElement.textContent =
    "🤖 Bot is thinking...";

    botThinking = true;

    setTimeout(
        botMove,
        500
    );

}

return;

        }

    }

}


function botMove(){

    if(
        gameOver ||
        gameMode !== "bot" ||
        currentPlayer !== "yellow"
    ){

        botThinking = false;

        return;

    }

    botThinking = false;

    let bestColumn;

if(botDifficulty === "easy"){

    const goodMoves = [];

    for(
        let column = 0;
        column < COLUMNS;
        column++
    ){

        const row =
            getDropRow(column);

        if(row === -1){
            continue;
        }


        // Can the bot win?

        board[row][column] =
            "yellow";

        const botWins =
            checkWin(
                row,
                column,
                "yellow"
            );

        board[row][column] =
            null;

        winningLines = [];
        winningDirections = [];
        winningPieces = [];


        if(botWins){

            goodMoves.push({
                column: column,
                score: 100
            });

            continue;

        }


        // Does the player win here next turn?

        board[row][column] =
            "red";

        const playerWins =
            checkWin(
                row,
                column,
                "red"
            );

        board[row][column] =
            null;

        winningLines = [];
        winningDirections = [];
        winningPieces = [];


        if(playerWins){

            goodMoves.push({
                column: column,
                score: 80
            });

            continue;

        }


        // Normal move

        goodMoves.push({
            column: column,
            score:
                Math.random() * 30
        });

    }


    if(goodMoves.length > 0){

        goodMoves.sort(
            (a, b) =>
                b.score - a.score
        );

        const topMoves =
            goodMoves.slice(
                0,
                Math.min(
                    3,
                    goodMoves.length
                )
            );

        const randomIndex =
            Math.floor(
                Math.random() *
                topMoves.length
            );

        bestColumn =
            topMoves[randomIndex].column;

    }

}
else{

    bestColumn =
        getBestBotMove();

}

    if(bestColumn !== -1){

        dropPiece(bestColumn);

    }

}


function getBestBotMove(){

    let bestScore = -Infinity;

    let bestColumn = -1;

    let depth;

if(botDifficulty === "medium"){
    depth = 2;
}
else if(botDifficulty === "hard"){
    depth = 5;
}
else if(botDifficulty === "impossible"){
    depth = 6;
}
else{
    depth = 2;
}

    const moveOrder = [
    3,
    2,
    4,
    1,
    5,
    0,
    6
];

for(
    const column of moveOrder
){

        const row =
            getDropRow(column);

        if(row === -1){
            continue;
        }

        // Take a winning move immediately
board[row][column] = "yellow";

if(
    checkWin(
        row,
        column,
        "yellow"
    )
){

    board[row][column] = null;

    winningLines = [];
    winningDirections = [];
    winningPieces = [];

    return column;

}

board[row][column] = null;

winningLines = [];
winningDirections = [];
winningPieces = [];

// Block the player's winning move

board[row][column] = "red";

if(
    checkWin(
        row,
        column,
        "red"
    )
){

    board[row][column] = null;

    winningLines = [];
    winningDirections = [];
    winningPieces = [];

    return column;

}

board[row][column] = null;

winningLines = [];
winningDirections = [];
winningPieces = [];

        board[row][column] =
            "yellow";

        const score =
            minimax(
                depth - 1,
                false
            );

        board[row][column] =
            null;

        if(score > bestScore){

    bestScore =
        score;

    bestColumn =
        column;

}
else if(score === bestScore){

    if(Math.random() < 0.5){

        bestColumn =
            column;

    }

}

    }

    return bestColumn;

}


function minimax(
    depth,
    maximizingPlayer
){

    if(depth === 0){

        return evaluateBoard();

    }


    if(maximizingPlayer){

        let bestScore =
            -Infinity;

        for(
            let column = 0;
            column < COLUMNS;
            column++
        ){

            const row =
                getDropRow(column);

            if(row === -1){
                continue;
            }

            board[row][column] =
                "yellow";

            const score =
                minimax(
                    depth - 1,
                    false
                );

            board[row][column] =
                null;

            bestScore =
                Math.max(
                    bestScore,
                    score
                );

        }

        return bestScore;

    }
    else{

        let bestScore =
            Infinity;

        for(
            let column = 0;
            column < COLUMNS;
            column++
        ){

            const row =
                getDropRow(column);

            if(row === -1){
                continue;
            }

            board[row][column] =
                "red";

            const score =
                minimax(
                    depth - 1,
                    true
                );

            board[row][column] =
                null;

            bestScore =
                Math.min(
                    bestScore,
                    score
                );

        }

        return bestScore;

    }

}


function evaluateBoard(){

    let score = 0;


    // Prefer the center,
    // but don't blindly choose it.

    const centerColumn =
        Math.floor(COLUMNS / 2);

    for(
        let row = 0;
        row < ROWS;
        row++
    ){

        if(
            board[row][centerColumn] ===
            "yellow"
        ){

            score += 3;

        }

        if(
            board[row][centerColumn] ===
            "red"
        ){

            score -= 3;

        }

    }


    // Evaluate every possible
    // group of four.

    for(
        let row = 0;
        row < ROWS;
        row++
    ){

        for(
            let column = 0;
            column < COLUMNS;
            column++
        ){

            score +=
                evaluateDirection(
                    row,
                    column,
                    0,
                    1
                );

            score +=
                evaluateDirection(
                    row,
                    column,
                    1,
                    0
                );

            score +=
                evaluateDirection(
                    row,
                    column,
                    1,
                    1
                );

            score +=
                evaluateDirection(
                    row,
                    column,
                    1,
                    -1
                );

        }

    }

    return score;

}


function evaluateDirection(
    row,
    column,
    rowDirection,
    columnDirection
){

    const cells = [];


    for(let i = 0; i < 4; i++){

        const currentRow =
            row +
            rowDirection * i;

        const currentColumn =
            column +
            columnDirection * i;

        if(
            currentRow < 0 ||
            currentRow >= ROWS ||
            currentColumn < 0 ||
            currentColumn >= COLUMNS
        ){

            return 0;

        }

        cells.push(
            board[currentRow][currentColumn]
        );

    }


    const yellowCount =
        cells.filter(
            cell => cell === "yellow"
        ).length;

    const redCount =
        cells.filter(
            cell => cell === "red"
        ).length;


    if(
        yellowCount > 0 &&
        redCount > 0
    ){

        return 0;

    }


    if(yellowCount === 4){

        return 1000;

    }

    if(redCount === 4){

        return -1000;

    }

    if(yellowCount === 3){

    return 100;

}

if(yellowCount === 2){

    return 20;

}

if(redCount === 3){

    return -120;

}

if(redCount === 2){

    return -20;

}


    return 0;

}


function checkWin(
    row,
    column,
    player
){

    const directions = [

        [0, 1],

        [1, 0],

        [1, 1],

        [1, -1]

    ];

    winningLines = [];

    winningDirections = [];

    for(
        const [rowDirection, columnDirection]
        of directions
    ){

        let winningLine = [
            [row, column]
        ];

        winningLine.push(
            ...getWinningPieces(
                row,
                column,
                rowDirection,
                columnDirection,
                player
            )
        );

        winningLine.push(
            ...getWinningPieces(
                row,
                column,
                -rowDirection,
                -columnDirection,
                player
            )
        );

       if(winningLine.length >= 4){

    winningLine.sort(
        (a, b) =>
            a[0] - b[0] ||
            a[1] - b[1]
    );

    winningLines.push(
        winningLine
    );

            if(
                rowDirection === 0 &&
                columnDirection === 1
            ){

                winningDirections.push(
                    "horizontal"
                );

            }

            else if(
                rowDirection === 1 &&
                columnDirection === 0
            ){

                winningDirections.push(
                    "vertical"
                );

            }

            else if(
                rowDirection === 1 &&
                columnDirection === 1
            ){

                winningDirections.push(
                    "diagonal-down"
                );

            }

            else if(
                rowDirection === 1 &&
                columnDirection === -1
            ){

                winningDirections.push(
                    "diagonal-up"
                );

            }

        }

    }

    return winningLines.length > 0;

}          


function getWinningPieces(
    row,
    column,
    rowDirection,
    columnDirection,
    player
){

    let pieces = [];

    let currentRow =
        row + rowDirection;

    let currentColumn =
        column + columnDirection;


    while(

        currentRow >= 0 &&
        currentRow < ROWS &&
        currentColumn >= 0 &&
        currentColumn < COLUMNS &&
        board[currentRow][currentColumn] === player

    ){

        pieces.push([
            currentRow,
            currentColumn
        ]);

        currentRow += rowDirection;

        currentColumn += columnDirection;

    }

    return pieces;

}


function countPieces(
    row,
    column,
    rowDirection,
    columnDirection,
    player
){

    let count = 0;

    let currentRow =
        row + rowDirection;

    let currentColumn =
        column + columnDirection;


    while(

        currentRow >= 0 &&
        currentRow < ROWS &&
        currentColumn >= 0 &&
        currentColumn < COLUMNS &&
        board[currentRow][currentColumn] === player

    ){

        count++;

        currentRow += rowDirection;

        currentColumn += columnDirection;

    }

    return count;

}


function checkDraw(){

    for(let column = 0; column < COLUMNS; column++){

        if(board[0][column] === null){

            return false;

        }

    }

    return true;

}


boardElement.addEventListener(
    "click",
    (event) => {

        const cell =
            event.target.closest(
                ".connect4-cell"
            );

        if(!cell){
            return;
        }

        if(gameOver){
            return;
        }

        if(
    gameMode === "online" &&
    currentPlayer !== onlinePlayer
){

    return;
}

        if(
            gameMode === "bot" &&
            (
                currentPlayer !== "red" ||
                botThinking
            )
        ){

            return;

        }

        const column =
    Number(cell.dataset.column);

if(gameMode === "online"){

    socket.emit(
        "make-move",
        {
            code: currentGameCode,
            column: column
        }
    );

    return;
}

dropPiece(column);

    }
);


restartButton.addEventListener(
    "click",
    () => {

        // Online game
        if (
    gameMode === "online" &&
    currentGameCode
) {

            if (!currentGameCode) {
                return;
            }

            socket.emit(
    "restart-request",
    currentGameCode
);

messageElement.textContent =
    "🔄 Restart request sent.";

setTimeout(() => {

    if (
    gameMode === "online" &&
    currentGameCode
) {
        messageElement.textContent =
            currentPlayer === onlinePlayer
                ? "Your turn!"
                : "Waiting for opponent...";
    }

}, 2000);

return;
        }

        // Local / Bot game
        startGame();

    }
);


function startGame(){

    createBoard();

    currentPlayer = "red";

    gameOver = false;

    botThinking = false;

    winningLines = [];

winningDirections = [];

winningPieces = [];

lastPlacedPiece = null;

winningPieces = [];

winningDirection = null;

    turnPieceElement.textContent =
        "🔴";

    messageElement.textContent =
        "Red's turn";

    renderBoard();

}


startGame();

// ================= TOURNAMENT BOT MODE =================

if (tournamentMode) {

    // Automatically activate Bot mode
    if (botModeButton) {

        botModeButton.click();

    }

}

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