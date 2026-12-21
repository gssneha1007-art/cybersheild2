import { recordQuizAnswer } from "./scoring.js";

// CYBERSHIELD - FAMILY SHIELD DRILL

const familyQuestions = [
    {
        topic: "Family Shield - OTP Safety",
        question: {
            en: "A caller says they are from your bank and asks for your OTP. What should you do?",
            kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇವೆ ಎಂದು ಹೇಳಿ OTP ಕೇಳಿದರೆ ನೀವು ಏನು ಮಾಡಬೇಕು?"
        },
        options: [
            { en: "Share the OTP", kn: "OTP ಹಂಚಿಕೊಳ್ಳಿ" },
            { en: "Refuse and contact the bank through its official channel", kn: "ನಿರಾಕರಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಪರ್ಕದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ" },
            { en: "Send the OTP through WhatsApp", kn: "WhatsApp ಮೂಲಕ OTP ಕಳುಹಿಸಿ" }
        ],
        answer: 1,
        explanation: {
            en: "Never share OTPs with anyone. Contact your bank using an independently verified channel.",
            kn: "ಯಾರೊಂದಿಗೂ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಪರ್ಕದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
        }
    },
    {
        topic: "Family Shield - Digital Arrest",
        question: {
            en: "Someone claiming to be a police officer threatens your family over a video call. What is the safest response?",
            kn: "ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ವ್ಯಕ್ತಿ ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?"
        },
        options: [
            { en: "Transfer money immediately", kn: "ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ" },
            { en: "Follow all their instructions", kn: "ಅವರ ಎಲ್ಲಾ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ" },
            { en: "End the call and independently verify with official authorities", kn: "ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಅಧಿಕಾರಿಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ" }
        ],
        answer: 2,
        explanation: {
            en: "Threats of arrest over video calls and demands for money are digital arrest scam warning signs.",
            kn: "ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ಬಂಧನದ ಬೆದರಿಕೆ ಮತ್ತು ಹಣದ ಬೇಡಿಕೆ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳಾಗಿವೆ."
        }
    },
    {
        topic: "Family Shield - QR Code Safety",
        question: {
            en: "A stranger asks you to scan a QR code and enter your UPI PIN to receive money. What should you do?",
            kn: "ಹಣ ಸ್ವೀಕರಿಸಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಲು ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?"
        },
        options: [
            { en: "Enter the PIN", kn: "PIN ನಮೂದಿಸಿ" },
            { en: "Refuse and verify the payment request", kn: "ನಿರಾಕರಿಸಿ ಮತ್ತು ಪಾವತಿ ವಿನಂತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ" },
            { en: "Ask them to send another QR code", kn: "ಮತ್ತೊಂದು QR ಕೋಡ್ ಕಳುಹಿಸಲು ಹೇಳಿ" }
        ],
        answer: 1,
        explanation: {
            en: "A UPI PIN authorises a payment. You do not need to enter it to receive money.",
            kn: "UPI PIN ಹಣ ಪಾವತಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ. ಹಣ ಸ್ವೀಕರಿಸಲು PIN ನಮೂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲ."
        }
    },
    {
        topic: "Family Shield - APK Safety",
        question: {
            en: "You receive an unknown APK file claiming to be a delivery tracking application. What should you do?",
            kn: "ಡೆಲಿವರಿ ಟ್ರ್ಯಾಕಿಂಗ್ ಅಪ್ಲಿಕೇಶನ್ ಎಂದು ಹೇಳುವ ಅಪರಿಚಿತ APK ಫೈಲ್ ಬಂದರೆ ಏನು ಮಾಡಬೇಕು?"
        },
        options: [
            { en: "Install it immediately", kn: "ತಕ್ಷಣ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ" },
            { en: "Forward it to everyone", kn: "ಎಲ್ಲರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಿ" },
            { en: "Avoid installing it and use the official delivery app", kn: "ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ ಮತ್ತು ಅಧಿಕೃತ ಡೆಲಿವರಿ ಆಪ್ ಬಳಸಿ" }
        ],
        answer: 2,
        explanation: {
            en: "Unknown APK files may contain malware. Use trusted app stores and official websites.",
            kn: "ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳಲ್ಲಿ ಮಾಲ್‌ವೇರ್ ಇರಬಹುದು. ವಿಶ್ವಾಸಾರ್ಹ ಆಪ್ ಸ್ಟೋರ್ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಬಳಸಿ."
        }
    },
    {
        topic: "Family Shield - Deepfake Safety",
        question: {
            en: "A voice that sounds like your relative urgently asks for money. What should you do?",
            kn: "ನಿಮ್ಮ ಸಂಬಂಧಿಯ ಧ್ವನಿಯಂತೆ ಕೇಳಿಸುವ ಧ್ವನಿಯಲ್ಲಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳಿದರೆ ಏನು ಮಾಡಬೇಕು?"
        },
        options: [
            { en: "Transfer money immediately", kn: "ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ" },
            { en: "Call your relative using their saved number to verify", kn: "ನಿಮ್ಮ ಸಂಬಂಧಿಯ ಉಳಿಸಿದ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ" },
            { en: "Send your bank details", kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಿ" }
        ],
        answer: 1,
        explanation: {
            en: "AI can imitate familiar voices. Always verify urgent requests through a separate trusted channel.",
            kn: "AI ಪರಿಚಿತ ಧ್ವನಿಗಳನ್ನು ಅನುಕರಿಸಬಹುದು. ತುರ್ತು ಹಣದ ವಿನಂತಿಗಳನ್ನು ಮತ್ತೊಂದು ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
        }
    }
];

const translations = {
    en: {
        startTitle: "Start Family Drill",
        nameLabel: "Enter Family Member Name",
        namePlaceholder: "Enter name",
        startButton: "Start Drill",
        progress: "Question",
        answering: "Answering:",
        correct: "✅ Correct Answer!",
        incorrect: "❌ Incorrect Answer",
        correctAction: "Correct action:",
        safetyLesson: "Safety lesson:",
        next: "Next Question →",
        result: "View Family Result",
        resultTitle: "Family Drill Result",
        excellent: "Excellent! Your family has developed good cyber safety awareness.",
        practise: "Keep practising together. Discuss each safety lesson as a family.",
        restart: "Try Again",
        enterName: "Please enter a family member name.",
        complete: "Family Shield Drill completed!",
        home: "Home",
dashboard: "Dashboard",
emergency: "Emergency Help",
tagline: "LEARN AND STAY SAFE TOGETHER",
heading: "👨‍👩‍👧‍👦 Family Shield Drill",
intro: "Practise cyber safety together. Discuss each situation and choose the safest action.",
startDescription: "Enter the name of the family member who is answering. Take turns answering the questions.",
footerText: "Building a safer digital world, one click at a time.",
copyright: "© 2026 CyberShield. All Rights Reserved."
    },
    kn: {
        startTitle: "ಕುಟುಂಬ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ",
        nameLabel: "ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        namePlaceholder: "ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        startButton: "ಅಭ್ಯಾಸ ಪ್ರಾರಂಭಿಸಿ",
        progress: "ಪ್ರಶ್ನೆ",
        answering: "ಉತ್ತರಿಸುತ್ತಿರುವವರು:",
        correct: "✅ ಸರಿಯಾದ ಉತ್ತರ!",
        incorrect: "❌ ತಪ್ಪಾದ ಉತ್ತರ",
        correctAction: "ಸರಿಯಾದ ಕ್ರಮ:",
        safetyLesson: "ಸುರಕ್ಷತಾ ಪಾಠ:",
        next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ →",
        result: "ಕುಟುಂಬದ ಫಲಿತಾಂಶ ನೋಡಿ",
        resultTitle: "ಕುಟುಂಬದ ಅಭ್ಯಾಸದ ಫಲಿತಾಂಶ",
        excellent: "ಅದ್ಭುತ! ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಉತ್ತಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅರಿವು ಇದೆ.",
        practise: "ಒಟ್ಟಿಗೆ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ. ಪ್ರತಿಯೊಂದು ಸುರಕ್ಷತಾ ಪಾಠವನ್ನು ಕುಟುಂಬದೊಂದಿಗೆ ಚರ್ಚಿಸಿ.",
        restart: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
        enterName: "ದಯವಿಟ್ಟು ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
        complete: "ಕುಟುಂಬದ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ ಪೂರ್ಣಗೊಂಡಿದೆ!",
        home: "ಮುಖಪುಟ",
dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
emergency: "ತುರ್ತು ಸಹಾಯ",
tagline: "ಒಟ್ಟಾಗಿ ಕಲಿಯಿರಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಿ",
heading: "👨‍👩‍👧‍👦 ಕುಟುಂಬ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸ",
intro: "ಒಟ್ಟಾಗಿ ಸೈಬರ್ ಸುರಕ್ಷತೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಪ್ರತಿಯೊಂದು ಪರಿಸ್ಥಿತಿಯನ್ನು ಚರ್ಚಿಸಿ ಸುರಕ್ಷಿತ ಕ್ರಮವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
startDescription: "ಉತ್ತರಿಸುವ ಕುಟುಂಬದ ಸದಸ್ಯರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ. ಪ್ರತಿಯೊಬ್ಬರೂ ಸರದಿಯಂತೆ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.",
footerText: "ಪ್ರತಿ ಕ್ಲಿಕ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸೋಣ.",
copyright: "© 2026 CyberShield. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
    }
};

let language = localStorage.getItem("cyberShieldLanguage") || "en";
let questionIndex = 0;
let familyScore = 0;
let memberName = "";
let hasAnswered = false;
let selectedAnswer = null;

const startArea = document.getElementById("familyStart");
const questionArea = document.getElementById("familyQuestion");
const resultArea = document.getElementById("familyResult");

function words() {
    return translations[language];
}

function applyLanguage() {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.dataset.translate;
        if (words()[key]) element.textContent = words()[key];
    });

    const nameInput = document.getElementById("familyName");
    if (nameInput) nameInput.placeholder = words().namePlaceholder;

    const languageButton = document.getElementById("languageButton");
    if (languageButton) {
        languageButton.textContent = language === "en" ? "ಕನ್ನಡ" : "English";
    }

    if (questionArea.style.display !== "none" && questionIndex < familyQuestions.length) {
        displayFamilyQuestion();
    }

    if (resultArea.style.display !== "none") {
        showFamilyResult();
    }
}

