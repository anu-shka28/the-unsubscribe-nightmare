
/* =====================================
   FINAL FREEDOM SYSTEM
===================================== */

const finalOverlay =
    document.getElementById("finalOverlay");

const finalRageScore =
    document.getElementById("finalRageScore");

const resetExperience =
    document.getElementById("resetExperience");


// TRACK COMPLETED CHALLENGES

const completedChallenges = {
    cookies: false,
    popups: false,
    human: false,
    unsubscribe: false
};


// CHECK IF EVERYTHING IS COMPLETED

function checkFinalUnlock() {

    const allCompleted =
        Object.values(completedChallenges).every(Boolean);

    if (allCompleted) {

        finalRageScore.textContent =
            (typeof rage !== "undefined" ? rage : 0) + "%";

        finalOverlay.classList.add("active");

        console.log("FINAL FREEDOM UNLOCKED!");

    }

}


// COOKIE CHALLENGE

window.addEventListener("cookiesSaved", function() {

    completedChallenges.cookies = true;

    checkFinalUnlock();

});


// POPUP CHALLENGE

window.addEventListener("popupChallengeCompleted", function() {

    completedChallenges.popups = true;

    checkFinalUnlock();

});


// HUMAN SUPPORT

window.addEventListener("humanSupportCompleted", function() {

    completedChallenges.human = true;

    checkFinalUnlock();

});


// UNSUBSCRIBE

window.addEventListener("unsubscribeCompleted", function() {

    completedChallenges.unsubscribe = true;

    checkFinalUnlock();

});


// RESET EVERYTHING

resetExperience.addEventListener("click", function() {

    window.location.reload();

});

console.log("Final Freedom System Ready!");

