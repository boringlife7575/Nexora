// ================= GAME BUTTONS =================

// Minesweeper
const minesweeperButton =
    document.getElementById("minesweeper-btn");

if (minesweeperButton) {
    minesweeperButton.addEventListener("click", () => {
        window.location.href = "games/minesweeper.html";
    });
}


// Guess the Number
const guessNumberButton =
    document.getElementById("guess-number-btn");

if (guessNumberButton) {
    guessNumberButton.addEventListener("click", () => {
        window.location.href = "games/guess-number.html";
    });
}


// Connect 4
const connect4Button =
    document.getElementById("connect4-button");

if (connect4Button) {
    connect4Button.addEventListener("click", () => {
        window.location.href = "games/connect4.html";
    });
}


// Trivia
const triviaButton =
    document.getElementById("trivia-button");

if (triviaButton) {
    triviaButton.addEventListener("click", () => {
        window.location.href = "games/trivia.html";
    });
}


// Tic Tac Toe
const tictactoeButton =
    document.getElementById("tictactoe-btn");

if (tictactoeButton) {
    tictactoeButton.addEventListener("click", () => {
        window.location.href = "games/xo.html";
    });
}


// Vita Mahjong
const vitaButton =
    document.getElementById("vita-btn");

if (vitaButton) {
    vitaButton.addEventListener("click", () => {
        window.location.href = "games/vita.html";
    });
}


// Battleships
const battleshipsButton =
    document.getElementById("battleships");

if (battleshipsButton) {
    battleshipsButton.addEventListener("click", () => {
        window.location.href = "games/battleships.html";
    });
}


// Hangman
const hangmanButton =
    document.getElementById("hangman");

if (hangmanButton) {
    hangmanButton.addEventListener("click", () => {
        window.location.href = "games/hangman.html";
    });
}


// ================= PLAY NOW =================

const playNowButton =
    document.getElementById("play-now-btn");

const gamesSection =
    document.getElementById("games-section");