document.getElementById("languageButton")?.addEventListener("click", () => {
    language = language === "en" ? "kn" : "en";
    localStorage.setItem("cyberShieldLanguage", language);
    applyLanguage();
});

document.getElementById("startFamily").addEventListener("click", function () {
    memberName = document.getElementById("familyName").value.trim();

    if (!memberName) {
        alert(words().enterName);
        return;
    }

    questionIndex = 0;
    familyScore = 0;
    hasAnswered = false;
    selectedAnswer = null;

    startArea.style.display = "none";
    questionArea.style.display = "block";
    resultArea.style.display = "none";

    displayFamilyQuestion();
});

function displayFamilyQuestion() {
    const question = familyQuestions[questionIndex];

    document.getElementById("familyProgress").textContent =
        `${words().progress} ${questionIndex + 1} / ${familyQuestions.length}`;

    document.getElementById("familyMember").textContent =
        `${words().answering} ${memberName}`;

    document.getElementById("familyQuestionText").textContent =
        question.question[language];

    const optionsContainer = document.getElementById("familyOptions");
    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "family-option";
        button.textContent = option[language];
        button.disabled = hasAnswered;

        if (hasAnswered && index === question.answer) {
            button.classList.add("correct-option");
        }

        button.addEventListener("click", () => checkFamilyAnswer(index));
        optionsContainer.appendChild(button);
    });

    const feedback = document.getElementById("familyFeedback");
    const nextButton = document.getElementById("familyNext");

    if (hasAnswered) {
        showAnswerFeedback();
        nextButton.style.display = "block";
        nextButton.textContent =
            questionIndex === familyQuestions.length - 1
                ? words().result
                : words().next;
    } else {
        feedback.style.display = "none";
        nextButton.style.display = "none";
    }
}

