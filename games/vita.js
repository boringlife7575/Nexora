/* =========================================================
   NEXORA MAHJONG
   COMPLETE GAME JAVASCRIPT
========================================================= */


/* =========================================================
   DOM ELEMENTS
========================================================= */

const game =
    document.getElementById("game");

const tray =
    document.getElementById("tray");

const trayCount =
    document.getElementById("trayCount");


/* Difficulty */

const difficultyName =
    document.getElementById(
        "difficultyName"
    );

const difficultyDescription =
    document.getElementById(
        "difficultyDescription"
    );

const difficultyStatValue =
    document.getElementById(
        "difficultyStatValue"
    );

const difficultyButtons =
    document.querySelectorAll(
        ".difficulty-button"
    );


/* Controls */

const newGameBtn =
    document.getElementById(
        "newGameBtn"
    );

const undoBtn =
    document.getElementById(
        "undoBtn"
    );

const hintBtn =
    document.getElementById(
        "hintBtn"
    );

const shuffleBtn =
    document.getElementById(
        "shuffleBtn"
    );


/* Power counters */

const undoUsesDisplay =
    document.getElementById(
        "undoUses"
    );

const hintUsesDisplay =
    document.getElementById(
        "hintUses"
    );

const shuffleUsesDisplay =
    document.getElementById(
        "shuffleUses"
    );


/* =========================================================
   CURRENT ROUND STATS
========================================================= */

const scoreDisplay =
    document.getElementById(
        "score"
    );

const pairsDisplay =
    document.getElementById(
        "pairs"
    );

const comboDisplay =
    document.getElementById(
        "combo"
    );

const currentTimeDisplay =
    document.getElementById(
        "currentTime"
    );

const remainingDisplay =
    document.getElementById(
        "remaining"
    );


/* Stat cards */

const scoreStat =
    document.getElementById(
        "scoreStat"
    );

const pairsStat =
    document.getElementById(
        "pairsStat"
    );

const comboStat =
    document.getElementById(
        "comboStat"
    );

const timeStat =
    document.getElementById(
        "timeStat"
    );

const remainingStat =
    document.getElementById(
        "remainingStat"
    );


/* =========================================================
   LIFETIME STATISTICS
========================================================= */

const totalWinsDisplay =
    document.getElementById(
        "totalWins"
    );

const totalPairsDisplay =
    document.getElementById(
        "totalPairs"
    );

const bestScoreDisplay =
    document.getElementById(
        "bestScore"
    );

const bestComboDisplay =
    document.getElementById(
        "bestCombo"
    );

const bestTimeDisplay =
    document.getElementById(
        "bestTime"
    );

const roundsPlayedDisplay =
    document.getElementById(
        "roundsPlayed"
    );


/* Wins */

const easyWinsDisplay =
    document.getElementById(
        "easyWins"
    );

const mediumWinsDisplay =
    document.getElementById(
        "mediumWins"
    );

const hardWinsDisplay =
    document.getElementById(
        "hardWins"
    );

const impossibleWinsDisplay =
    document.getElementById(
        "impossibleWins"
    );


/* Best scores */

const easyBestScoreDisplay =
    document.getElementById(
        "easyBestScore"
    );

const mediumBestScoreDisplay =
    document.getElementById(
        "mediumBestScore"
    );

const hardBestScoreDisplay =
    document.getElementById(
        "hardBestScore"
    );

const impossibleBestScoreDisplay =
    document.getElementById(
        "impossibleBestScore"
    );


/* Best times */

const easyBestTimeDisplay =
    document.getElementById(
        "easyBestTime"
    );

const mediumBestTimeDisplay =
    document.getElementById(
        "mediumBestTime"
    );

const hardBestTimeDisplay =
    document.getElementById(
        "hardBestTime"
    );

const impossibleBestTimeDisplay =
    document.getElementById(
        "impossibleBestTime"
    );


/* Lifetime cards */

const totalWinsStat =
    document.getElementById(
        "totalWinsStat"
    );

const totalPairsStat =
    document.getElementById(
        "totalPairsStat"
    );

const bestScoreStat =
    document.getElementById(
        "bestScoreStat"
    );

const bestComboStat =
    document.getElementById(
        "bestComboStat"
    );

const bestTimeStat =
    document.getElementById(
        "bestTimeStat"
    );

const roundsPlayedStat =
    document.getElementById(
        "roundsPlayedStat"
    );


/* =========================================================
   MESSAGE / POPUP
========================================================= */

const gameMessage =
    document.getElementById(
        "gameMessage"
    );

const resultIcon =
    document.getElementById(
        "resultIcon"
    );

const messageTitle =
    document.getElementById(
        "messageTitle"
    );

const messageText =
    document.getElementById(
        "messageText"
    );

const messageUndoBtn =
    document.getElementById(
        "messageUndoBtn"
    );

const messageUndoUses =
    document.getElementById(
        "messageUndoUses"
    );

const messageCloseBtn =
    document.getElementById(
        "messageCloseBtn"
    );

const playAgainBtn =
    document.getElementById(
        "playAgainBtn"
    );


/* =========================================================
   CONSTANTS
========================================================= */

const TRAY_SIZE = 4;

const MAX_HISTORY = 50;

const STORAGE_KEY =
    "nexora_mahjong_time_stats_v1";


/* =========================================================
   TILE SYMBOLS
========================================================= */

const TILE_SYMBOLS = [

    "🍒", "🍒",
    "🍋", "🍋",
    "🍊", "🍊",
    "🍇", "🍇",
    "🍉", "🍉",
    "🥝", "🥝",
    "🍎", "🍎",
    "🍑", "🍑",
    "🥭", "🥭",
    "🍓", "🍓",
    "🍍", "🍍",
    "🥥", "🥥",
    "🍏", "🍏",
    "🍌", "🍌",
    "🍈", "🍈",
    "🥕", "🥕",
    "🌽", "🌽",
    "🥔", "🥔",
    "🍄", "🍄",
    "🌶️", "🌶️",
    "🥒", "🥒",
    "🫐", "🫐",
    "🍐", "🍐",
    "🥑", "🥑"

];


/* =========================================================
   DIFFICULTY DEFINITIONS
========================================================= */

