
/* =====================================
   THE UNSUBSCRIBE NIGHTMARE
   PHASE 1C - INTERACTIONS
===================================== */

let rage = 0;

const rageValue = document.getElementById("rageValue");
const rageFill = document.getElementById("rageFill");
const rageMessage = document.getElementById("rageMessage");

const subscribeBtn = document.getElementById("subscribeBtn");
const unsubscribeLink = document.getElementById("unsubscribeLink");
const emailInput = document.getElementById("emailInput");


// RAGE METER FUNCTION

function increaseRage(amount) {

    rage = Math.min(rage + amount, 100);

    rageValue.textContent = String(rage).padStart(2, "0") + "%";

    rageFill.style.width = rage + "%";

    if (rage < 25) {
        rageMessage.textContent =
            "Your patience is still alive. For now.";
    }

    else if (rage < 50) {
        rageMessage.textContent =
            "Something is definitely not right here.";
    }

    else if (rage < 75) {
        rageMessage.textContent =
            "WARNING: Your patience is disappearing!";
    }

    else {
        rageMessage.textContent =
            "MAXIMUM RAGE! HELP IS NOT COMING.";
    }

}


// NOTIFICATION FUNCTION

function showNotification(message) {

    let notification = document.createElement("div");

    notification.className = "notification";
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);

}


// NEWSLETTER BUTTON

subscribeBtn.addEventListener("click", function() {

    const email = emailInput.value.trim();

    if (!email || !email.includes("@") || !email.includes(".")) {

        showNotification("⚠ Please enter a valid email address!");

        increaseRage(5);

        return;
    }

    increaseRage(10);

    showNotification(
        "Congratulations! You have subscribed to more problems. 😈"
    );

});


// CHECKBOX INTERACTIONS

const checkboxes = document.querySelectorAll(
    ".checkbox-section input"
);

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        increaseRage(5);

        if (checkbox.checked) {
            showNotification(
                "Preference accepted. Your inbox is concerned."
            );
        } else {
            showNotification(
                "Nice try. We noticed that."
            );
        }

    });

});


// UNSUBSCRIBE LINK

unsubscribeLink.addEventListener("click", function(event) {

    event.preventDefault();

    increaseRage(15);

    showNotification(
        "Unsubscribe request received. Unfortunately, it is complicated. 😈"
    );

});
window.dispatchEvent(new Event("unsubscribeCompleted"));
console.log("THE UNSUBSCRIBE NIGHTMARE is running!");


/* ===================================
   COOKIE CHAOS - JAVASCRIPT
=================================== */

const cookieSettingsBtn =
    document.getElementById("cookieSettingsBtn");

const cookieOverlay =
    document.getElementById("cookieOverlay");

const cookieClose =
    document.getElementById("cookieClose");

const saveCookies =
    document.getElementById("saveCookies");

const acceptCookies =
    document.getElementById("acceptCookies");

const cookieToggles =
    document.querySelectorAll(".cookie-toggle");


// OPEN COOKIE SETTINGS

cookieSettingsBtn.addEventListener("click", function() {

    cookieOverlay.classList.add("active");

    increaseRage(5);

});


// CLOSE COOKIE SETTINGS

function closeCookiePopup() {

    cookieOverlay.classList.remove("active");

}

cookieClose.addEventListener("click", closeCookiePopup);


// CLICK OUTSIDE TO CLOSE

cookieOverlay.addEventListener("click", function(event) {

    if (event.target === cookieOverlay) {
        closeCookiePopup();
    }

});


// SAVE SELECTED PREFERENCES

function saveCookiePreferences() {

    const preferences = [];

    cookieToggles.forEach(function(toggle) {
        preferences.push(toggle.checked);
    });

    console.log("Cookie preferences:", preferences);

    closeCookiePopup();

    showNotification(
        "Preferences saved! Your cookies are satisfied. 🍪"
    );

    window.dispatchEvent(
        new CustomEvent("cookiesSaved", {
            detail: { preferences: preferences }
        })
    );

}


// SAVE BUTTON

saveCookies.addEventListener("click", function() {

    saveCookiePreferences();

});


// ACCEPT ALL BUTTON