function checkFamilyAnswer(selectedIndex) {
    if (hasAnswered) return;

    hasAnswered = true;
    selectedAnswer = selectedIndex;

    const question = familyQuestions[questionIndex];
    const correct = selectedIndex === question.answer;

    if (correct) familyScore++;

    // Record this answer exactly once in the shared dashboard system.
    recordQuizAnswer(question.topic, correct);

    displayFamilyQuestion();
}

function showAnswerFeedback() {
    const question = familyQuestions[questionIndex];
    const correct = selectedAnswer === question.answer;
    const feedback = document.getElementById("familyFeedback");

    feedback.style.display = "block";

    feedback.innerHTML = `
        <h3>${correct ? words().correct : words().incorrect}</h3>
        <p><strong>${words().correctAction}</strong>
        ${question.options[question.answer][language]}</p>
        <p><strong>${words().safetyLesson}</strong>
        ${question.explanation[language]}</p>
    `;
}

document.getElementById("familyNext").addEventListener("click", function () {
    if (!hasAnswered) return;

    questionIndex++;

    if (questionIndex < familyQuestions.length) {
        hasAnswered = false;
        selectedAnswer = null;
        displayFamilyQuestion();
    } else {
        showFamilyResult();
    }
});

function showFamilyResult() {
    questionArea.style.display = "none";
    resultArea.style.display = "block";

    document.getElementById("familyFinalScore").textContent =
        `${familyScore}/${familyQuestions.length}`;

    document.getElementById("familyFinalMessage").textContent =
        familyScore >= 4 ? words().excellent : words().practise;
}

document.getElementById("restartFamily").addEventListener("click", function () {
    resultArea.style.display = "none";
    startArea.style.display = "block";

    document.getElementById("familyName").value = "";

    questionIndex = 0;
    familyScore = 0;
    hasAnswered = false;
    selectedAnswer = null;
});

applyLanguage();