const DIFFICULTIES = {


    /* =====================================================
       EASY
       12 tiles
    ====================================================== */

    easy: {

        name: "Easy",

        description:
            "Relaxed board with fewer layers.",

        powerUses: 1,

        scoreMultiplier: 1,

        layout: [

            [-2, -1, 0],
            [-1, -1, 0],
            [0, -1, 0],
            [1, -1, 0],

            [-2, 0, 0],
            [-1, 0, 0],
            [0, 0, 0],
            [1, 0, 0],

            [-2, 1, 0],
            [-1, 1, 0],
            [0, 1, 0],
            [1, 1, 0]

        ]

    },


    /* =====================================================
       MEDIUM
       24 tiles
    ====================================================== */

    medium: {

        name: "Medium",

        description:
            "A wider connected board with a second layer.",

        powerUses: 1,

        scoreMultiplier: 1.5,

        layout: [

            /* Bottom layer: 16 */

            [-2, -2, 0],
            [-1, -2, 0],
            [0, -2, 0],
            [1, -2, 0],

            [-2, -1, 0],
            [-1, -1, 0],
            [0, -1, 0],
            [1, -1, 0],

            [-2, 0, 0],
            [-1, 0, 0],
            [0, 0, 0],
            [1, 0, 0],

            [-2, 1, 0],
            [-1, 1, 0],
            [0, 1, 0],
            [1, 1, 0],


            /* Upper layer: 8 */

            [-1.5, -1.5, 1],
            [-0.5, -1.5, 1],
            [0.5, -1.5, 1],
            [1.5, -1.5, 1],

            [-1.5, 0.5, 1],
            [-0.5, 0.5, 1],
            [0.5, 0.5, 1],
            [1.5, 0.5, 1]

        ]

    },


    /* =====================================================
       HARD
       48 tiles
    ====================================================== */

    hard: {

        name: "Hard",

        description:
            "Three dense layers with tighter blocking.",

        powerUses: 1,

        scoreMultiplier: 2,

        layout: [

            /* Layer 0: 24 */

            [-3, -1, 0],
            [-2, -1, 0],
            [-1, -1, 0],
            [0, -1, 0],

            [1, -1, 0],
            [2, -1, 0],
            [3, -1, 0],
            [4, -1, 0],

            [-3, 0, 0],
            [-2, 0, 0],
            [-1, 0, 0],
            [0, 0, 0],

            [1, 0, 0],
            [2, 0, 0],
            [3, 0, 0],
            [4, 0, 0],

            [-3, 1, 0],
            [-2, 1, 0],
            [-1, 1, 0],
            [0, 1, 0],

            [1, 1, 0],
            [2, 1, 0],
            [3, 1, 0],
            [4, 1, 0],


            /* Layer 1: 16 */

            [-1.5, -1.5, 1],
            [-0.5, -1.5, 1],
            [0.5, -1.5, 1],
            [1.5, -1.5, 1],

            [-1.5, -0.5, 1],
            [-0.5, -0.5, 1],
            [0.5, -0.5, 1],
            [1.5, -0.5, 1],

            [-1.5, 0.5, 1],
            [-0.5, 0.5, 1],
            [0.5, 0.5, 1],
            [1.5, 0.5, 1],

            [-1.5, 1.5, 1],
            [-0.5, 1.5, 1],
            [0.5, 1.5, 1],
            [1.5, 1.5, 1],


            /* Layer 2: 8 */

            [-1.5, -0.5, 2],
            [-0.5, -0.5, 2],
            [0.5, -0.5, 2],
            [1.5, -0.5, 2],

            [-1.5, 0.5, 2],
            [-0.5, 0.5, 2],
            [0.5, 0.5, 2],
            [1.5, 0.5, 2]

        ]

    },


    /* =====================================================
       IMPOSSIBLE
       100 tiles
    ====================================================== */

    impossible: {

        name: "Impossible",

        description:
            "Four dense layers with only four tray slots.",

        powerUses: 2,

        scoreMultiplier: 3,

        layout: [

            /* Layer 0: 35 */

            [-3, -2, 0],
            [-2, -2, 0],
            [-1, -2, 0],
            [0, -2, 0],
            [1, -2, 0],
            [2, -2, 0],
            [3, -2, 0],

            [-3, -1, 0],
            [-2, -1, 0],
            [-1, -1, 0],
            [0, -1, 0],
            [1, -1, 0],
            [2, -1, 0],
            [3, -1, 0],

            [-3, 0, 0],
            [-2, 0, 0],
            [-1, 0, 0],
            [0, 0, 0],
            [1, 0, 0],
            [2, 0, 0],
            [3, 0, 0],

            [-3, 1, 0],
            [-2, 1, 0],
            [-1, 1, 0],
            [0, 1, 0],
            [1, 1, 0],
            [2, 1, 0],
            [3, 1, 0],

            [-3, 2, 0],
            [-2, 2, 0],
            [-1, 2, 0],
            [0, 2, 0],
            [1, 2, 0],
            [2, 2, 0],
            [3, 2, 0],


            /* Layer 1: 24 */

            [-2.5, -1.5, 1],
            [-1.5, -1.5, 1],
            [-0.5, -1.5, 1],
            [0.5, -1.5, 1],
            [1.5, -1.5, 1],
            [2.5, -1.5, 1],

            [-2.5, -0.5, 1],
            [-1.5, -0.5, 1],
            [-0.5, -0.5, 1],
            [0.5, -0.5, 1],
            [1.5, -0.5, 1],
            [2.5, -0.5, 1],

            [-2.5, 0.5, 1],
            [-1.5, 0.5, 1],
            [-0.5, 0.5, 1],
            [0.5, 0.5, 1],
            [1.5, 0.5, 1],
            [2.5, 0.5, 1],

            [-2.5, 1.5, 1],
            [-1.5, 1.5, 1],
            [-0.5, 1.5, 1],
            [0.5, 1.5, 1],
            [1.5, 1.5, 1],
            [2.5, 1.5, 1],


            /* Layer 2: 25 */

            [-2, -2, 2],
            [-1, -2, 2],
            [0, -2, 2],
            [1, -2, 2],
            [2, -2, 2],

            [-2, -1, 2],
            [-1, -1, 2],
            [0, -1, 2],
            [1, -1, 2],
            [2, -1, 2],

            [-2, 0, 2],
            [-1, 0, 2],
            [0, 0, 2],
            [1, 0, 2],
            [2, 0, 2],

            [-2, 1, 2],
            [-1, 1, 2],
            [0, 1, 2],
            [1, 1, 2],
            [2, 1, 2],

            [-2, 2, 2],
            [-1, 2, 2],
            [0, 2, 2],
            [1, 2, 2],
            [2, 2, 2],


            /* Layer 3: 16 */

            [-1.5, -1.5, 3],
            [-0.5, -1.5, 3],
            [0.5, -1.5, 3],
            [1.5, -1.5, 3],

            [-1.5, -0.5, 3],
            [-0.5, -0.5, 3],
            [0.5, -0.5, 3],
            [1.5, -0.5, 3],

            [-1.5, 0.5, 3],
            [-0.5, 0.5, 3],
            [0.5, 0.5, 3],
            [1.5, 0.5, 3],

            [-1.5, 1.5, 3],
            [-0.5, 1.5, 3],
            [0.5, 1.5, 3],
            [1.5, 1.5, 3]

        ]

    }

};


