import { recordQuizAnswer } from "./scoring.js";

// CYBERSHIELD - BILINGUAL SCAM MANIPULATION ACTIVITY

const challenges = [

    {
        title: {
            en: "Challenge 1: The Urgent Bank Message",
            kn: "ಸವಾಲು 1: ತುರ್ತು ಬ್ಯಾಂಕ್ ಸಂದೇಶ"
        },

        message: {
            en: "Your bank account will be blocked today! Act immediately to avoid losing access.",
            kn: "ಇಂದು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗುತ್ತದೆ! ಖಾತೆಯ ಪ್ರವೇಶ ಕಳೆದುಕೊಳ್ಳುವುದನ್ನು ತಪ್ಪಿಸಲು ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ."
        },

        options: [
            {
                en: "Creating fear and urgency",
                kn: "ಭಯ ಮತ್ತು ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಸೃಷ್ಟಿಸುವುದು"
            },
            {
                en: "Offering a genuine discount",
                kn: "ನಿಜವಾದ ರಿಯಾಯಿತಿ ನೀಡುವುದು"
            },
            {
                en: "Normal account notification",
                kn: "ಸಾಮಾನ್ಯ ಖಾತೆ ಅಧಿಸೂಚನೆ"
            }
        ],

        answer: 0,

        explanation: {
            en: "Scammers create panic and pressure people to act without checking. Contact your bank independently.",
            kn: "ವಂಚಕರು ಗಾಬರಿ ಮತ್ತು ಒತ್ತಡ ಸೃಷ್ಟಿಸಿ ಪರಿಶೀಲಿಸದೆ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಮಾಡುತ್ತಾರೆ. ನಿಮ್ಮ ಬ್ಯಾಂಕನ್ನು ಅಧಿಕೃತವಾಗಿ ಸ್ವತಂತ್ರವಾಗಿ ಸಂಪರ್ಕಿಸಿ."
        }
    },

    {
        title: {
            en: "Challenge 2: The Fake Police Call",
            kn: "ಸವಾಲು 2: ನಕಲಿ ಪೊಲೀಸ್ ಕರೆ"
        },

        message: {
            en: "A caller claims to be a police officer and threatens arrest unless you follow their instructions.",
            kn: "ತಾನು ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ವ್ಯಕ್ತಿ ಅವರ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸದಿದ್ದರೆ ಬಂಧಿಸುವುದಾಗಿ ಬೆದರಿಸುತ್ತಾರೆ."
        },

        options: [
            {
                en: "Offering a reward",
                kn: "ಬಹುಮಾನ ನೀಡುವ ಆಮಿಷ"
            },
            {
                en: "Pretending to be an authority",
                kn: "ಅಧಿಕಾರಿಯಂತೆ ನಟಿಸುವುದು"
            },
            {
                en: "Friendly conversation",
                kn: "ಸ್ನೇಹಪರ ಸಂಭಾಷಣೆ"
            }
        ],

        answer: 1,

        explanation: {
            en: "Impersonating police or other authorities is used to create fear and gain control. Verify through official channels.",
            kn: "ಪೊಲೀಸ್ ಅಥವಾ ಇತರ ಅಧಿಕಾರಿಗಳಂತೆ ನಟಿಸಿ ಭಯ ಹುಟ್ಟಿಸಿ ನಿಯಂತ್ರಣ ಪಡೆಯುವುದು ವಂಚನೆಯ ತಂತ್ರವಾಗಿದೆ. ಅಧಿಕೃತ ಮಾರ್ಗಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
        }
    },

    {
        title: {
            en: "Challenge 3: The Prize Message",
            kn: "ಸವಾಲು 3: ಬಹುಮಾನದ ಸಂದೇಶ"
        },

        message: {
            en: "Congratulations! You have won a huge prize. Pay a processing fee to receive it.",
            kn: "ಅಭಿನಂದನೆಗಳು! ನೀವು ದೊಡ್ಡ ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ. ಅದನ್ನು ಪಡೆಯಲು ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ ಪಾವತಿಸಿ."
        },

        options: [
            {
                en: "Fake reward and advance-payment trick",
                kn: "ನಕಲಿ ಬಹುಮಾನ ಮತ್ತು ಮುಂಗಡ ಹಣ ಪಾವತಿ ತಂತ್ರ"
            },
            {
                en: "Official bank service",
                kn: "ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಸೇವೆ"
            },
            {
                en: "Normal delivery update",
                kn: "ಸಾಮಾನ್ಯ ಡೆಲಿವರಿ ಮಾಹಿತಿ"
            }
        ],

        answer: 0,

        explanation: {
            en: "Unexpected prizes that require advance payments are a warning sign. Do not pay to claim an unverified reward.",
            kn: "ಮುಂಗಡ ಹಣ ಕೇಳುವ ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನಗಳು ವಂಚನೆಯ ಸೂಚನೆಯಾಗಿವೆ. ಪರಿಶೀಲಿಸದ ಬಹುಮಾನ ಪಡೆಯಲು ಹಣ ಪಾವತಿಸಬೇಡಿ."
        }
    },

    {
        title: {
            en: "Challenge 4: The OTP Request",
            kn: "ಸವಾಲು 4: OTP ಕೇಳುವಿಕೆ"
        },

        message: {
            en: "I am customer support. Tell me the OTP received on your phone to verify your account.",
            kn: "ನಾನು ಗ್ರಾಹಕ ಸೇವಾ ಪ್ರತಿನಿಧಿ. ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬಂದ OTP ತಿಳಿಸಿ."
        },

        options: [
            {
                en: "A normal verification process",
                kn: "ಸಾಮಾನ್ಯ ಪರಿಶೀಲನಾ ಪ್ರಕ್ರಿಯೆ"
            },
            {
                en: "Request for confidential information",
                kn: "ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವುದು"
            },
            {
                en: "A festival greeting",
                kn: "ಹಬ್ಬದ ಶುಭಾಶಯ"
            }
        ],

        answer: 1,

        explanation: {
            en: "Never disclose OTPs, passwords or PINs to callers. Genuine support staff should not ask you to reveal them.",
            kn: "ಕರೆ ಮಾಡುವವರಿಗೆ OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN ತಿಳಿಸಬೇಡಿ. ನಿಜವಾದ ಗ್ರಾಹಕ ಸೇವಾ ಸಿಬ್ಬಂದಿ ಇವುಗಳನ್ನು ಕೇಳಬಾರದು."
        }
    },

    {
        title: {
            en: "Challenge 5: The Money Transfer Pressure",
            kn: "ಸವಾಲು 5: ಹಣ ವರ್ಗಾಯಿಸಲು ಒತ್ತಡ"
        },

        message: {
            en: "Your family member is in trouble. Transfer money immediately. Do not contact anyone else.",
            kn: "ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರು ತೊಂದರೆಯಲ್ಲಿದ್ದಾರೆ. ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ. ಬೇರೆ ಯಾರನ್ನೂ ಸಂಪರ್ಕಿಸಬೇಡಿ."
        },

        options: [
            {
                en: "Creating urgency and preventing verification",
                kn: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಸೃಷ್ಟಿಸಿ ಪರಿಶೀಲನೆ ತಡೆಯುವುದು"
            },
            {
                en: "A normal family conversation",
                kn: "ಸಾಮಾನ್ಯ ಕುಟುಂಬದ ಸಂಭಾಷಣೆ"
            },
            {
                en: "A genuine shopping offer",
                kn: "ನಿಜವಾದ ಶಾಪಿಂಗ್ ಆಫರ್"
            }
        ],

        answer: 0,

        explanation: {
            en: "Scammers use emotional pressure and secrecy. Contact your family member directly using a trusted number.",
            kn: "ವಂಚಕರು ಭಾವನಾತ್ಮಕ ಒತ್ತಡ ಮತ್ತು ರಹಸ್ಯವನ್ನು ಬಳಸುತ್ತಾರೆ. ವಿಶ್ವಾಸಾರ್ಹ ಸಂಖ್ಯೆಯ ಮೂಲಕ ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ."
        }
    }

];


