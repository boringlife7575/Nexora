// ==========================
// SETTINGS
// ==========================

let BOARD_WIDTH = 5;
let BOARD_HEIGHT = 5;

let MINE_COUNT = 5;
let TOTAL_TILES = 0;
function updateBoardSize(){

    TOTAL_TILES =
        BOARD_WIDTH * BOARD_HEIGHT;

}

function setDifficulty(level){

    if(level === "beginner"){

        BOARD_WIDTH = 9;
        BOARD_HEIGHT = 9;
        MINE_COUNT = 10;

    }

    else if(level === "intermediate"){

        BOARD_WIDTH = 16;
        BOARD_HEIGHT = 16;
        MINE_COUNT = 40;

    }

    else if(level === "expert"){

        BOARD_WIDTH = 30;
        BOARD_HEIGHT = 16;
        MINE_COUNT = 99;

    }

}

// ==========================
// VARIABLES
// ==========================

const board = document.getElementById("board");


let xpAwardedThisGame = false;
let tiles = [];
let mines = [];

let started = false;

let gameOver = false;

let flags = 0;

let flagMode = false;

let time = 0;

let timerInterval = null;

let revealedTiles = 0;
let aiHints = 3;
let maxAiHints = 3;
document.getElementById("ai-count").textContent = aiHints;


// ==========================
// STATISTICS
// ==========================

let stats = JSON.parse(
    localStorage.getItem("nexoraStats")
) || {

    gamesPlayed: 0,
    wins: 0,
    losses: 0,
    bestTime: null,
    totalMinesCleared: 0,
    totalTilesRevealed: 0,
    hintsUsed: 0,
clicks: 0,
successfulClicks: 0,
totalTime: 0

};

if (typeof stats.totalTime !== "number") {
    stats.totalTime = 0;
}

let profile = JSON.parse(
    localStorage.getItem("nexoraProfile")
) || {

    xp: 0,
    level: 1,

    totalGames: 0,
    totalWins: 0,
    totalLosses: 0,

    tournamentsPlayed: 0,
    tournamentsWon: 0

};

if(!profile.games){

    profile.games = {};

}

if(!profile.games.minesweeper){

    profile.games.minesweeper = {

        played: 0,
        wins: 0,
        losses: 0

    };

}

function recordGame(game, won){

    profile.totalGames++;

    if(!profile.games[game]){

        profile.games[game] = {

            played: 0,
            wins: 0,
            losses: 0

        };

    }

    profile.games[game].played++;

    if(won){

        profile.totalWins++;

        profile.games[game].wins++;

    }
    else{

        profile.totalLosses++;

        profile.games[game].losses++;

    }

    localStorage.setItem(
        "nexoraProfile",
        JSON.stringify(profile)
    );

}

    function finishGame(game, won, xpAmount){

    recordGame(game, won);

    if(xpAmount > 0){

        addXP(xpAmount);

    }

}


function getXPForNextLevel(){

    return profile.level * 100;

}

function addXP(amount){

    let oldLevel = profile.level;

    profile.xp += amount;

    while(
        profile.xp >= getXPForNextLevel()
    ){

        profile.xp -= getXPForNextLevel();

        profile.level++;

    }

   localStorage.setItem(
    "nexoraProfile",
    JSON.stringify(profile)
);

    updateXPDisplay();

    showNotification(
    "XP Earned!",
    "+" + amount + " XP",
    "⭐"
);

    if(profile.level > oldLevel){

        showNotification(
            "Level Up!",
            "You reached Level " + profile.level + "!",
            "⭐"
        );

    }

}

    function getMinesweeperWinXP(){

    let difficulty =
        document.getElementById("difficulty").value;

    if(difficulty === "beginner"){
        return 100;
    }

    if(difficulty === "intermediate"){
        return 200;
    }

    if(difficulty === "expert"){
        return 400;
    }

    return 100;

}


function updateXPDisplay(){

    document.getElementById("player-level").textContent =
        "Level " + profile.level;

    document.getElementById("player-xp").textContent =
        profile.xp + " XP";

    let requiredXP =
        getXPForNextLevel();

    let percentage =
        (profile.xp / requiredXP) * 100;

    document.getElementById("xp-progress").style.width =
        percentage + "%";

    document.getElementById("xp-needed").textContent =
        profile.xp + " / " + requiredXP + " XP";

}