/* =========================================================
   GAME STATE
========================================================= */

let currentDifficulty = "easy";

let tiles = [];

let trayTiles = [];

let score = 0;

let pairs = 0;

let combo = 0;

let history = [];

let hintTimers = [];

let roundCompleted = false;


/* =========================================================
   POWER STATE
   MUST EXIST BEFORE resetPowers/newGame
========================================================= */

let powerUses = {

    undo: 1,

    hint: 1,

    shuffle: 1

};


/* =========================================================
   TIMER STATE
========================================================= */

let timerInterval = null;

let elapsedSeconds = 0;

let timerRunning = false;


/* =========================================================
   DEFAULT LIFETIME STATS
========================================================= */

function createDefaultStats() {

    return {

        totalWins: 0,

        totalPairs: 0,

        bestScore: 0,

        bestCombo: 0,

        bestTime: 0,

        roundsPlayed: 0,

        wins: {

            easy: 0,

            medium: 0,

            hard: 0,

            impossible: 0

        },

        bestScores: {

            easy: 0,

            medium: 0,

            hard: 0,

            impossible: 0

        },

        bestTimes: {

            easy: 0,

            medium: 0,

            hard: 0,

            impossible: 0

        }

    };
}


/* =========================================================
   LIFETIME STATS
========================================================= */

let lifetimeStats =
    loadLifetimeStats();


/* =========================================================
   SAFE NUMBER
========================================================= */

function safeNumber(
    value
) {

    const number =
        Number(value);


    if (
        !Number.isFinite(number) ||
        number < 0
    ) {

        return 0;
    }


    return Math.floor(
        number
    );
}


/* =========================================================
   LOAD LIFETIME STATS
========================================================= */

function loadLifetimeStats() {

    const defaults =
        createDefaultStats();


    try {

        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (
            !saved
        ) {

            return defaults;
        }


        const parsed =
            JSON.parse(
                saved
            );


        if (
            !parsed ||
            typeof parsed !==
            "object"
        ) {

            return defaults;
        }


        return {

            totalWins:
                safeNumber(
                    parsed.totalWins
                ),

            totalPairs:
                safeNumber(
                    parsed.totalPairs
                ),

            bestScore:
                safeNumber(
                    parsed.bestScore
                ),

            bestCombo:
                safeNumber(
                    parsed.bestCombo
                ),

            bestTime:
                safeNumber(
                    parsed.bestTime
                ),

            roundsPlayed:
                safeNumber(
                    parsed.roundsPlayed
                ),

            wins: {

                easy:
                    safeNumber(
                        parsed.wins?.easy
                    ),

                medium:
                    safeNumber(
                        parsed.wins?.medium
                    ),

                hard:
                    safeNumber(
                        parsed.wins?.hard
                    ),

                impossible:
                    safeNumber(
                        parsed.wins?.impossible
                    )

            },

            bestScores: {

                easy:
                    safeNumber(
                        parsed.bestScores?.easy
                    ),

                medium:
                    safeNumber(
                        parsed.bestScores?.medium
                    ),

                hard:
                    safeNumber(
                        parsed.bestScores?.hard
                    ),

                impossible:
                    safeNumber(
                        parsed.bestScores?.impossible
                    )

            },

            bestTimes: {

                easy:
                    safeNumber(
                        parsed.bestTimes?.easy
                    ),

                medium:
                    safeNumber(
                        parsed.bestTimes?.medium
                    ),

                hard:
                    safeNumber(
                        parsed.bestTimes?.hard
                    ),

                impossible:
                    safeNumber(
                        parsed.bestTimes?.impossible
                    )

            }

        };

    } catch (error) {

        console.warn(
            "Could not load Mahjong statistics.",
            error
        );


        return defaults;
    }
}


/* =========================================================
   SAVE LIFETIME STATS
========================================================= */

function saveLifetimeStats() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(
                lifetimeStats
            )
        );

    } catch (error) {

        console.warn(
            "Could not save Mahjong statistics.",
            error
        );
    }
}


/* =========================================================
   TIME FORMAT
========================================================= */

function formatTime(
    seconds
) {

    const total =
        Math.max(
            0,
            Math.floor(
                Number(seconds) || 0
            )
        );


    const hours =
        Math.floor(
            total / 3600
        );


    const minutes =
        Math.floor(
            (
                total % 3600
            ) / 60
        );


    const secs =
        total % 60;


    if (
        hours > 0
    ) {

        return (
            String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(secs).padStart(2, "0")
        );
    }


    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
    );
}


/* =========================================================
   TIMER DISPLAY
========================================================= */

function updateTimerDisplay() {

    if (
        currentTimeDisplay
    ) {

        currentTimeDisplay.textContent =
            formatTime(
                elapsedSeconds
            );
    }
}


/* =========================================================
   START TIMER
   IMPORTANT:
   This is ONLY called after the first valid
   card click, not when a new game starts.
========================================================= */