if (playNowButton && gamesSection) {

    playNowButton.addEventListener("click", () => {

        gamesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


// ================= TOURNAMENT SYSTEM =================

// Tournament modal
const tournamentModal =
    document.getElementById("tournament-modal");


// Close button
const closeTournamentModal =
    document.getElementById("close-tournament-modal");


// Tournament mode buttons
const botTournamentButton =
    document.getElementById("bot-tournament-btn");

const localTournamentButton =
    document.getElementById("local-tournament-btn");


// Tournament cards/buttons
const championshipButton =
    document.getElementById("championship-btn");

const weeklyButton =
    document.getElementById("weekly-btn");

const rookieButton =
    document.getElementById("rookie-btn");

    const heroTournamentButton =
    document.getElementById("hero-tournament-btn");


// ================= OPEN TOURNAMENT MODAL =================

function openTournamentModal() {

    if (tournamentModal) {

        tournamentModal.classList.add("active");

    }

}


// Championship
if (championshipButton) {

    championshipButton.addEventListener("click", () => {

        openTournamentModal();

    });

}


// Weekly Arena
if (weeklyButton) {

    weeklyButton.addEventListener("click", () => {

        openTournamentModal();

    });

}


// Rookie Cup
if (rookieButton) {

    rookieButton.addEventListener("click", () => {

        openTournamentModal();

    });

}


// ================= CLOSE TOURNAMENT MODAL =================

if (closeTournamentModal && tournamentModal) {

    closeTournamentModal.addEventListener("click", () => {

        tournamentModal.classList.remove("active");

    });

}


// Close when clicking outside the popup
if (tournamentModal) {

    tournamentModal.addEventListener("click", (event) => {

        if (event.target === tournamentModal) {

            tournamentModal.classList.remove("active");

        }

    });

}

if (heroTournamentButton) {

    heroTournamentButton.addEventListener("click", () => {

        openTournamentModal();

    });

}

// ================= BOT TOURNAMENT =================

if (botTournamentButton) {

    botTournamentButton.addEventListener("click", () => {

        const modeButtons =
            document.querySelector(".tournament-mode-buttons");

        const botSetup =
            document.getElementById("bot-tournament-setup");

        if (modeButtons && botSetup) {

            modeButtons.classList.add("hidden");

            botSetup.classList.add("active");

        }

    });

}

const backToTournamentModes =
    document.getElementById("back-to-tournament-modes");

if (backToTournamentModes) {

    backToTournamentModes.addEventListener("click", () => {

        const modeButtons =
            document.querySelector(".tournament-mode-buttons");

        const botSetup =
            document.getElementById("bot-tournament-setup");

        if (modeButtons && botSetup) {

            botSetup.classList.remove("active");

            modeButtons.classList.remove("hidden");

        }

    });

}


// ================= BOT TOURNAMENT GENERATOR =================

const botTournamentGames = [
    {
        name: "Connect 4",
        icon: "🔴",
        path: "games/connect4.html"
    },
    {
        name: "Tic-Tac-Toe",
        icon: "❌",
        path: "games/xo.html"
    }
];

const tournamentLengthButtons =
    document.querySelectorAll(".tournament-length-btn");

tournamentLengthButtons.forEach(button => {

    button.addEventListener("click", () => {

        const rounds =
            Number(button.dataset.rounds);

        startBotTournament(rounds);

    });

});


function startBotTournament(rounds) {

    const selectedGames = [];

    let previousGame = null;

    for (let i = 0; i < rounds; i++) {

        const availableGames =
            botTournamentGames.filter(
                game => game.name !== previousGame
            );

        const randomIndex =
            Math.floor(Math.random() * availableGames.length);

        const selectedGame =
            availableGames[randomIndex];

        selectedGames.push(selectedGame);

        previousGame = selectedGame.name;

    }

    // Save the tournament
    window.currentBotTournament = selectedGames;

    // Hide setup
    const botSetup =
        document.getElementById("bot-tournament-setup");

    // Show preview
    const preview =
        document.getElementById("bot-tournament-preview");

    if (botSetup) {
        botSetup.classList.remove("active");
    }

    if (preview) {
        preview.classList.add("active");
    }

    // Create round list
    const roundsContainer =
        document.getElementById("bot-tournament-rounds");

    if (!roundsContainer) return;

    roundsContainer.innerHTML = "";

    selectedGames.forEach((game, index) => {

        const round = document.createElement("div");

        round.className = "bot-tournament-round";

        round.innerHTML = `
            <span class="bot-tournament-round-number">
                ROUND ${index + 1}
            </span>

            <span class="bot-tournament-round-info">
                <span>${game.icon}</span>
                <strong>${game.name}</strong>
            </span>
        `;

        roundsContainer.appendChild(round);

    });

}

const backToBotSetup =
    document.getElementById("back-to-bot-setup");

if (backToBotSetup) {

    backToBotSetup.addEventListener("click", () => {

        const preview =
            document.getElementById("bot-tournament-preview");

        const setup =
            document.getElementById("bot-tournament-setup");

        if (preview) {
            preview.classList.remove("active");
        }

        if (setup) {
            setup.classList.add("active");
        }

    });

}

const startBotTournamentButton =
    document.getElementById("start-bot-tournament");

if (startBotTournamentButton) {

    startBotTournamentButton.addEventListener("click", () => {

        const tournament =
            window.currentBotTournament;

        if (!tournament || tournament.length === 0) {
            alert("No tournament found.");
            return;
        }

        const tournamentData = {
            games: tournament,
            currentRound: 0,
            playerWins: 0,
            botWins: 0,
            draws: 0
        };

        sessionStorage.setItem(
            "nexoraBotTournament",
            JSON.stringify(tournamentData)
        );

        startTournamentRound(tournamentData);

    });

}

function startTournamentRound(tournament) {

    const round =
        tournament.games[tournament.currentRound];

    if (!round) {
        finishTournament(tournament);
        return;
    }

    console.log(
        `🏆 Starting Round ${tournament.currentRound + 1}: ${round.name}`
    );

    window.location.href =
        round.path + "?tournament=true";

}

function finishTournament(tournament) {

    console.log("🏆 TOURNAMENT FINISHED");

    console.log(
        "Player wins:",
        tournament.playerWins
    );

    console.log(
        "Bot wins:",
        tournament.botWins
    );

    console.log(
        "Draws:",
        tournament.draws
    );

    sessionStorage.removeItem(
        "nexoraBotTournament"
    );

    alert(
        `🏆 Tournament Complete!\n\n` +
        `Your wins: ${tournament.playerWins}\n` +
        `Bot wins: ${tournament.botWins}\n` +
        `Draws: ${tournament.draws}`
    );

}


// ================= LOCAL TOURNAMENT =================

if (localTournamentButton) {

    localTournamentButton.addEventListener("click", () => {

        alert("2 Player Tournament coming next! 👥");

    });

}

// ================= TOURNAMENT ROUND RETURN =================

const tournamentResult =
    new URLSearchParams(window.location.search)
        .get("tournament-result");

if (tournamentResult === "true") {

    const tournamentData =
        sessionStorage.getItem("nexoraBotTournament");

    if (tournamentData) {

        const tournament =
            JSON.parse(tournamentData);

        // Check if there are more rounds
        if (
            tournament.currentRound <
            tournament.games.length
        ) {

            console.log(
                `🏆 Starting Round ${tournament.currentRound + 1}`
            );

            // Small delay so the page can finish loading
            setTimeout(() => {

                startTournamentRound(tournament);

            }, 1000);

        } else {

            // Tournament is finished
            finishTournament(tournament);

        }

    }

}