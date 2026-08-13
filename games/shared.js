
let profile = JSON.parse(
    localStorage.getItem("nexoraProfile")
) || {

    xp: 0,
    level: 1,

    totalGames: 0,
    totalWins: 0,
    totalLosses: 0,

    tournamentsPlayed: 0,
    tournamentsWon: 0,

    games: {}

};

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

    if(typeof updateXPDisplay === "function"){

        updateXPDisplay();

    }

    if(typeof showNotification === "function"){

        showNotification(
            "XP Earned!",
            "+" + amount + " XP",
            "⭐"
        );

    }

    if(profile.level > oldLevel){

        if(typeof showNotification === "function"){

            showNotification(
                "Level Up!",
                "You reached Level " + profile.level + "!",
                "⭐"
            );

        }

    }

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
function updateXPDisplay(){

    const xpText =
        document.getElementById("xp-text");

    const xpProgress =
        document.getElementById("xp-progress");

    if(!xpText || !xpProgress)
        return;

    let requiredXP =
        getXPForNextLevel();

    let percentage =
        (profile.xp / requiredXP) * 100;

    xpText.textContent =
        "Level " +
        profile.level +
        " — " +
        profile.xp +
        " / " +
        requiredXP +
        " XP";

    xpProgress.style.width =
        percentage + "%";

}
updateXPDisplay();