function startTimer() {

    stopTimer();


    elapsedSeconds = 0;

    timerRunning = true;


    updateTimerDisplay();


    timerInterval =
        setInterval(
            () => {

                if (
                    !timerRunning
                ) {

                    return;
                }


                elapsedSeconds++;


                updateTimerDisplay();

            },
            1000
        );
}


/* =========================================================
   PAUSE TIMER
========================================================= */

function pauseTimer() {

    timerRunning = false;
}


/* =========================================================
   RESUME TIMER
========================================================= */

function resumeTimer() {

    /*
       Never start the timer before
       the player has made their first move.
    */

    if (
        elapsedSeconds <= 0
    ) {

        return;
    }


    if (
        roundCompleted
    ) {

        return;
    }


    if (
        timerInterval === null
    ) {

        timerInterval =
            setInterval(
                () => {

                    if (
                        !timerRunning
                    ) {

                        return;
                    }


                    elapsedSeconds++;


                    updateTimerDisplay();

                },
                1000
            );
    }


    timerRunning = true;
}


/* =========================================================
   STOP TIMER
========================================================= */

function stopTimer() {

    timerRunning = false;


    if (
        timerInterval !== null
    ) {

        clearInterval(
            timerInterval
        );


        timerInterval = null;
    }
}


/* =========================================================
   UPDATE LIFETIME STATISTICS DISPLAY
========================================================= */

function updateLifetimeStatsDisplay() {

    totalWinsDisplay.textContent =
        String(
            lifetimeStats.totalWins
        );


    totalPairsDisplay.textContent =
        String(
            lifetimeStats.totalPairs
        );


    bestScoreDisplay.textContent =
        String(
            lifetimeStats.bestScore
        );


    bestComboDisplay.textContent =
        String(
            lifetimeStats.bestCombo
        );


    bestTimeDisplay.textContent =
        lifetimeStats.bestTime > 0
            ? formatTime(
                lifetimeStats.bestTime
            )
            : "--:--";


    roundsPlayedDisplay.textContent =
        String(
            lifetimeStats.roundsPlayed
        );


    easyWinsDisplay.textContent =
        String(
            lifetimeStats.wins.easy
        );


    mediumWinsDisplay.textContent =
        String(
            lifetimeStats.wins.medium
        );


    hardWinsDisplay.textContent =
        String(
            lifetimeStats.wins.hard
        );


    impossibleWinsDisplay.textContent =
        String(
            lifetimeStats.wins.impossible
        );


    easyBestScoreDisplay.textContent =
        String(
            lifetimeStats.bestScores.easy
        );


    mediumBestScoreDisplay.textContent =
        String(
            lifetimeStats.bestScores.medium
        );


    hardBestScoreDisplay.textContent =
        String(
            lifetimeStats.bestScores.hard
        );


    impossibleBestScoreDisplay.textContent =
        String(
            lifetimeStats.bestScores.impossible
        );


    easyBestTimeDisplay.textContent =
        lifetimeStats.bestTimes.easy > 0
            ? formatTime(
                lifetimeStats.bestTimes.easy
            )
            : "--:--";


    mediumBestTimeDisplay.textContent =
        lifetimeStats.bestTimes.medium > 0
            ? formatTime(
                lifetimeStats.bestTimes.medium
            )
            : "--:--";


    hardBestTimeDisplay.textContent =
        lifetimeStats.bestTimes.hard > 0
            ? formatTime(
                lifetimeStats.bestTimes.hard
            )
            : "--:--";


    impossibleBestTimeDisplay.textContent =
        lifetimeStats.bestTimes.impossible > 0
            ? formatTime(
                lifetimeStats.bestTimes.impossible
            )
            : "--:--";
}


/* =========================================================
   RECORD ROUND START
========================================================= */

function recordRoundStarted() {

    lifetimeStats.roundsPlayed++;


    saveLifetimeStats();


    updateLifetimeStatsDisplay();


    animateStat(
        roundsPlayedStat
    );
}


/* =========================================================
   RECORD WIN
========================================================= */

function recordWin() {

    if (
        roundCompleted
    ) {

        return;
    }


    /*
       Stop first so the final time is stable.
    */

    stopTimer();


    roundCompleted = true;


    const finalTime =
        Math.max(
            1,
            elapsedSeconds
        );


    lifetimeStats.totalWins++;


    lifetimeStats.totalPairs +=
        pairs;


    lifetimeStats.wins[
        currentDifficulty
    ]++;


    if (
        score >
        lifetimeStats.bestScore
    ) {

        lifetimeStats.bestScore =
            score;
    }


    if (
        combo >
        lifetimeStats.bestCombo
    ) {

        lifetimeStats.bestCombo =
            combo;
    }


    /*
       Overall best time:
       lower is better.
    */

    if (
        lifetimeStats.bestTime === 0 ||
        finalTime <
        lifetimeStats.bestTime
    ) {

        lifetimeStats.bestTime =
            finalTime;
    }


    /*
       Best score for current difficulty.
    */

    if (
        score >
        lifetimeStats.bestScores[
            currentDifficulty
        ]
    ) {

        lifetimeStats.bestScores[
            currentDifficulty
        ] =
            score;
    }


    /*
       Best time for current difficulty.
    */

    const previousBestTime =
        lifetimeStats.bestTimes[
            currentDifficulty
        ];


    if (
        previousBestTime === 0 ||
        finalTime <
        previousBestTime
    ) {

        lifetimeStats.bestTimes[
            currentDifficulty
        ] =
            finalTime;
    }


    saveLifetimeStats();


    updateLifetimeStatsDisplay();


    animateStat(
        totalWinsStat
    );


    animateStat(
        totalPairsStat
    );


    animateStat(
        bestScoreStat
    );


    animateStat(
        bestComboStat
    );


    animateStat(
        bestTimeStat
    );
}


/* =========================================================
   CURRENT ROUND STATS
========================================================= */