if(stats.clicks === undefined)
    stats.clicks = 0;

if(stats.successfulClicks === undefined)
    stats.successfulClicks = 0;


function saveStats(){

    localStorage.setItem(
        "nexoraStats",
        JSON.stringify(stats)
    );

}
function updateStatsDisplay(){

    document.getElementById("games-played").textContent =
        stats.gamesPlayed;

    document.getElementById("wins").textContent =
        stats.wins;

    document.getElementById("best-time").textContent =
        stats.bestTime !== null
            ? stats.bestTime + "s"
            : "--";

            let accuracy = stats.clicks > 0
    ? Math.round(
        (stats.successfulClicks / stats.clicks) * 100
      )
    : 0;

document.getElementById("accuracy").textContent =
    accuracy + "%";

    document.getElementById("losses").textContent =
    stats.losses;

    document.getElementById("tiles-revealed").textContent =
    stats.totalTilesRevealed;

    document.getElementById("hints-used").textContent =
    stats.hintsUsed;

let winRate = stats.gamesPlayed > 0
    ? Math.round(
        (stats.wins / stats.gamesPlayed) * 100
      )
    : 0;

document.getElementById("win-rate").textContent =
    winRate + "%";

    let averageTime = stats.wins > 0
    ? Math.round(stats.totalTime / stats.wins)
    : 0;

document.getElementById("average-time").textContent =
    stats.wins > 0
        ? averageTime + "s"
        : "--";

}
updateStatsDisplay();


// ==========================
// CREATE TILES
// ==========================

function createBoard() {
xpAwardedThisGame = false;
    updateBoardSize();
    board.innerHTML = "";
    tiles = [];
    mines = [];
    let tileSize;

if (BOARD_WIDTH <= 9) {

    tileSize = 45;

}
else if (BOARD_WIDTH <= 16) {

    tileSize = 30;

}
else {

    tileSize = 22;

}

board.style.gridTemplateColumns =
    `repeat(${BOARD_WIDTH}, ${tileSize}px)`;


    for (let i = 1; i <= TOTAL_TILES; i++) {


        const button = document.createElement("button");


        button.className = "mine-tile";


        button.id = i;



        button.addEventListener("click", function(){

    if(flagMode){

        flagTile(i);

    }
    else{

        clickTile(i);

    }

});
        button.addEventListener("contextmenu", function(event){

    event.preventDefault();

    flagTile(i);

});



        board.appendChild(button);



        tiles.push({

            id: i,

            mine: false,

            number: 0,

            revealed: false

        });


    }


}




// ==========================
// GENERATE MINES
// ==========================


function generateMines(firstClick) {

    tiles.forEach(tile => {

    tile.mine = false;
    tile.number = 0;
    tile.revealed = false;

});

    mines = [];


    while(mines.length < MINE_COUNT){


        let random =
            Math.floor(Math.random() * TOTAL_TILES) + 1;



        if(

            random !== firstClick &&
            !mines.includes(random)

        ){

            mines.push(random);

        }


    }



    tiles.forEach(tile => {


        if(mines.includes(tile.id)){

            tile.mine = true;

        }


    });



    calculateNumbers();


}




// ==========================
// CALCULATE NUMBERS
// ==========================


function calculateNumbers(){


    tiles.forEach(tile => {


        if(tile.mine)
            return;



        let neighbors =
            getNeighbors(tile.id);



        tile.number =
            neighbors.filter(id =>

                mines.includes(id)

            ).length;



    });


}




// ==========================
// NEIGHBORS
// ==========================


function getNeighbors(id){


    let result = [];


    let index = id - 1;


    let row = Math.floor(index / BOARD_WIDTH);

let col = index % BOARD_WIDTH;



    for(let r=-1; r<=1; r++){


        for(let c=-1; c<=1; c++){



            if(r===0 && c===0)
                continue;



            let newRow = row+r;

            let newCol = col+c;



            if(

                newRow >=0 &&
                newCol >=0 &&
                newRow < BOARD_HEIGHT &&
                newCol < BOARD_WIDTH

            ){


                result.push(

                    newRow * BOARD_WIDTH + newCol + 1

                );


            }


        }


    }


    return result;


}