// LANGUAGE TRANSLATIONS

const translations = {

    en: {
        home: "Home",
        dashboard: "Dashboard",
        quiz: "Quiz",

        tagline: "IDENTIFY THE MANIPULATION",
        heading: "🎭 Be the Scammer",

        description: "Examine suspicious messages and discover the tricks scammers use to manipulate people.",

        techniqueHeading: "Which manipulation technique do you notice?",

        challenge: "Challenge",
        of: "of",

        correct: "✅ Correct!",
        incorrect: "❌ Not Quite!",

        correctTechnique: "Correct technique:",

        next: "Next Challenge →",
        final: "See Final Result",

        completed: "🎉 Activity Completed!",

        score: "Your Score",

        excellent: "Excellent! You can recognise many common manipulation techniques.",

        practice: "Keep practising! Learn to recognise pressure, impersonation and suspicious requests.",

        viewDashboard: "View Dashboard",
        restart: "Try Again",

        footerText: "Building a safer digital world, one click at a time.",

        copyright: "© 2026 CyberShield. All Rights Reserved."
    },

    kn: {
        home: "ಮುಖಪುಟ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        quiz: "ಪ್ರಶ್ನೋತ್ತರ",

        tagline: "ವಂಚನೆಯ ತಂತ್ರಗಳನ್ನು ಗುರುತಿಸಿ",
        heading: "🎭 ವಂಚಕರ ತಂತ್ರಗಳನ್ನು ಗುರುತಿಸಿ",

        description: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ವಂಚಕರು ಜನರನ್ನು ಮೋಸಗೊಳಿಸಲು ಬಳಸುವ ತಂತ್ರಗಳನ್ನು ತಿಳಿಯಿರಿ.",

        techniqueHeading: "ನೀವು ಯಾವ ವಂಚನೆಯ ತಂತ್ರವನ್ನು ಗುರುತಿಸಿದ್ದೀರಿ?",

        challenge: "ಸವಾಲು",
        of: "/",

        correct: "✅ ಸರಿಯಾದ ಉತ್ತರ!",
        incorrect: "❌ ಸರಿಯಲ್ಲ!",

        correctTechnique: "ಸರಿಯಾದ ತಂತ್ರ:",

        next: "ಮುಂದಿನ ಸವಾಲು →",
        final: "ಅಂತಿಮ ಫಲಿತಾಂಶ ನೋಡಿ",

        completed: "🎉 ಚಟುವಟಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆ!",

        score: "ನಿಮ್ಮ ಅಂಕ",

        excellent: "ಅದ್ಭುತ! ನೀವು ಅನೇಕ ಸಾಮಾನ್ಯ ವಂಚನೆಯ ತಂತ್ರಗಳನ್ನು ಗುರುತಿಸಬಲ್ಲಿರಿ.",

        practice: "ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸ ಮಾಡಿ! ಒತ್ತಡ, ನಕಲಿ ಅಧಿಕಾರ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಬೇಡಿಕೆಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ.",

        viewDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ",
        restart: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",

        footerText: "ಪ್ರತಿ ಕ್ಲಿಕ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸೋಣ.",

        copyright: "© 2026 ಸೈಬರ್‌ಶೀಲ್ಡ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
    }

};


