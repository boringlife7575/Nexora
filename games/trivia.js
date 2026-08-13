/* =========================================================
   NEXORA TRIVIA
   =========================================================
   Uses shared.js for the global Nexora XP / leveling system.
   shared.js must be loaded before this file.
========================================================= */

const TOTAL_QUESTIONS = 10;
const QUESTION_TIME = 15;

const questionNumberElement = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressBar = document.getElementById("progress-bar");
const streakDisplay = document.getElementById("streak-display");
const backButton = document.getElementById("back-btn");

let gameQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let currentStreak = 0;
let bestStreak = 0;
let timeLeft = QUESTION_TIME;
let timer = null;
let questionLocked = false;


/* =========================================================
   QUESTION DATABASE
========================================================= */

const questionBank = [
    {
        question: "What is the capital of France?",
        answers: ["Paris", "Madrid", "Rome", "Berlin"],
        correct: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Mars", "Venus", "Jupiter", "Mercury"],
        correct: "Mars"
    },
    {
        question: "How many continents are there?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic", "Indian", "Pacific", "Arctic"],
        correct: "Pacific"
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        correct: "Carbon dioxide"
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: ["Ag", "Au", "Fe", "Gd"],
        correct: "Au"
    },
    {
        question: "How many sides does a hexagon have?",
        answers: ["5", "6", "7", "8"],
        correct: "6"
    },
    {
        question: "Who wrote Romeo and Juliet?",
        answers: [
            "Charles Dickens",
            "William Shakespeare",
            "Mark Twain",
            "Jane Austen"
        ],
        correct: "William Shakespeare"
    },
    {
        question: "What is the fastest land animal?",
        answers: ["Lion", "Cheetah", "Horse", "Leopard"],
        correct: "Cheetah"
    },
    {
        question: "Which country is famous for the pyramids of Giza?",
        answers: ["Egypt", "Mexico", "Greece", "Turkey"],
        correct: "Egypt"
    },
    {
        question: "What is 12 × 8?",
        answers: ["86", "96", "108", "112"],
        correct: "96"
    },
    {
        question: "Which is the smallest prime number?",
        answers: ["0", "1", "2", "3"],
        correct: "2"
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: ["Earth", "Saturn", "Jupiter", "Neptune"],
        correct: "Jupiter"
    },
    {
        question: "Which organ pumps blood around the human body?",
        answers: ["Lung", "Brain", "Heart", "Liver"],
        correct: "Heart"
    },
    {
        question: "What is the capital of Japan?",
        answers: ["Seoul", "Tokyo", "Beijing", "Kyoto"],
        correct: "Tokyo"
    },
    {
        question: "Which animal is known as the King of the Jungle?",
        answers: ["Tiger", "Lion", "Elephant", "Gorilla"],
        correct: "Lion"
    },
    {
        question: "How many players are on a soccer team on the field?",
        answers: ["9", "10", "11", "12"],
        correct: "11"
    },
    {
        question: "Which language is primarily spoken in Brazil?",
        answers: ["Spanish", "Portuguese", "French", "Italian"],
        correct: "Portuguese"
    },
    {
        question: "What is the freezing point of water in Celsius?",
        answers: ["0°C", "10°C", "32°C", "100°C"],
        correct: "0°C"
    },
    {
        question: "Which instrument has black and white keys?",
        answers: ["Guitar", "Violin", "Piano", "Flute"],
        correct: "Piano"
    },
    {
        question: "What is the largest mammal?",
        answers: ["Elephant", "Blue whale", "Giraffe", "Orca"],
        correct: "Blue whale"
    },
    {
        question: "Which planet is closest to the Sun?",
        answers: ["Venus", "Earth", "Mercury", "Mars"],
        correct: "Mercury"
    },
    {
        question: "How many days are in a leap year?",
        answers: ["364", "365", "366", "367"],
        correct: "366"
    },
    {
        question: "What is the capital of Italy?",
        answers: ["Milan", "Venice", "Rome", "Naples"],
        correct: "Rome"
    },
    {
        question: "Which metal is liquid at room temperature?",
        answers: ["Iron", "Mercury", "Copper", "Aluminum"],
        correct: "Mercury"
    },
    {
        question: "What is the square root of 81?",
        answers: ["7", "8", "9", "10"],
        correct: "9"
    },
    {
        question: "Which ocean is between Africa and Australia?",
        answers: ["Atlantic", "Pacific", "Indian", "Arctic"],
        correct: "Indian"
    },
    {
        question: "Who painted the Mona Lisa?",
        answers: [
            "Van Gogh",
            "Leonardo da Vinci",
            "Picasso",
            "Michelangelo"
        ],
        correct: "Leonardo da Vinci"
    },
    {
        question: "Which bird is famous for being unable to fly?",
        answers: ["Eagle", "Penguin", "Falcon", "Swallow"],
        correct: "Penguin"
    },
    {
        question: "What is the currency of Japan?",
        answers: ["Won", "Yuan", "Yen", "Ringgit"],
        correct: "Yen"
    },
    {
        question: "Which planet has the most prominent ring system?",
        answers: ["Mars", "Saturn", "Venus", "Mercury"],
        correct: "Saturn"
    },
    {
        question: "How many bones are in the typical adult human body?",
        answers: ["196", "206", "216", "226"],
        correct: "206"
    },
    {
        question: "What is the largest desert in the world?",
        answers: [
            "Sahara",
            "Gobi",
            "Antarctic Desert",
            "Arabian Desert"
        ],
        correct: "Antarctic Desert"
    },
    {
        question: "Which country gifted the Statue of Liberty to the United States?",
        answers: ["France", "Spain", "Italy", "Canada"],
        correct: "France"
    },
    {
        question: "What is H2O commonly called?",
        answers: ["Hydrogen", "Water", "Oxygen", "Salt"],
        correct: "Water"
    },
    {
        question: "Which continent is Egypt primarily located in?",
        answers: ["Asia", "Africa", "Europe", "South America"],
        correct: "Africa"
    },
    {
        question: "How many colors are traditionally in a rainbow?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "What is the capital of Canada?",
        answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        correct: "Ottawa"
    },
    {
        question: "Which animal is the largest living land animal?",
        answers: [
            "Rhino",
            "Hippopotamus",
            "African elephant",
            "Giraffe"
        ],
        correct: "African elephant"
    },
    {
        question: "What is 15 squared?",
        answers: ["125", "200", "225", "250"],
        correct: "225"
    },
    {
        question: "Which planet is famous for its Great Red Spot?",
        answers: ["Jupiter", "Saturn", "Neptune", "Uranus"],
        correct: "Jupiter"
    },
    {
        question: "What is the hardest natural substance?",
        answers: ["Iron", "Diamond", "Quartz", "Granite"],
        correct: "Diamond"
    },
    {
        question: "Which country has the city of Barcelona?",
        answers: ["Portugal", "Spain", "Italy", "France"],
        correct: "Spain"
    },
    {
        question: "How many hours are in one day?",
        answers: ["12", "24", "36", "48"],
        correct: "24"
    },
    {
        question: "Which vitamin is mainly produced by the skin in sunlight?",
        answers: [
            "Vitamin A",
            "Vitamin B12",
            "Vitamin C",
            "Vitamin D"
        ],
        correct: "Vitamin D"
    },
    {
        question: "What is the capital of Germany?",
        answers: ["Munich", "Berlin", "Frankfurt", "Hamburg"],
        correct: "Berlin"
    },
    {
        question: "Which animal is known for changing its color to blend in?",
        answers: ["Chameleon", "Zebra", "Kangaroo", "Penguin"],
        correct: "Chameleon"
    },
    {
        question: "What is the largest organ of the human body?",
        answers: ["Heart", "Skin", "Liver", "Brain"],
        correct: "Skin"
    },
    {
        question: "Which planet is known for its blue color and strong winds?",
        answers: ["Neptune", "Mars", "Venus", "Mercury"],
        correct: "Neptune"
    },
    {
        question: "What is the main language spoken in Spain?",
        answers: ["Italian", "Spanish", "Portuguese", "French"],
        correct: "Spanish"
    },
    {
        question: "How many degrees are in a right angle?",
        answers: ["45", "90", "180", "360"],
        correct: "90"
    },
    {
        question: "Which ancient civilization built Machu Picchu?",
        answers: ["Romans", "Aztecs", "Inca", "Vikings"],
        correct: "Inca"
    },
    {
        question: "What is the capital of Australia?",
        answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correct: "Canberra"
    },
    {
        question: "Which sea separates Europe and Africa?",
        answers: [
            "Red Sea",
            "Mediterranean Sea",
            "Black Sea",
            "Baltic Sea"
        ],
        correct: "Mediterranean Sea"
    },
    {
        question: "What is the closest star to Earth?",
        answers: [
            "Sirius",
            "The Sun",
            "Polaris",
            "Proxima Centauri"
        ],
        correct: "The Sun"
    },
    {
        question: "Which animal is known for having a long trunk?",
        answers: ["Elephant", "Tapir", "Anteater", "Walrus"],
        correct: "Elephant"
    },
    {
        question: "What is 144 divided by 12?",
        answers: ["10", "11", "12", "14"],
        correct: "12"
    },
    {
        question: "Which country is shaped roughly like a boot?",
        answers: ["Greece", "Italy", "Chile", "Portugal"],
        correct: "Italy"
    },
    {
        question: "What is the capital of South Korea?",
        answers: ["Seoul", "Busan", "Tokyo", "Pyongyang"],
        correct: "Seoul"
    },
    {
        question: "Which force keeps planets in orbit around the Sun?",
        answers: ["Magnetism", "Gravity", "Friction", "Electricity"],
        correct: "Gravity"
    },
    {
        question: "How many letters are in the English alphabet?",
        answers: ["24", "25", "26", "27"],
        correct: "26"
    },
    {
        question: "Which animal is the fastest bird in a dive?",
        answers: [
            "Eagle",
            "Peregrine falcon",
            "Ostrich",
            "Hawk"
        ],
        correct: "Peregrine falcon"
    },
    {
        question: "What is the capital of Greece?",
        answers: ["Athens", "Sparta", "Thessaloniki", "Patras"],
        correct: "Athens"
    },
    {
        question: "Which element has the chemical symbol O?",
        answers: ["Gold", "Oxygen", "Osmium", "Iron"],
        correct: "Oxygen"
    },
    {
        question: "What is the largest continent by area?",
        answers: ["Africa", "Asia", "Europe", "North America"],
        correct: "Asia"
    },
    {
        question: "Which sport uses a racket and a shuttlecock?",
        answers: [
            "Tennis",
            "Badminton",
            "Squash",
            "Table tennis"
        ],
        correct: "Badminton"
    },
    {
        question: "What is the capital of China?",
        answers: ["Shanghai", "Beijing", "Hong Kong", "Shenzhen"],
        correct: "Beijing"
    },
    {
        question: "Which planet is known for rotating on its side?",
        answers: ["Uranus", "Mars", "Earth", "Venus"],
        correct: "Uranus"
    },
    {
        question: "How many sides does an octagon have?",
        answers: ["6", "7", "8", "9"],
        correct: "8"
    },
    {
        question: "Which country is home to the Eiffel Tower?",
        answers: ["Belgium", "France", "Switzerland", "Austria"],
        correct: "France"
    },
    {
        question: "What is the boiling point of water at sea level?",
        answers: ["50°C", "75°C", "100°C", "120°C"],
        correct: "100°C"
    },
    {
        question: "Which mammal can fly?",
        answers: ["Bat", "Flying squirrel", "Penguin", "Ostrich"],
        correct: "Bat"
    },
    {
        question: "What is the capital of Egypt?",
        answers: ["Alexandria", "Giza", "Cairo", "Luxor"],
        correct: "Cairo"
    },
    {
        question: "Which scientist is associated with the theory of relativity?",
        answers: ["Newton", "Einstein", "Darwin", "Galileo"],
        correct: "Einstein"
    },
    {
        question: "What is the largest internal organ in the human body?",
        answers: ["Heart", "Liver", "Lung", "Kidney"],
        correct: "Liver"
    },
    {
        question: "Which planet is second from the Sun?",
        answers: ["Mercury", "Venus", "Earth", "Mars"],
        correct: "Venus"
    },
    {
        question: "What is 9 × 9?",
        answers: ["72", "81", "90", "99"],
        correct: "81"
    },
    {
        question: "Which country is famous for the Great Wall?",
        answers: ["Japan", "China", "India", "Mongolia"],
        correct: "China"
    },
    {
        question: "Which animal is known for its black-and-white stripes?",
        answers: ["Zebra", "Tiger", "Panda", "Skunk"],
        correct: "Zebra"
    },
    {
        question: "What is the capital of the United Kingdom?",
        answers: [
            "Manchester",
            "London",
            "Liverpool",
            "Birmingham"
        ],
        correct: "London"
    },
    {
        question: "Which gas is most abundant in Earth's atmosphere?",
        answers: [
            "Oxygen",
            "Nitrogen",
            "Carbon dioxide",
            "Hydrogen"
        ],
        correct: "Nitrogen"
    },
    {
        question: "How many minutes are in an hour?",
        answers: ["30", "45", "60", "90"],
        correct: "60"
    },
    {
        question: "Which ocean is the smallest?",
        answers: ["Indian", "Arctic", "Atlantic", "Southern"],
        correct: "Arctic"
    },
    {
        question: "Who developed the laws of motion and universal gravitation?",
        answers: [
            "Isaac Newton",
            "Albert Einstein",
            "Galileo Galilei",
            "Nikola Tesla"
        ],
        correct: "Isaac Newton"
    },
    {
        question: "Which country is home to Mount Fuji?",
        answers: ["China", "Japan", "South Korea", "Nepal"],
        correct: "Japan"
    },
    {
        question: "What is the capital of Russia?",
        answers: ["Moscow", "Kyiv", "St. Petersburg", "Warsaw"],
        correct: "Moscow"
    },
    {
        question: "Which blood cells help fight infections?",
        answers: [
            "Red blood cells",
            "White blood cells",
            "Platelets",
            "Plasma"
        ],
        correct: "White blood cells"
    }
];