// ==========================
// CLICK TILE
// ==========================


function clickTile(id){

if(gameOver)
    return;

   if(!started){

    started = true;

    generateMines(id);

    startTimer();

    stats.gamesPlayed++;

    saveStats();
    updateStatsDisplay();

}


    let tile =
        tiles.find(t => t.id === id);

let button =
    document.getElementById(id);

if(button.textContent === "🚩")
    return;

    if(tile.revealed)
        return;



    if(tile.mine){

    revealMines();

    gameOver = true;

    stats.losses++;

    recordGame("minesweeper", false);

    stats.clicks++;

    saveStats();
    updateStatsDisplay();

    setFace("😵");

    if(!xpAwardedThisGame){

    let xpReward =
        getMinesweeperLossXP();

    finishGame(
        "minesweeper",
        false,
        xpReward
    );

    xpAwardedThisGame = true;

}

    showResult(
        "💣 Game Over",
        "You hit a mine!"
    );

    return;
}


    stats.clicks++;
stats.successfulClicks++;

saveStats();

reveal(tile);

}




// ==========================
// REVEAL
// ==========================


function reveal(tile){


    if(tile.revealed)
        return;



    tile.revealed = true;

let button =
    document.getElementById(tile.id);

if(button.textContent === "🚩"){
    button.textContent = "";
    flags--;
    updateMineCounter();
}

  revealedTiles++;

stats.totalTilesRevealed++;

saveStats();
updateStatsDisplay();


    button.classList.add("revealed");



    if(tile.number > 0){


        button.textContent =
            tile.number;


    }

    else {


        getNeighbors(tile.id)

        .forEach(id => {


            let next =
                tiles.find(t => t.id === id);



            if(!next.mine){

                reveal(next);

            }

        });


    }
checkWin();

}




// ==========================
// SHOW MINES
// ==========================


function revealMines(){


    mines.forEach(id => {


        let button =
            document.getElementById(id);


        button.textContent = "💣";


        button.classList.add("mine");


    });


}




// ==========================
// RESTART
// ==========================


document
.getElementById("restart-btn")
.addEventListener("click",()=>{

   started = false;

gameOver = false;

xpAwardedThisGame = false;

flags = 0;

flagMode = false;

aiHints = maxAiHints;

document.getElementById("ai-count").textContent = aiHints;

document.getElementById("flag-mode").textContent = "🚩 Flag Mode";

document.getElementById("flag-mode").style.background = "#6b5cff";

time = 0;

revealedTiles = 0;


clearInterval(timerInterval);

timerInterval = null;

tiles = [];
mines = [];


document.getElementById("timer").textContent = "00:00";

setFace("🙂");

updateMineCounter();


createBoard();


});




// START GAME

setDifficulty("beginner");

createBoard();

document
.getElementById("difficulty")
.addEventListener("change", function(){

    setDifficulty(this.value);

    started = false;
    gameOver = false;
    xpAwardedThisGame = false;

    flags = 0;
    time = 0;
    revealedTiles = 0;

    clearInterval(timerInterval);
    timerInterval = null;

    document.getElementById("timer").textContent = "00:00";

    updateMineCounter();

    createBoard();

});



// flagging system