function updateStats() {

    const oldScore =
        safeNumber(
            scoreDisplay.textContent
        );


    const oldPairs =
        safeNumber(
            pairsDisplay.textContent
        );


    const oldCombo =
        safeNumber(
            comboDisplay.textContent
        );


    const oldRemaining =
        safeNumber(
            remainingDisplay.textContent
        );


    const remaining =
        tiles.reduce(
            (
                total,
                tile
            ) => {

                return total +
                    (
                        tile.removed
                            ? 0
                            : 1
                    );

            },
            0
        );


    scoreDisplay.textContent =
        String(
            score
        );


    pairsDisplay.textContent =
        String(
            pairs
        );


    comboDisplay.textContent =
        String(
            combo
        );


    remainingDisplay.textContent =
        String(
            remaining
        );


    difficultyName.textContent =
        DIFFICULTIES[
            currentDifficulty
        ].name;


    difficultyDescription.textContent =
        DIFFICULTIES[
            currentDifficulty
        ].description;


    difficultyStatValue.textContent =
        DIFFICULTIES[
            currentDifficulty
        ].name;


    updateTimerDisplay();


    if (
        oldScore !== score
    ) {

        animateStat(
            scoreStat
        );
    }


    if (
        oldPairs !== pairs
    ) {

        animateStat(
            pairsStat
        );
    }


    if (
        oldCombo !== combo
    ) {

        animateStat(
            comboStat
        );
    }


    if (
        oldRemaining !==
        remaining
    ) {

        animateStat(
            remainingStat
        );
    }
}


/* =========================================================
   STAT ANIMATION
========================================================= */

function animateStat(
    element
) {

    if (
        !element
    ) {

        return;
    }


    element.classList.remove(
        "pop"
    );


    void element.offsetWidth;


    element.classList.add(
        "pop"
    );


    setTimeout(
        () => {

            element.classList.remove(
                "pop"
            );

        },
        320
    );
}


/* =========================================================
   UPDATE POWER BUTTONS
========================================================= */

function updatePowerButtons() {

    undoUsesDisplay.textContent =
        `(${powerUses.undo})`;


    hintUsesDisplay.textContent =
        `(${powerUses.hint})`;


    shuffleUsesDisplay.textContent =
        `(${powerUses.shuffle})`;


    messageUndoUses.textContent =
        `(${powerUses.undo})`;


    undoBtn.disabled =
        powerUses.undo <= 0 ||
        history.length === 0;


    hintBtn.disabled =
        powerUses.hint <= 0;


    shuffleBtn.disabled =
        powerUses.shuffle <= 0;


    messageUndoBtn.disabled =
        powerUses.undo <= 0 ||
        history.length === 0;
}


/* =========================================================
   RESET POWERS
========================================================= */

function resetPowers() {

    const amount =
        DIFFICULTIES[
            currentDifficulty
        ].powerUses;


    powerUses.undo =
        amount;


    powerUses.hint =
        amount;


    powerUses.shuffle =
        amount;


    updatePowerButtons();
}


/* =========================================================
   CHANGE DIFFICULTY
========================================================= */

function setDifficulty(
    level
) {

    if (
        !DIFFICULTIES[
            level
        ]
    ) {

        return;
    }


    currentDifficulty =
        level;


    difficultyButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.level ===
                level
            );

        }
    );


    newGame();
}


/* =========================================================
   NEW GAME
========================================================= */

function newGame() {

    /*
       Absolutely stop any previous timer.
    */

    stopTimer();


    clearHints();

    hideMessage();


    roundCompleted =
        false;


    tiles = [];

    trayTiles = [];

    history = [];


    score = 0;

    pairs = 0;

    combo = 0;


    /*
       Reset timer WITHOUT starting it.
    */

    elapsedSeconds = 0;

    timerRunning = false;


    updateTimerDisplay();


    resetPowers();


    const layout =
        DIFFICULTIES[
            currentDifficulty
        ].layout;


    const symbols =
        createSymbols(
            layout.length
        );


    layout.forEach(
        (
            position,
            index
        ) => {

            tiles.push({

                id:
                    index,

                x:
                    position[0],

                y:
                    position[1],

                z:
                    position[2],

                symbol:
                    symbols[index],

                removed:
                    false

            });

        }
    );


    recordRoundStarted();


    updateStats();


    renderTray();


    /*
       Board entry animation happens
       ONLY at the start of the round.
    */

    renderBoard(
        true
    );


    updatePowerButtons();


    /*
       IMPORTANT:
       DO NOT CALL startTimer() HERE.
       The timer starts on the first valid
       card click.
    */
}


/* =========================================================
   CREATE SYMBOLS
========================================================= */

function createSymbols(
    count
) {

    const result = [];


    while (
        result.length <
        count
    ) {

        result.push(
            ...TILE_SYMBOLS
        );
    }


    const symbols =
        result.slice(
            0,
            count
        );


    /*
       Safety for pairing.
    */

    if (
        symbols.length % 2 !==
        0
    ) {

        symbols.pop();
    }


    shuffleArray(
        symbols
    );


    return symbols;
}


/* =========================================================
   RENDER BOARD
========================================================= */

