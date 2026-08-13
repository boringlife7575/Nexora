const { Server } = require("socket.io");

const io = new Server(3000, {
    cors: {
        origin: "*"
    }
});

const games = new Map();

function createBoard() {

    return Array.from(
        { length: 6 },
        () => Array(7).fill(null)
    );

}

function generateGameCode() {

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let code;

    do {

        code = "";

        for(let i = 0; i < 5; i++){

            code +=
                characters[
                    Math.floor(
                        Math.random() *
                        characters.length
                    )
                ];

        }

    } while(games.has(code));

    return code;
}

function checkWin(board, row, column, player){

    const directions = [
        [0, 1],   // horizontal
        [1, 0],   // vertical
        [1, 1],   // diagonal \
        [1, -1]   // diagonal /
    ];

    for(const [rowDirection, columnDirection] of directions){

        let count = 1;

        count += countPieces(
            board,
            row,
            column,
            rowDirection,
            columnDirection,
            player
        );

        count += countPieces(
            board,
            row,
            column,
            -rowDirection,
            -columnDirection,
            player
        );

        if(count >= 4){
            return true;
        }

    }

    return false;
}

function countPieces(
    board,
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
        currentRow < 6 &&
        currentColumn >= 0 &&
        currentColumn < 7 &&
        board[currentRow][currentColumn] === player
    ){

        count++;

        currentRow += rowDirection;
        currentColumn += columnDirection;

    }

    return count;
}

function checkDraw(board){

    for(let row = 0; row < 6; row++){

        for(let column = 0; column < 7; column++){

            if(board[row][column] === null){
                return false;
            }

        }

    }

    return true;
}

