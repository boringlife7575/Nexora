let secretNumber;

let attempts = 0;

let maxNumber = 100;

let previousGuesses = [];

const difficulty =
    document.getElementById("difficulty");

const statRange =
    document.getElementById("stat-range");

    const statAttempts =
    document.getElementById("stat-attempts");

    const statXP =
    document.getElementById("stat-xp");

function getMaxNumber(){

    if(difficulty.value === "easy"){
        return 50;
    }

    if(difficulty.value === "medium"){
        return 100;
    }

    if(difficulty.value === "hard"){
        return 500;
    }

    return 100;

}

function getMaxAttempts(){

    if(difficulty.value === "easy"){
        return 10;
    }

    if(difficulty.value === "medium"){
        return 8;
    }

    if(difficulty.value === "hard"){
        return 7;
    }

    return 8;

}


function startGame(){

    maxNumber =
        getMaxNumber();

    secretNumber =
        Math.floor(
            Math.random() * maxNumber
        ) + 1;

    attempts = 0;

previousGuesses = [];

guessList.innerHTML = "";

document.getElementById("max-attempts").textContent =
    getMaxAttempts();

attemptsDisplay.textContent = "0";

statAttempts.textContent =
    "0 / " + getMaxAttempts();

   statXP.textContent =
    "Up to " +
    (difficulty.value === "easy"
        ? 100
        : difficulty.value === "medium"
            ? 150
            : 200) +
    " XP";

    message.textContent =
        "Make your first guess!";

    guessInput.value = "";

    guessButton.disabled = false;

    rangeText.innerHTML =
        "I'm thinking of a number between " +
        "<strong>1 and " +
        maxNumber +
        "</strong>.";

        statRange.textContent =
    "1 — " + maxNumber;

}

function getGuessNumberWinXP(){

    let baseXP = 50;

    if(difficulty.value === "medium"){
        baseXP = 100;
    }

    if(difficulty.value === "hard"){
        baseXP = 150;
    }

    if(attempts <= 3){
        return baseXP + 50;
    }

    if(attempts <= 5){
        return baseXP + 25;
    }

    return baseXP;

}

const guessInput =
    document.getElementById("guess-input");

const guessButton =
    document.getElementById("guess-btn");

const message =
    document.getElementById("message");

const attemptsDisplay =
    document.getElementById("attempts");

const restartButton =
    document.getElementById("restart-btn");

    const guessList =
document.getElementById("guess-list");

const difficultyToggle =
    document.getElementById("difficulty-toggle");

const difficultyOptions =
    document.getElementById("difficulty-options");

const difficultyButtons =
    difficultyOptions.querySelectorAll(
        "button"
    );

    difficultyToggle.addEventListener("click", () => {

    difficultyOptions.classList.toggle("open");

});

difficultyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedDifficulty =
            button.dataset.difficulty;

        difficulty.value =
            selectedDifficulty;

        const selectedName =
    button.querySelector("span").textContent;

const selectedDetails =
    button.querySelector("small").textContent;

difficultyToggle.innerHTML =

    '<span class="difficulty-main">' +
        selectedName +
    '</span>' +

    '<span class="difficulty-details">' +
        selectedDetails +
    '</span>' +

    '<span class="difficulty-arrow">⌄</span>';

        difficultyButtons.forEach(btn => {

            btn.classList.remove("selected");

        });

        button.classList.add("selected");

        difficultyOptions.classList.remove("open");

        startGame();

    });

});


function getGuessHint(guess){

    let difference =
        Math.abs(guess - secretNumber);

    let percentage =
        difference / maxNumber;


    if(percentage <= 0.02){

        return guess < secretNumber
            ? "🔥 Extremely close! Go just a little higher."
            : "🔥 Extremely close! Go just a little lower.";

    }


    if(percentage <= 0.07){

        return guess < secretNumber
            ? "🟠 Very close! Try a little higher."
            : "🟠 Very close! Try a little lower.";

    }


    if(percentage <= 0.15){

        return guess < secretNumber
            ? "🟡 Getting warmer! Go higher."
            : "🟡 Getting warmer! Go lower.";

    }


    if(percentage <= 0.30){

        return guess < secretNumber
            ? "🔵 Not very close. Try higher."
            : "🔵 Not very close. Try lower.";

    }


    return guess < secretNumber
        ? "🟣 Way off! Try much higher."
        : "🟣 Way off! Try much lower.";

}

    guessButton.addEventListener("click", () => {

    let guess =
        Number(guessInput.value);

    if(
    guess < 1 ||
    guess > maxNumber ||
    !Number.isInteger(guess)
){

    message.textContent =
        "Please enter a whole number between 1 and " +
        maxNumber + ".";

    return;

}

if(previousGuesses.includes(guess)){

    message.textContent =
        "⚠️ You already guessed that number!";

    return;

}

previousGuesses.push(guess);

const historyItem =
    document.createElement("div");

historyItem.textContent =
    guess + " — " + getGuessHint(guess);

guessList.prepend(historyItem);

    attempts++;

    statAttempts.textContent =
    attempts + " / " + getMaxAttempts();

    attemptsDisplay.textContent =
        attempts;


if(guess === secretNumber){

    message.textContent =
        "🎉 Correct! You found the number!";

    guessButton.disabled = true;

    let xpReward =
        getGuessNumberWinXP();

    finishGame(
        "guessNumber",
        true,
        xpReward
    );

}

    else{

    message.textContent =
        getGuessHint(guess);

}

let maxAttempts =
    getMaxAttempts();

if(attempts >= maxAttempts){

    message.textContent =
        "❌ Out of attempts! The number was " +
        secretNumber + ".";

    guessButton.disabled = true;

    finishGame(
        "guessNumber",
        false,
        25
    );

    return;

}

});

guessInput.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){

        guessButton.click();

    }

});


restartButton.addEventListener("click", () => {

    startGame();

});
difficulty.addEventListener("change", () => {

    startGame();

});

startGame();