function renderBoard(
    animateInitial = false
) {

    game.innerHTML =
        "";


    const width =
        game.clientWidth;


    const height =
        game.clientHeight;


    let cellSize =
        72;


    if (
        width <= 950
    ) {

        cellSize =
            64;
    }


    if (
        width <= 700
    ) {

        cellSize =
            55;
    }


    if (
        width <= 480
    ) {

        cellSize =
            43;
    }


    const visibleTiles =
        tiles.filter(
            tile =>
                !tile.removed
        );


    if (
        visibleTiles.length ===
        0
    ) {

        return;
    }


    const minX =
        Math.min(
            ...visibleTiles.map(
                tile =>
                    tile.x
            )
        );


    const maxX =
        Math.max(
            ...visibleTiles.map(
                tile =>
                    tile.x
            )
        );


    const minY =
        Math.min(
            ...visibleTiles.map(
                tile =>
                    tile.y
            )
        );


    const maxY =
        Math.max(
            ...visibleTiles.map(
                tile =>
                    tile.y
            )
        );


    const boardWidth =
        (
            maxX -
            minX +
            1
        ) *
        cellSize;


    const boardHeight =
        (
            maxY -
            minY +
            1
        ) *
        cellSize;


    const startX =
        (
            width -
            boardWidth
        ) /
        2;


    const startY =
        (
            height -
            boardHeight
        ) /
        2;


    visibleTiles.sort(
        (
            a,
            b
        ) => {

            if (
                a.z !==
                b.z
            ) {

                return a.z -
                    b.z;
            }


            if (
                a.y !==
                b.y
            ) {

                return a.y -
                    b.y;
            }


            return a.x -
                b.x;

        }
    );


    visibleTiles.forEach(
        tile => {

            const element =
                document.createElement(
                    "div"
                );


            element.className =
                "tile";


            if (
                animateInitial
            ) {

                element.classList.add(
                    "initial"
                );
            }


            element.textContent =
                tile.symbol;


            element.dataset.tileId =
                String(
                    tile.id
                );


            if (
                !isTilePlayable(
                    tile
                )
            ) {

                element.classList.add(
                    "blocked"
                );
            }


            element.style.left =
                `${
                    startX +
                    (
                        tile.x -
                        minX
                    ) *
                    cellSize +
                    tile.z *
                    6
                }px`;


            element.style.top =
                `${
                    startY +
                    (
                        tile.y -
                        minY
                    ) *
                    cellSize -
                    tile.z *
                    6
                }px`;


            element.style.zIndex =
                tile.z *
                1000 +
                Math.round(
                    (
                        tile.y -
                        minY
                    ) *
                    10
                ) +
                Math.round(
                    tile.x -
                    minX
                );


            element.addEventListener(
                "click",
                () =>
                    handleTileClick(
                        tile
                    )
            );


            game.appendChild(
                element
            );

        }
    );
}


/* =========================================================
   TILE PLAYABILITY
========================================================= */

function isTilePlayable(
    tile
) {

    if (
        tile.removed
    ) {

        return false;
    }


    /*
       A tile is blocked if another tile
       on a higher layer overlaps it.
    */

    const covered =
        tiles.some(
            other => {

                if (
                    other.removed
                ) {

                    return false;
                }


                if (
                    other.id ===
                    tile.id
                ) {

                    return false;
                }


                if (
                    other.z <=
                    tile.z
                ) {

                    return false;
                }


                return tilesOverlap(
                    tile,
                    other
                );

            }
        );


    if (
        covered
    ) {

        return false;
    }


    /*
       A tile surrounded by neighbors
       on BOTH sides cannot be selected.
    */

    const left =
        hasNeighbor(
            tile,
            -1,
            0
        );


    const right =
        hasNeighbor(
            tile,
            1,
            0
        );


    if (
        left &&
        right
    ) {

        return false;
    }


    return true;
}


/* =========================================================
   TILE OVERLAP
========================================================= */

function tilesOverlap(
    a,
    b
) {

    return (

        Math.abs(
            a.x -
            b.x
        ) < 1 &&

        Math.abs(
            a.y -
            b.y
        ) < 1

    );
}


/* =========================================================
   NEIGHBOR
========================================================= */

function hasNeighbor(
    tile,
    dx,
    dy
) {

    return tiles.some(
        other => {

            if (
                other.removed
            ) {

                return false;
            }


            if (
                other.id ===
                tile.id
            ) {

                return false;
            }


            if (
                other.z !==
                tile.z
            ) {

                return false;
            }


            return (

                Math.abs(
                    other.x -
                    (
                        tile.x +
                        dx
                    )
                ) < 0.2 &&

                Math.abs(
                    other.y -
                    (
                        tile.y +
                        dy
                    )
                ) < 0.2

            );

        }
    );
}


/* =========================================================
   HANDLE TILE CLICK
========================================================= */

function handleTileClick(
    tile
) {

    clearHints();


    /*
       Don't allow moves after winning.
    */

    if (
        roundCompleted
    ) {

        return;
    }


    /*
       Blocked tile.
    */

    if (
        !isTilePlayable(
            tile
        )
    ) {

        combo = 0;

        updateStats();

        return;
    }


    /*
       Tray is already full.
       This does NOT start the timer.
    */

    if (
        trayTiles.length >=
        TRAY_SIZE
    ) {

        showTrayFull();

        return;
    }


    /*
       =====================================================
       THIS IS THE ONLY PLACE THAT STARTS THE TIMER.
       
       It happens AFTER confirming that the user clicked
       a playable tile.
       =====================================================
    */

    if (
        !timerRunning &&
        elapsedSeconds === 0
    ) {

        startTimer();
    }


    /*
       Save state before the actual move.
    */

    saveHistory();


    combo++;


    /*
       Animate selected tile.
    */

    const element =
        game.querySelector(
            `[data-tile-id="${tile.id}"]`
        );


    if (
        element
    ) {

        element.classList.add(
            "to-tray"
        );
    }


    /*
       Finish move after animation.
    */

    setTimeout(
        () => {

            /*
               Prevent an old animation from
               changing a newer game.
            */

            if (
                !tiles.includes(
                    tile
                )
            ) {

                return;
            }


            if (
                roundCompleted
            ) {

                return;
            }


            tile.removed =
                true;


            trayTiles.push(
                tile
            );


            const matched =
                removeTrayPairs();


            if (
                matched > 0
            ) {

                const multiplier =
                    DIFFICULTIES[
                        currentDifficulty
                    ].scoreMultiplier;


                score +=
                    Math.round(
                        (
                            matched *
                            100 +
                            combo *
                            25
                        ) *
                        multiplier
                    );


                pairs +=
                    matched;

            } else {

                score +=
                    5;
            }


            updateStats();


            renderTray();


            /*
               Re-render WITHOUT
               initial board animation.
            */

            renderBoard(
                false
            );


            updatePowerButtons();


            /*
               Check win before tray popup.
            */

            if (
                checkWin()
            ) {

                return;
            }


            /*
               Tray full.
            */

            if (
                trayTiles.length >=
                TRAY_SIZE
            ) {

                showTrayFull();

                return;
            }


            /*
               Show newly exposed tiles.
            */

            animateExposedTiles();

        },
        220
    );
}


/* =========================================================
   EXPOSED TILE ANIMATION
========================================================= */