acceptCookies.addEventListener("click", function() {

    cookieToggles.forEach(function(toggle) {
        toggle.checked = true;
    });

    saveCookiePreferences();

});

console.log("Cookie Chaos activated!");
sessionStorage.setItem(
    "rageCookiePreferences",
    JSON.stringify(preferences)
);
// RESTORE SAVED COOKIE PREFERENCES

const savedPreferences =
    sessionStorage.getItem("rageCookiePreferences");

if (savedPreferences) {
    const preferences = JSON.parse(savedPreferences);

    cookieToggles.forEach((toggle, index) => {
        toggle.checked = preferences[index] ?? true;
    });
}

/* =====================================
   POPUP APOCALYPSE - JAVASCRIPT
===================================== */

const popupOverlay = document.getElementById("popupOverlay");

const startPopupChallenge =
    document.getElementById("startPopupChallenge");

const popupExit = document.getElementById("popupExit");

const popupLevel = document.getElementById("popupLevel");
const popupEmoji = document.getElementById("popupEmoji");
const popupTitle = document.getElementById("popupTitle");
const popupDescription = document.getElementById("popupDescription");
const popupProgress = document.getElementById("popupProgress");
const popupFooter = document.getElementById("popupFooter");

const stayButton = document.getElementById("stayButton");
const closeAnywayButton =
    document.getElementById("closeAnywayButton");

let currentPopupLevel = 1;

const popupStages = [
    {
        emoji: "😈",
        title: "WAIT! ARE YOU REALLY LEAVING?",
        description:
            "We spent approximately 0.3 seconds preparing this page. You cannot leave that easily!",
        footer: "Your freedom is under review."
    },
    {
        emoji: "🥺",
        title: "BUT WE JUST BECAME FRIENDS!",
        description:
            "Remember all those unnecessary emails? Surely they meant something to you.",
        footer: "Friendship termination fee: ₹0.00."
    },
    {
        emoji: "😭",
        title: "ONE LAST QUESTION... WHY?",
        description:
            "Is it something we said? Was it the 47 unnecessary notifications?",
        footer: "Please reconsider your reconsideration."
    }
];

function renderPopup() {

    const stage = popupStages[currentPopupLevel - 1];

    popupLevel.textContent =
        `POPUP LEVEL 0${currentPopupLevel} / 03`;

    popupEmoji.textContent = stage.emoji;
    popupTitle.textContent = stage.title;
    popupDescription.textContent = stage.description;
    popupFooter.textContent = stage.footer;

    popupProgress.style.width =
        (currentPopupLevel / 3 * 100) + "%";

    // SWAP BUTTON POSITIONS AT EACH LEVEL

    const buttons = document.getElementById("popupButtons");

    buttons.style.flexDirection =
        currentPopupLevel % 2 === 0
        ? "row-reverse"
        : "row";

    if (currentPopupLevel === 3) {
        stayButton.textContent = "I CHANGED MY MIND";
        closeAnywayButton.textContent = "LET ME GO!";
    } else {
        stayButton.textContent = "STAY HERE";
        closeAnywayButton.textContent = "CLOSE ANYWAY";
    }

}

function openPopupChallenge() {

    currentPopupLevel = 1;

    renderPopup();

    popupOverlay.classList.add("active");

    increaseRage(10);

}

function nextPopupLevel() {

    if (currentPopupLevel < 3) {

        currentPopupLevel++;

        increaseRage(10);

        renderPopup();

    } else {

        finishPopupChallenge();

    }

}

function finishPopupChallenge() {

    popupOverlay.classList.remove("active");

    showNotification(
        "🎉 You escaped all three popup levels!"
    );

    window.dispatchEvent(
        new Event("popupChallengeCompleted")
    );

}

startPopupChallenge.addEventListener(
    "click",
    openPopupChallenge
);

stayButton.addEventListener(
    "click",
    nextPopupLevel
);

closeAnywayButton.addEventListener(
    "click",
    nextPopupLevel
);

// Escape button always gives the user a way out.
// It does not count as completing all three levels.

popupExit.addEventListener("click", function() {

    popupOverlay.classList.remove("active");

    showNotification(
        "You escaped early. The popups are disappointed."
    );

});

console.log("Popup Apocalypse activated!");