// VARIABLES

let currentChallenge = 0;
let score = 0;
let answered = false;


// GET LANGUAGE

function getLanguage() {

    return localStorage.getItem("cyberShieldLanguage") || "en";

}


// APPLY LANGUAGE

function applyLanguage() {

    const language = getLanguage();
    const words = translations[language];

    document.documentElement.lang = language;

    document.querySelectorAll("[data-translate]").forEach(element => {

        const key = element.getAttribute("data-translate");

        if (words[key]) {
            element.textContent = words[key];
        }

    });

    const languageButton = document.getElementById("languageButton");

    if (languageButton) {

        languageButton.textContent =
            language === "en" ? "ಕನ್ನಡ" : "English";

    }

    // Refresh current challenge in selected language
    showChallenge();

    // If the activity is already completed, refresh the result language
    if (currentChallenge >= challenges.length) {
        showResult();
    }

}


// DISPLAY CHALLENGE

function showChallenge() {

    const language = getLanguage();
    const words = translations[language];

    answered = false;

    const challenge = challenges[currentChallenge];

    document.getElementById("challengeProgress").textContent =
        `${words.challenge} ${currentChallenge + 1} ${words.of} ${challenges.length}`;

    document.getElementById("challengeTitle").textContent =
        challenge.title[language];

    document.getElementById("fakeMessage").textContent =
        challenge.message[language];

    const list = document.getElementById("techniqueList");

    list.innerHTML = "";

    challenge.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "technique-button";

        button.textContent = option[language];

        button.addEventListener("click", () => {
            checkTechnique(index);
        });

        list.appendChild(button);

    });

    document.getElementById("gameFeedback").style.display = "none";

    document.getElementById("nextGameButton").style.display = "none";

}