function flagTile(id){


    if(gameOver)
        return;


    let tile =
        tiles.find(t => t.id === id);



    if(tile.revealed)
        return;



    let button =
        document.getElementById(id);



    if(button.textContent === "🚩"){


        button.textContent = "";

        flags--;


    }

   else {

    if(flags >= MINE_COUNT)
        return;

    button.textContent = "🚩";

    flags++;

    if(tile.mine){

        stats.totalMinesCleared++;

        saveStats();

    }

}

    updateMineCounter();


}
function updateMineCounter(){


    document.getElementById("mine-count").textContent =
        flags;


}
function startTimer(){


    if(timerInterval)
        return;



    timerInterval = setInterval(()=>{


        time++;


        let minutes =
            Math.floor(time / 60);



        let seconds =
            time % 60;



        document.getElementById("timer").textContent =

            `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;



    },1000);


}

function getMinesweeperWinXP(){

    let difficulty =
        document.getElementById("difficulty").value;

    if(difficulty === "beginner"){
        return 100;
    }

    if(difficulty === "intermediate"){
        return 200;
    }

    if(difficulty === "expert"){
        return 400;
    }

    return 100;
}

function getMinesweeperLossXP(){

    if(!started)
        return 0;

    let safeTiles =
        TOTAL_TILES - MINE_COUNT;

    if(safeTiles <= 0)
        return 0;

    let progress =
        revealedTiles / safeTiles;

    if(progress >= 0.9){
        return 50;
    }

    if(progress >= 0.75){
        return 40;
    }

    if(progress >= 0.5){
        return 25;
    }

    if(progress > 0){
        return 10;
    }

    return 0;

}

function getMinesweeperWinBonusXP(){

    let bonus = 0;

    // Fast win bonus
    if(time <= 60){
        bonus += 20;
    }

    // No AI hints used
    if(aiHints === maxAiHints){
        bonus += 25;
    }

    return bonus;

}

function checkWin(){


    let safeTiles = 0;


    tiles.forEach(tile => {


        if(!tile.mine && tile.revealed){

            safeTiles++;

        }


    });



    if(safeTiles === TOTAL_TILES - MINE_COUNT){


        gameOver = true;

stats.wins++;

stats.totalTime += time;

if(
    stats.bestTime === null ||
    time < stats.bestTime
){

    stats.bestTime = time;

}

saveStats();
updateStatsDisplay();

setFace("😎");

        clearInterval(timerInterval);

        if(!xpAwardedThisGame){

    let xpReward =
        getMinesweeperWinXP();

    let bonusXP =
        getMinesweeperWinBonusXP();

    finishGame(
        "minesweeper",
        true,
        xpReward + bonusXP
    );

    xpAwardedThisGame = true;

}


        showResult(
            "🏆 You Win!",
            "Congratulations!"
        );


    }


}
function showResult(title, message){


    clearInterval(timerInterval);


    const modal =
        document.getElementById("result-modal");


    document.getElementById("result-title")
        .textContent = title;


    document.getElementById("result-message")
        .textContent = message;


    modal.style.display = "flex";


}
document
.getElementById("play-again")
.addEventListener("click",()=>{


    document.getElementById("result-modal")
    .style.display="none";


    started = false;

    gameOver = false;

    flags = 0;

flagMode = false;

aiHints = maxAiHints;

document.getElementById("ai-count").textContent = aiHints;

document.getElementById("flag-mode").textContent = "🚩 Flag Mode";

document.getElementById("flag-mode").style.background = "#6b5cff";

time = 0;
    revealedTiles = 0;


    clearInterval(timerInterval);

    timerInterval = null;


    document.getElementById("timer")
    .textContent="00:00";

    setFace("🙂");

    updateMineCounter();


    createBoard();


});
function setFace(face){

    document.getElementById("restart-btn").textContent = face;

}
document.addEventListener("mousedown", () => {

    if (!gameOver) {

        setFace("😮");

    }

});

document.addEventListener("mouseup", () => {

    if (!gameOver) {

        setFace("🙂");

    }

});
document
.getElementById("flag-mode")
.addEventListener("click",()=>{

    flagMode = !flagMode;


    let button =
        document.getElementById("flag-mode");


    if(flagMode){

        button.textContent = "🚩 Flag Mode: ON";

        button.style.background = "#ff4d6d";

    }
    else{

        button.textContent = "🚩 Flag Mode";

        button.style.background = "#6b5cff";

    }

});

document
.getElementById("difficulty")
.addEventListener("change",()=>{

    let difficulty =
        document.getElementById("difficulty").value;


    if(difficulty === "beginner"){

        maxAiHints = 3;

    }


    if(difficulty === "intermediate"){

        maxAiHints = 5;

    }


    if(difficulty === "expert"){

        maxAiHints = 8;

    }


    aiHints = maxAiHints;


    document.getElementById("ai-count").textContent =
        aiHints;

});


document
.getElementById("ai-hint")
.addEventListener("click",()=>{

    giveHint();

});

function findSafeTiles(){

    let safeTiles = [];


    tiles.forEach(tile=>{


        if(!tile.revealed)
            return;



        let neighbors =
            getNeighbors(tile.id);


        let hiddenTiles =
            neighbors.filter(id=>{


                let t =
                    tiles.find(tile=>tile.id === id);


                let btn =
                    document.getElementById(id);


                return(
                    !t.revealed &&
                    btn.textContent !== "🚩"
                );


            });



        let flagCount =
            neighbors.filter(id=>{


                let btn =
                    document.getElementById(id);


                return btn.textContent === "🚩";


            }).length;



        // all mines already flagged,
        // remaining hidden tiles are safe

        if(flagCount === tile.number){


            safeTiles.push(...hiddenTiles);


        }


    });



    return [...new Set(safeTiles)];

}


function findMineTiles(){

    let mineTiles = [];


    tiles.forEach(tile=>{


        if(!tile.revealed)
            return;


        if(tile.number === 0)
            return;


        let neighbors =
            getNeighbors(tile.id);


        let hidden =
            neighbors.filter(id=>{


                let next =
                    tiles.find(t=>t.id === id);


                let button =
                    document.getElementById(id);


                return(
                    !next.revealed &&
                    button.textContent !== "🚩"
                );


            });



        let flagged =
            neighbors.filter(id=>{


                let button =
                    document.getElementById(id);


                return button.textContent === "🚩";


            }).length;



        // all remaining hidden tiles are mines

        if(
            tile.number - flagged === hidden.length &&
            hidden.length > 0
        ){

            mineTiles.push(...hidden);

        }


    });



    return [...new Set(mineTiles)];

}

function showNotification(title, message, icon = "⚠️"){

    let notification =
        document.getElementById("game-notification");

    let notificationTitle =
        document.getElementById("notification-title");

    let notificationMessage =
        document.getElementById("notification-message");

    let notificationIcon =
        document.getElementById("notification-icon");


    notificationTitle.textContent = title;

    notificationMessage.textContent = message;

    notificationIcon.textContent = icon;


    notification.classList.add("show");


    setTimeout(()=>{

        notification.classList.remove("show");

    },3000);

}

function giveHint(){

    if(!started || gameOver)
        return;

     let hint;
let hintType;
let hintReason;


    if(aiHints <= 0){

        showNotification(
    "AI Hints",
    "No AI hints remaining!",
    "⚠️"
);

        return;

    }


   let safeMoves = findSafeTiles();

let mineMoves = findMineTiles();


if(
    safeMoves.length === 0 &&
    mineMoves.length === 0
){

   showNotification(
    "AI Hint",
    "I couldn't find a guaranteed move.",
    "🤔"
);
    return;

}


 if(safeMoves.length > 0){

    let id =
        safeMoves[
            Math.floor(
                Math.random() * safeMoves.length
            )
        ];

    hint =
        tiles.find(t=>t.id === id);

    hintType = "safe";
    hintReason =
    "All nearby mines have already been flagged.";

}

else{


    let id =
        mineMoves[
            Math.floor(
                Math.random() * mineMoves.length
            )
        ];

    hint =
        tiles.find(t=>t.id === id);

    hintType = "mine";
    hintReason =
    "The nearby numbers indicate this tile is a mine.";

}

let hintButton =
    document.getElementById(hint.id);

if(!hintButton){
    return;
}



aiHints--;

stats.hintsUsed++;

saveStats();
updateStatsDisplay();
document.getElementById("ai-count").textContent =
    aiHints;
    let aiButton =
    document.getElementById("ai-hint");

aiButton.disabled = true;

aiButton.textContent = "💡 Thinking...";

if(hintType === "safe"){

    hintButton.style.boxShadow =
        "0 0 25px #00ff88";

    showNotification(
    "AI Hint",
    hintReason,
    "🟢"
);

}
else{

    hintButton.style.boxShadow =
        "0 0 25px #ff3333";

    showNotification(
    "AI Warning",
    hintReason,
    "🔴"
);

}

setTimeout(function(){

    hintButton.style.boxShadow = "";

    aiButton.disabled = false;

    aiButton.innerHTML =
        '💡 AI Hint (<span id="ai-count">' +
        aiHints +
        '</span>)';

}, 2000);
return;
}
updateXPDisplay();