function animateExposedTiles() {

    const playable =
        tiles.filter(
            tile =>
                !tile.removed &&
                isTilePlayable(
                    tile
                )
        );


    playable.forEach(
        tile => {

            const element =
                game.querySelector(
                    `[data-tile-id="${tile.id}"]`
                );


            if (
                !element
            ) {

                return;
            }


            element.classList.add(
                "exposed"
            );


            setTimeout(
                () => {

                    element.classList.remove(
                        "exposed"
                    );

                },
                500
            );

        }
    );
}


/* =========================================================
   REMOVE TRAY PAIRS
========================================================= */

function removeTrayPairs() {

    let removedPairs =
        0;


    let foundPair =
        true;


    while (
        foundPair
    ) {

        foundPair =
            false;


        for (
            let i = 0;
            i < trayTiles.length;
            i++
        ) {

            for (
                let j =
                    i + 1;
                j <
                    trayTiles.length;
                j++
            ) {

                if (
                    trayTiles[i].symbol ===
                    trayTiles[j].symbol
                ) {

                    trayTiles.splice(
                        j,
                        1
                    );


                    trayTiles.splice(
                        i,
                        1
                    );


                    removedPairs++;


                    foundPair =
                        true;


                    break;
                }
            }


            if (
                foundPair
            ) {

                break;
            }
        }
    }


    return removedPairs;
}


/* =========================================================
   RENDER TRAY
========================================================= */

function renderTray() {

    tray.innerHTML =
        "";


    for (
        let i = 0;
        i < TRAY_SIZE;
        i++
    ) {

        const slot =
            document.createElement(
                "div"
            );


        slot.className =
            "tray-slot";


        if (
            trayTiles[i]
        ) {

            slot.classList.add(
                "filled"
            );


            const tileElement =
                document.createElement(
                    "div"
                );


            tileElement.className =
                "tray-tile";


            tileElement.textContent =
                trayTiles[i].symbol;


            slot.appendChild(
                tileElement
            );


            /*
               Only newest slot animates.
            */

            if (
                i ===
                trayTiles.length -
                1
            ) {

                slot.classList.add(
                    "new-tile"
                );
            }
        }


        tray.appendChild(
            slot
        );
    }


    trayCount.textContent =
        `${trayTiles.length} / ${TRAY_SIZE}`;
}


/* =========================================================
   UNDO
========================================================= */

function undoMove() {

    /*
       Can't undo after win.
    */

    if (
        roundCompleted
    ) {

        return false;
    }


    /*
       Nothing saved.
       No power used.
    */

    if (
        history.length === 0
    ) {

        updatePowerButtons();

        return false;
    }


    /*
       No power.
    */

    if (
        powerUses.undo <=
        0
    ) {

        return false;
    }


    const snapshot =
        history.pop();


    if (
        !snapshot
    ) {

        return false;
    }


    /*
       Consume ONLY after successful
       snapshot retrieval.
    */

    powerUses.undo--;


    tiles =
        snapshot.tiles;


    trayTiles =
        snapshot.trayTiles;


    score =
        snapshot.score;


    pairs =
        snapshot.pairs;


    combo =
        snapshot.combo;


    clearHints();

    hideMessage();


    updateStats();

    renderTray();

    renderBoard(
        false
    );


    /*
       IMPORTANT:
       Undo must NOT start the timer before
       the first card has been played.
    */

    if (
        elapsedSeconds > 0 &&
        !roundCompleted
    ) {

        resumeTimer();
    }


    updatePowerButtons();


    return true;
}


/* =========================================================
   FIND BOARD HINT
========================================================= */

function findBoardHint() {

    const playable =
        tiles.filter(
            tile =>
                !tile.removed &&
                isTilePlayable(
                    tile
                )
        );


    for (
        let i = 0;
        i < playable.length;
        i++
    ) {

        for (
            let j =
                i + 1;
            j <
                playable.length;
            j++
        ) {

            if (
                playable[i].symbol ===
                playable[j].symbol
            ) {

                return [
                    playable[i],
                    playable[j]
                ];
            }
        }
    }


    return null;
}


/* =========================================================
   FIND TRAY HINT
========================================================= */

function findTrayHint() {

    for (
        let i = 0;
        i < trayTiles.length;
        i++
    ) {

        for (
            let j =
                i + 1;
            j <
                trayTiles.length;
            j++
        ) {

            if (
                trayTiles[i].symbol ===
                trayTiles[j].symbol
            ) {

                return [
                    trayTiles[i],
                    trayTiles[j]
                ];
            }
        }
    }


    return null;
}


/* =========================================================
   HINT
========================================================= */

function hint() {

    if (
        roundCompleted
    ) {

        return;
    }


    if (
        powerUses.hint <=
        0
    ) {

        return;
    }


    const boardHint =
        findBoardHint();


    const trayHint =
        findTrayHint();


    /*
       No valid hint.
       Don't consume.
    */

    if (
        !boardHint &&
        !trayHint
    ) {

        trayCount.style.color =
            "#ff6b6b";


        setTimeout(
            () => {

                trayCount.style.color =
                    "";

            },
            1200
        );


        return;
    }


    /*
       Valid hint.
       Consume now.
    */

    powerUses.hint--;


    clearHints();


    if (
        boardHint
    ) {

        highlightTile(
            boardHint[0]
        );


        highlightTile(
            boardHint[1]
        );


        updatePowerButtons();


        return;
    }


    /*
       Existing pair is in tray.
    */

    trayCount.style.color =
        "#ffd45c";


    setTimeout(
        () => {

            trayCount.style.color =
                "";

        },
        1500
    );


    updatePowerButtons();
}


/* =========================================================
   HIGHLIGHT TILE
========================================================= */

function highlightTile(
    tile
) {

    const element =
        game.querySelector(
            `[data-tile-id="${tile.id}"]`
        );


    if (
        !element
    ) {

        return;
    }


    element.classList.add(
        "hint"
    );


    const timer =
        setTimeout(
            () => {

                element.classList.remove(
                    "hint"
                );

            },
            1500
        );


    hintTimers.push(
        timer
    );
}


/* =========================================================
   SHUFFLE
========================================================= */