// CHECK ANSWER

function checkTechnique(selected) {

    if (answered) return;

    answered = true;

    const language = getLanguage();
    const words = translations[language];

    const challenge = challenges[currentChallenge];

    const correct = selected === challenge.answer;

    if (correct) {
        score++;
    }

    // SAVE ANSWER FOR DASHBOARD AND WEAK-SPOT PROFILE
    recordQuizAnswer("Manipulation Techniques", correct);

    // DISABLE ANSWER BUTTONS
    document.querySelectorAll(".technique-button").forEach((button, index) => {

        button.disabled = true;

        if (index === challenge.answer) {
            button.style.borderColor = "#279b70";
        }

        if (index === selected && !correct) {
            button.style.borderColor = "#e35d68";
        }

    });

    // SHOW FEEDBACK
    showFeedback(selected);

    const next = document.getElementById("nextGameButton");

    next.style.display = "inline-block";

    next.textContent =
        currentChallenge === challenges.length - 1
            ? words.final
            : words.next;

}


// SHOW FEEDBACK

function showFeedback(selected) {

    const language = getLanguage();
    const words = translations[language];

    const challenge = challenges[currentChallenge];

    const correct = selected === challenge.answer;

    const feedback = document.getElementById("gameFeedback");

    feedback.style.display = "block";

    feedback.innerHTML = `
        <h3>${correct ? words.correct : words.incorrect}</h3>

        <p>
            <strong>${words.correctTechnique}</strong>
            ${challenge.options[challenge.answer][language]}
        </p>

        <p>${challenge.explanation[language]}</p>
    `;

}


// NEXT CHALLENGE

function nextChallenge() {

    currentChallenge++;

    if (currentChallenge < challenges.length) {

        showChallenge();

    } else {

        showResult();

    }

}


// FINAL RESULT

function showResult() {

    const language = getLanguage();
    const words = translations[language];

    document.getElementById("challengeArea").style.display = "none";

    document.getElementById("gameResult").style.display = "block";

    document.getElementById("resultHeading").textContent =
        words.completed;

    document.getElementById("gameScore").textContent =
        `${words.score}: ${score}/${challenges.length}`;

    document.getElementById("gameMessage").textContent =
        score >= 4
            ? words.excellent
            : words.practice;

    document.querySelector('[data-translate="viewDashboard"]').textContent =
        words.viewDashboard;

    document.getElementById("restartGame").textContent =
        words.restart;

}


// RESTART ACTIVITY

function restartGame(event) {

    event.preventDefault();

    currentChallenge = 0;

    score = 0;

    document.getElementById("gameResult").style.display = "none";

    document.getElementById("challengeArea").style.display = "block";

    showChallenge();

}


// LANGUAGE BUTTON

document.getElementById("languageButton")
    .addEventListener("click", function () {

        const nextLanguage =
            getLanguage() === "en" ? "kn" : "en";

        localStorage.setItem("cyberShieldLanguage", nextLanguage);

        applyLanguage();

    });


// BUTTON EVENTS

document.getElementById("nextGameButton")
    .addEventListener("click", nextChallenge);

document.getElementById("restartGame")
    .addEventListener("click", restartGame);


// START ACTIVITY

applyLanguage();