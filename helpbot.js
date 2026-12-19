
/* =====================================
   HELPBOT 3000
   SCRIPTED CUSTOMER SUPPORT
===================================== */

const helpLauncher =
    document.getElementById("helpBotLauncher");

const helpPanel =
    document.getElementById("helpBotPanel");

const helpClose =
    document.getElementById("helpBotClose");

const helpChat =
    document.getElementById("helpBotChat");

const botTyping =
    document.getElementById("botTyping");

const quickReplies =
    document.getElementById("quickReplies");

const humanButton =
    document.getElementById("talkHuman");


// OPEN CHATBOT

helpLauncher.addEventListener("click", function() {

    helpPanel.classList.add("active");
    helpLauncher.style.display = "none";

});


// CLOSE CHATBOT

helpClose.addEventListener("click", function() {

    helpPanel.classList.remove("active");
    helpLauncher.style.display = "block";

});


// ADD MESSAGE

function addBotMessage(message, className) {

    const bubble = document.createElement("div");

    bubble.className = className;
    bubble.textContent = message;

    helpChat.appendChild(bubble);

    helpChat.scrollTop = helpChat.scrollHeight;

}


// SCRIPTED WRONG ANSWERS

const botAnswers = {

    "I want to unsubscribe!":
        "Absolutely! To unsubscribe, please subscribe to our Premium Unsubscription Newsletter first. 😊",

    "Why am I getting so many emails?":
        "We are delighted that you noticed! Our goal is to make your inbox feel emotionally supported by 900 emails.",

    "How do I close this website?":
        "Great question! Have you tried turning your screen off and pretending this never happened?"
};


// QUICK REPLY INTERACTIONS

quickReplies.querySelectorAll("button").forEach(function(button) {

    button.addEventListener("click", function() {

        const userText = button.dataset.reply;

        addBotMessage(userText, "user-message");

        quickReplies.style.pointerEvents = "none";
        quickReplies.style.opacity = "0.5";

        botTyping.classList.add("active");

        setTimeout(function() {

            botTyping.classList.remove("active");

            addBotMessage(
                botAnswers[userText],
                "bot-message"
            );

            quickReplies.style.pointerEvents = "auto";
            quickReplies.style.opacity = "1";

        }, 1400);

    });

});


// TALK TO HUMAN

humanButton.addEventListener("click", function() {

    botTyping.classList.remove("active");

    addBotMessage(
        "Connecting you to a human... Human support has left for lunch. You are free to close this chat. 😂",
        "bot-message"
    );

    quickReplies.style.display = "none";

    humanButton.textContent = "CLOSE SUPPORT CHAT";

    humanButton.onclick = function() {

        helpPanel.classList.remove("active");
        helpLauncher.style.display = "block";

        window.dispatchEvent(
            new Event("humanSupportCompleted")
        );

    };

});

console.log("HelpBot 3000 is online. Help is questionable.");