/* =========================================================
   UTILITIES
========================================================= */

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] =
            [copy[j], copy[i]];
    }

    return copy;
}


function stopTimer() {

    if (timer !== null) {

        clearInterval(timer);

        timer = null;
    }
}


function updateGameDisplay() {

    if (questionNumberElement) {

        questionNumberElement.textContent =
            `${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
    }

    if (scoreElement) {

        scoreElement.textContent =
            score.toLocaleString();
    }

    if (streakDisplay) {

        streakDisplay.textContent =
            `🔥 Streak: ${currentStreak}`;
    }
}


/* =========================================================
   START GAME
========================================================= */

function startGame() {

    stopTimer();

    gameQuestions =
        shuffle(questionBank)
            .slice(0, TOTAL_QUESTIONS);

    currentQuestionIndex = 0;

    score = 0;

    correctAnswers = 0;

    incorrectAnswers = 0;

    currentStreak = 0;

    bestStreak = 0;

    questionLocked = false;

    if (progressBar) {

        progressBar.style.width =
            "0%";
    }

    updateGameDisplay();

    showQuestion();
}


/* =========================================================
   SHOW QUESTION
========================================================= */

function showQuestion() {

    stopTimer();

    questionLocked = false;

    const currentQuestion =
        gameQuestions[currentQuestionIndex];

    questionElement.textContent =
        currentQuestion.question;

    answersElement.innerHTML = "";

    const shuffledAnswers =
        shuffle(currentQuestion.answers);


    shuffledAnswers.forEach(answer => {

        const button =
            document.createElement("button");

        button.className =
            "answer-button";

        button.type = "button";

        button.textContent =
            answer;


        button.addEventListener(
            "click",
            () => {

                handleAnswer(
                    button,
                    answer,
                    currentQuestion.correct
                );

            }
        );


        answersElement.appendChild(
            button
        );

    });


    updateGameDisplay();

    if (progressBar) {

        progressBar.style.width =
            `${(currentQuestionIndex / TOTAL_QUESTIONS) * 100}%`;
    }

    startTimer();
}


/* =========================================================
   TIMER
========================================================= */

function startTimer() {

    timeLeft =
        QUESTION_TIME;

    if (timerElement) {

        timerElement.textContent =
            timeLeft;

        timerElement.classList.remove(
            "warning",
            "danger"
        );
    }


    timer =
        setInterval(() => {

            timeLeft--;

            if (timerElement) {

                timerElement.textContent =
                    timeLeft;
            }


            if (timerElement) {

                if (timeLeft <= 5) {

                    timerElement.classList.add(
                        "danger"
                    );

                    timerElement.classList.remove(
                        "warning"
                    );

                }
                else if (timeLeft <= 10) {

                    timerElement.classList.add(
                        "warning"
                    );
                }
            }


            if (timeLeft <= 0) {

                stopTimer();

                handleTimeout();
            }

        }, 1000);
}


/* =========================================================
   ANSWER HANDLING
========================================================= */

function handleAnswer(
    selectedButton,
    selectedAnswer,
    correctAnswer
) {

    if (questionLocked) {
        return;
    }

    questionLocked = true;

    stopTimer();


    const buttons =
        [
            ...answersElement
                .querySelectorAll(
                    ".answer-button"
                )
        ];


    /*
       Disable every answer.

       Correct answer = green
       Every wrong answer = red
    */

    buttons.forEach(button => {

        button.disabled = true;


        if (
            button.textContent ===
            correctAnswer
        ) {

            button.classList.add(
                "correct"
            );

        }
        else {

            button.classList.add(
                "wrong"
            );

        }

    });


    if (
        selectedAnswer ===
        correctAnswer
    ) {

        correctAnswers++;

        currentStreak++;


        if (
            currentStreak >
            bestStreak
        ) {

            bestStreak =
                currentStreak;
        }


        const speedBonus =
            Math.max(
                0,
                timeLeft * 2
            );


        const streakBonus =
            currentStreak > 1
                ? (currentStreak - 1) * 10
                : 0;


        score +=
            100 +
            speedBonus +
            streakBonus;

    }
    else {

        incorrectAnswers++;

        currentStreak = 0;
    }


    updateGameDisplay();


    setTimeout(
        nextQuestion,
        900
    );
}


/* =========================================================
   TIMEOUT
========================================================= */

function handleTimeout() {

    if (questionLocked) {
        return;
    }

    questionLocked = true;

    incorrectAnswers++;

    currentStreak = 0;


    const currentQuestion =
        gameQuestions[currentQuestionIndex];


    const buttons =
        [
            ...answersElement
                .querySelectorAll(
                    ".answer-button"
                )
        ];


    buttons.forEach(button => {

        button.disabled = true;


        if (
            button.textContent ===
            currentQuestion.correct
        ) {

            button.classList.add(
                "correct"
            );

        }
        else {

            button.classList.add(
                "wrong"
            );
        }

    });


    updateGameDisplay();


    setTimeout(
        nextQuestion,
        900
    );
}


/* =========================================================
   NEXT QUESTION
========================================================= */

function nextQuestion() {

    currentQuestionIndex++;


    if (
        currentQuestionIndex >=
        TOTAL_QUESTIONS
    ) {

        finishTrivia();

        return;
    }


    showQuestion();
}


/* =========================================================
   FINISH TRIVIA
========================================================= */

function finishTrivia() {

    stopTimer();


    if (progressBar) {

        progressBar.style.width =
            "100%";
    }


    const totalAnswered =
        correctAnswers +
        incorrectAnswers;


    const accuracy =
        totalAnswered === 0
            ? 0
            : Math.round(
                (
                    correctAnswers /
                    totalAnswered
                ) * 100
            );


    /*
       XP SYSTEM

       10 XP per correct answer
       +5 for a 3+ streak
       +10 for a 5+ streak
       +25 for a 10+ streak
       +10 completion bonus
    */

    let xpEarned =
        correctAnswers * 10;


    if (bestStreak >= 3) {

        xpEarned += 5;
    }


    if (bestStreak >= 5) {

        xpEarned += 10;
    }


    if (bestStreak >= 10) {

        xpEarned += 25;
    }


    xpEarned += 10;


    /*
       50% or more = win
    */

    const won =
        accuracy >= 50;


    /*
       Save the level BEFORE XP.
    */

    const oldLevel =
        typeof profile !== "undefined"
            ? profile.level
            : 1;


    /*
       Connect to shared.js.

       shared.js handles:
       - total games
       - wins/losses
       - game statistics
       - XP
       - level ups
       - notifications
    */

    if (
        typeof finishGame ===
        "function"
    ) {

        finishGame(
            "trivia",
            won,
            xpEarned
        );

    }


    /*
       Read the level AFTER XP.
    */

    const newLevel =
        typeof profile !== "undefined"
            ? profile.level
            : oldLevel;


    const leveledUp =
        newLevel > oldLevel;


    showResults(
        accuracy,
        xpEarned,
        oldLevel,
        newLevel,
        leveledUp
    );
}


/* =========================================================
   RESULTS
========================================================= */

function showResults(
    accuracy,
    xpEarned,
    oldLevel,
    newLevel,
    leveledUp
) {

    if (questionNumberElement) {

        questionNumberElement.textContent =
            "Complete";
    }


    if (timerElement) {

        timerElement.textContent =
            "—";
    }


    if (streakDisplay) {

        streakDisplay.textContent =
            `🔥 Best Streak: ${bestStreak}`;
    }


    let levelMessage = "";


    if (leveledUp) {

        levelMessage = `
            <div class="level-up-message">
                🎉 LEVEL UP!
                <span>
                    You reached Level ${newLevel}!
                </span>
            </div>
        `;

    }


    questionElement.innerHTML = `

        <div class="results-title">
            🏆 Trivia Complete!
        </div>

        <div class="results-score">
            ${score.toLocaleString()} Points
        </div>

        <div class="results-level">
            ⭐ Level ${newLevel}
        </div>

        ${levelMessage}

    `;


    answersElement.innerHTML = `

        <div class="results-stats">

            <div class="result-stat">

                <span>
                    Correct
                </span>

                <strong>
                    ✅ ${correctAnswers}
                </strong>

            </div>


            <div class="result-stat">

                <span>
                    Incorrect
                </span>

                <strong>
                    ❌ ${incorrectAnswers}
                </strong>

            </div>


            <div class="result-stat">

                <span>
                    Accuracy
                </span>

                <strong>
                    🎯 ${accuracy}%
                </strong>

            </div>


            <div class="result-stat">

                <span>
                    Best Streak
                </span>

                <strong>
                    🔥 ${bestStreak}
                </strong>

            </div>


            <div class="result-stat xp-stat">

                <span>
                    XP Earned
                </span>

                <strong>
                    ⭐ +${xpEarned} XP
                </strong>

            </div>


            <button
                class="answer-button play-again-button"
                id="play-again"
                type="button"
            >
                🔄 Play Again
            </button>

        </div>

    `;


    document
        .getElementById(
            "play-again"
        )
        .addEventListener(
            "click",
            startGame
        );
}


/* =========================================================
   BACK BUTTON
========================================================= */

if (backButton) {

    backButton.addEventListener(
        "click",
        () => {

            window.history.back();

        }
    );
}


/* =========================================================
   START GAME
========================================================= */

startGame();