io.on("connection", (socket) => {

    console.log(
    "CONNECTED SOCKET:",
    socket.id
);


    // =========================
    // CREATE GAME
    // =========================

    socket.on("create-game", () => {

        const code =
            generateGameCode();

        games.set(code, {

    matchId: socket.id,

    player1: socket.id,

    player2: null,

    status: "waiting",

currentPlayer: socket.id,

board: createBoard()

});

        socket.join(code);

        socket.emit(
            "game-created",
            code
        );

        console.log(
            "Game created:",
            code
        );

    });


    // =========================
    // JOIN GAME
    // =========================

    socket.on(
    "join-game",
    (code) => {

        console.log(
            "Join request received:",
            code
        );

        console.log(
            "Games currently stored:",
            [...games.keys()]
        );

        const game =
            games.get(code);

            if(!game){

                socket.emit(
                    "join-game-result",
                    {
                        success: false,
                        message:
                            "Game not found."
                    }
                );

                return;
            }

            if(game.player2){

                socket.emit(
                    "join-game-result",
                    {
                        success: false,
                        message:
                            "Game is already full."
                    }
                );

                return;
            }

            if(game.player1 === socket.id){

                socket.emit(
                    "join-game-result",
                    {
                        success: false,
                        message:
                            "You can't join your own game."
                    }
                );

                return;
            }

            game.player2 =
                socket.id;

            game.status =
                "active";

            socket.join(code);

            socket.emit(
                "join-game-result",
                {
                    success: true,
                    code: code
                }
            );

io.to(code).emit(
    "game-start",
    {
        code: code,
        player1: game.player1,
        player2: game.player2
    }
);

            console.log(
                "Player 2 joined game:",
                code
            );

        }
    );


    // =========================
// RESTART REQUEST
// =========================

socket.on(
    "restart-request",
    (code) => {

        const game =
            games.get(code);

        if(!game){
            return;
        }

        if(
            socket.id !== game.player1 &&
            socket.id !== game.player2
        ){
            return;
        }

        const otherPlayer =
            game.player1 === socket.id
                ? game.player2
                : game.player1;

        if(!otherPlayer){
            return;
        }

        io.to(otherPlayer).emit(
            "restart-requested"
        );

        console.log(
            "Restart requested:",
            code,
            socket.id
        );

    }
);


// =========================
// RESTART DECLINED
// =========================

socket.on(
    "restart-declined",
    (code) => {

        const game =
            games.get(code);

        if(!game){
            return;
        }

        if(
            socket.id !== game.player1 &&
            socket.id !== game.player2
        ){
            return;
        }

        const otherPlayer =
            game.player1 === socket.id
                ? game.player2
                : game.player1;

        if(!otherPlayer){
            return;
        }

        io.to(otherPlayer).emit(
            "restart-declined"
        );

        console.log(
            "Restart declined:",
            code,
            socket.id
        );

    }
);

// =========================
// RESTART ACCEPTED
// =========================

socket.on(
    "restart-accepted",
    (code) => {

        const game =
            games.get(code);

        if(!game){
            return;
        }

        // Only players in this game can accept
        if(
            socket.id !== game.player1 &&
            socket.id !== game.player2
        ){
            return;
        }

        // Reset the actual server game
        game.board =
            createBoard();

        // Player 1 / Red starts again
        game.currentPlayer =
            game.player1;

        game.status =
            "active";

        console.log(
            "🔄 Game restarted:",
            code
        );

        // Tell BOTH players the new state
        io.to(code).emit(
            "game-restarted",
            {
                currentPlayer:
                    game.currentPlayer
            }
        );

    }
);


    // =========================
// MAKE MOVE
// =========================

socket.on(
    "make-move",
    (data) => {

        const {
            code,
            column
        } = data;

        const game =
            games.get(code);

        if(!game){

            socket.emit(
                "move-result",
                {
                    success: false,
                    message:
                        "Game not found."
                }
            );

            return;
        }

        if(
            socket.id !== game.player1 &&
            socket.id !== game.player2
        ){

            socket.emit(
                "move-result",
                {
                    success: false,
                    message:
                        "You are not part of this game."
                }
            );

            return;
        }

if(socket.id !== game.currentPlayer){

    socket.emit(
        "move-result",
        {
            success: false,
            message:
                "It's not your turn."
        }
    );

    return;
}

        if(
    !Number.isInteger(column) ||
    column < 0 ||
    column >= 7
){

    socket.emit(
        "move-result",
        {
            success: false,
            message:
                "Invalid column."
        }
    );

    return;
}


let placedRow = -1;

for(
    let row = 5;
    row >= 0;
    row--
){

    if(
        game.board[row][column] === null
    ){

        game.board[row][column] =
            socket.id === game.player1
                ? "red"
                : "yellow";

        placedRow = row;

        break;
    }

}


if(placedRow === -1){

    socket.emit(
        "move-result",
        {
            success: false,
            message:
                "That column is full."
        }
    );

    return;
}


console.log(
    "Move received:",
    code,
    "Column:",
    column,
    "Row:",
    placedRow,
    "Player:",
    socket.id
);

const player =
    socket.id === game.player1
        ? "red"
        : "yellow";

if(
    checkWin(
        game.board,
        placedRow,
        column,
        player
    )
){

    game.status = "finished";

    io.to(code).emit(
    "move-made",
    {
        player: socket.id,
        row: placedRow,
        column: column,
        nextPlayer: socket.id
    }
);
    
    io.to(code).emit(
        "game-won",
        {
            winner: socket.id,
            winnerColor: player,
            row: placedRow,
            column: column
        }
    );

    console.log(
        "🏆 Game won:",
        code,
        "Winner:",
        socket.id
    );

    return;
}

if(checkDraw(game.board)){

    game.status = "finished";

    io.to(code).emit(
        "move-made",
        {
            player: socket.id,
            row: placedRow,
            column: column,
            nextPlayer: socket.id
        }
    );

    io.to(code).emit(
        "game-draw"
    );

    console.log(
        "🤝 Game draw:",
        code
    );

    return;
}

game.currentPlayer =
    socket.id === game.player1
        ? game.player2
        : game.player1;

io.to(code).emit(
    "move-made",
    {
        player: socket.id,
        row: placedRow,
        column: column,
        nextPlayer: game.currentPlayer
    }
);

    }
);


// =========================
// REVOKE GAME
// =========================

socket.on("revoke-game", (code) => {

    console.log(
    "REVOKE REQUEST RECEIVED:",
    code
);

    const game = games.get(code);

    if (!game) {
        return;
    }

    // Only the game creator can revoke it
    if (game.player1 !== socket.id) {
        return;
    }

    // Only allow revoking while waiting
    if (game.status !== "waiting") {
        return;
    }

    games.delete(code);

    socket.emit("game-revoked");

    console.log(
        "Game revoked:",
        code
    );

});

// =========================
// LEAVE GAME
// =========================

socket.on(
    "leave-game",
    (code) => {

        const game =
            games.get(code);

        if(!game){
            return;
        }

        if(
            socket.id !== game.player1 &&
            socket.id !== game.player2
        ){
            return;
        }

        const otherPlayer =
            game.player1 === socket.id
                ? game.player2
                : game.player1;

        if(otherPlayer){

            io.to(otherPlayer).emit(
                "opponent-disconnected"
            );

        }

        games.delete(code);

        console.log(
            "Player left game:",
            code,
            socket.id
        );

    }
);


    // =========================
    // DISCONNECT
    // =========================

    socket.on("disconnect", () => {

    console.log(
        "A player disconnected:",
        socket.id
    );

    for(const [code, game] of games){

        if(
            game.player1 === socket.id ||
            game.player2 === socket.id
        ){

            const otherPlayer =
                game.player1 === socket.id
                    ? game.player2
                    : game.player1;

            if(otherPlayer){

                io.to(otherPlayer).emit(
                    "opponent-disconnected"
                );

            }

            games.delete(code);

            console.log(
                "Game removed:",
                code
            );

            break;
        }

    }

});
});