function shuffleRemaining() {

    if (
        roundCompleted
    ) {

        return;
    }


    if (
        powerUses.shuffle <=
        0
    ) {

        return;
    }


    const remainingTiles =
        tiles.filter(
            tile =>
                !tile.removed
        );


    /*
       Nothing to shuffle.
       No power used.
    */

    if (
        remainingTiles.length <
        2
    ) {

        return;
    }


    saveHistory();


    powerUses.shuffle--;


    clearHints();


    const symbols =
        remainingTiles.map(
            tile =>
                tile.symbol
        );


    shuffleArray(
        symbols
    );


    remainingTiles.forEach(
        (
            tile,
            index
        ) => {

            tile.symbol =
                symbols[index];

        }
    );


    score =
        Math.max(
            0,
            score - 25
        );


    hideMessage();


    /*
       Shuffle NEVER starts the timer.
       It only preserves the timer state.
    */

    updateStats();

    renderBoard(
        false
    );

    updatePowerButtons();
}


/* =========================================================
   SAVE HISTORY
========================================================= */

function saveHistory() {

    history.push({

        tiles:
            tiles.map(
                tile => ({
                    ...tile
                })
            ),

        trayTiles:
            trayTiles.map(
                tile => ({
                    ...tile
                })
            ),

        score,

        pairs,

        combo

    });


    if (
        history.length >
        MAX_HISTORY
    ) {

        history.shift();
    }


    updatePowerButtons();
}


/* =========================================================
   WIN CHECK
========================================================= */

function checkWin() {

    if (
        roundCompleted
    ) {

        return true;
    }


    const boardRemaining =
        tiles.some(
            tile =>
                !tile.removed
        );


    if (
        !boardRemaining &&
        trayTiles.length ===
        0
    ) {

        recordWin();

        showWin();

        return true;
    }


    return false;
}


/* =========================================================
   WIN POPUP
========================================================= */

function showWin() {

    resultIcon.textContent =
        "✓";


    resultIcon.style.color =
        "#7dffae";


    resultIcon.style.borderColor =
        "rgba(125, 255, 174, 0.28)";


    resultIcon.style.background =
        "rgba(125, 255, 174, 0.10)";


    messageTitle.textContent =
        `${
            DIFFICULTIES[
                currentDifficulty
            ].name
        } Complete!`;


    messageText.textContent =
        `Score: ${score} • Time: ${formatTime(
            elapsedSeconds
        )} • Best Combo: ${combo}`;


    messageUndoBtn.style.display =
        "none";


    messageCloseBtn.style.display =
        "none";


    playAgainBtn.style.display =
        "inline-flex";


    playAgainBtn.textContent =
        "Play Again";


    gameMessage.classList.remove(
        "hidden"
    );
}


/* =========================================================
   TRAY FULL POPUP
========================================================= */

function showTrayFull() {

    /*
       Pause the timer while popup
       is visible.
    */

    pauseTimer();


    tray.classList.remove(
        "warning"
    );


    void tray.offsetWidth;


    tray.classList.add(
        "warning"
    );


    resultIcon.textContent =
        "!";


    resultIcon.style.color =
        "#ffd45c";


    resultIcon.style.borderColor =
        "rgba(255, 212, 92, 0.35)";


    resultIcon.style.background =
        "rgba(255, 212, 92, 0.10)";


    messageTitle.textContent =
        "Tray Full";


    messageText.textContent =
        "Your four-slot holding tray is full. Undo the last move or continue the current round.";


    messageUndoBtn.style.display =
        "inline-flex";


    messageCloseBtn.style.display =
        "inline-flex";


    playAgainBtn.style.display =
        "inline-flex";


    playAgainBtn.textContent =
        "New Round";


    updatePowerButtons();


    gameMessage.classList.remove(
        "hidden"
    );
}


/* =========================================================
   HIDE MESSAGE
========================================================= */

function hideMessage() {

    gameMessage.classList.add(
        "hidden"
    );
}


/* =========================================================
   CLEAR HINTS
========================================================= */

function clearHints() {

    hintTimers.forEach(
        timer =>
            clearTimeout(
                timer
            )
    );


    hintTimers = [];


    document
        .querySelectorAll(
            ".tile.hint"
        )
        .forEach(
            element => {

                element.classList.remove(
                    "hint"
                );

            }
        );


    trayCount.style.color =
        "";
}


/* =========================================================
   SHUFFLE ARRAY
========================================================= */

function shuffleArray(
    array
) {

    for (
        let i =
            array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );


        [
            array[i],
            array[j]
        ] = [
            array[j],
            array[i]
        ];
    }
}


/* =========================================================
   DIFFICULTY EVENTS
========================================================= */

difficultyButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                setDifficulty(
                    button.dataset.level
                );

            }
        );

    }
);


/* =========================================================
   GAME BUTTONS
========================================================= */

newGameBtn.addEventListener(
    "click",
    newGame
);


undoBtn.addEventListener(
    "click",
    undoMove
);


hintBtn.addEventListener(
    "click",
    hint
);


shuffleBtn.addEventListener(
    "click",
    shuffleRemaining
);


/* =========================================================
   POPUP UNDO
========================================================= */

messageUndoBtn.addEventListener(
    "click",
    () => {

        const success =
            undoMove();


        if (
            success
        ) {

            hideMessage();


            /*
               Only resume if the timer had
               already started before the popup.
            */

            if (
                elapsedSeconds > 0 &&
                !roundCompleted
            ) {

                resumeTimer();
            }
        }

    }
);


/* =========================================================
   POPUP CONTINUE
========================================================= */

messageCloseBtn.addEventListener(
    "click",
    () => {

        hideMessage();


        /*
           Resume only after the timer has
           actually started.
        */

        if (
            elapsedSeconds > 0 &&
            !roundCompleted
        ) {

            resumeTimer();
        }

    }
);


/* =========================================================
   POPUP NEW ROUND
========================================================= */

playAgainBtn.addEventListener(
    "click",
    () => {

        newGame();

    }
);


/* =========================================================
   WINDOW RESIZE
========================================================= */

window.addEventListener(
    "resize",
    () => {

        renderBoard(
            false
        );

    }
);


/* =========================================================
   INITIAL DISPLAY
========================================================= */

updateLifetimeStatsDisplay();


setDifficulty(
    "easy"
);