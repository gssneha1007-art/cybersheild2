import { recordQuizAnswer } from "./scoring.js";

// CYBERSHIELD - BILINGUAL GENUINE OR FRAUD QUIZ

const questions = [

    {
        topic: "Phishing",

        question: {
            en: "You receive a message saying your bank account will be blocked unless you click an unknown link and verify your details. Is it genuine or fraud?",
            kn: "ಅಪರಿಚಿತ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸದಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿರ್ಬಂಧಿಸಲಾಗುತ್ತದೆ ಎಂದು ಸಂದೇಶ ಬರುತ್ತದೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "This is a phishing warning sign. Banks do not ask you to verify confidential information through suspicious links.",
            kn: "ಇದು ಫಿಶಿಂಗ್ ವಂಚನೆಯ ಸೂಚನೆಯಾಗಿದೆ. ಬ್ಯಾಂಕುಗಳು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳ ಮೂಲಕ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಕೇಳುವುದಿಲ್ಲ."
        }
    },

    {
        topic: "OTP Fraud",

        question: {
            en: "A caller asks you to share your OTP to receive a prize. Is this genuine or fraud?",
            kn: "ಬಹುಮಾನ ಪಡೆಯಲು ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳುವಂತೆ ಕರೆ ಮಾಡುವವರು ಕೇಳುತ್ತಾರೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "Never share your OTP. It can be used to authorise transactions or access accounts.",
            kn: "ನಿಮ್ಮ OTP ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅದನ್ನು ಹಣ ವರ್ಗಾವಣೆ ಅಥವಾ ಖಾತೆ ಪ್ರವೇಶಿಸಲು ಬಳಸಬಹುದು."
        }
    },

    {
        topic: "Online Payments",

        question: {
            en: "A stranger sends you a QR code and says you must scan it and enter your UPI PIN to receive money. Is it genuine or fraud?",
            kn: "ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಬೇಕು ಎಂದು ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ ಹೇಳುತ್ತಾರೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "You do not need to enter your UPI PIN to receive money. A PIN authorises a payment.",
            kn: "ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ನಮೂದಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. PIN ಹಣ ಪಾವತಿಯನ್ನು ಅನುಮೋದಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ."
        }
    },

    {
        topic: "Account Safety",

        question: {
            en: "You open your bank's official app directly and check your account balance without sharing your password. Is this genuine or fraud?",
            kn: "ನೀವು ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಆಪ್ ತೆರೆಯುತ್ತೀರಿ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳದೆ ಖಾತೆಯ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸುತ್ತೀರಿ. ಇದು ಸುರಕ್ಷಿತವೇ?"
        },

        answer: "Genuine",

        explanation: {
            en: "Using your bank's official app and keeping your credentials private is a safer practice.",
            kn: "ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಆಪ್ ಬಳಸುವುದು ಮತ್ತು ನಿಮ್ಮ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ರಹಸ್ಯವಾಗಿಡುವುದು ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸವಾಗಿದೆ."
        }
    },

    {
        topic: "APK Fraud",

        question: {
            en: "An unknown person sends you an APK file and asks you to install it to track a parcel. Is it genuine or fraud?",
            kn: "ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಲು APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವಂತೆ ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ ಕಳುಹಿಸುತ್ತಾರೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "Unknown APK files may contain harmful software. Use the official delivery app or website.",
            kn: "ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳಲ್ಲಿ ಅಪಾಯಕಾರಿ ಸಾಫ್ಟ್‌ವೇರ್ ಇರಬಹುದು. ಅಧಿಕೃತ ಡೆಲಿವರಿ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಬಳಸಿ."
        }
    },

    {
        topic: "Investment Fraud",

        question: {
            en: "An online group promises guaranteed high returns and asks you to deposit money to unlock your earnings. Is it genuine or fraud?",
            kn: "ಹೆಚ್ಚಿನ ಲಾಭ ಖಚಿತ ಎಂದು ಹೇಳುವ ಆನ್‌ಲೈನ್ ಗುಂಪು ನಿಮ್ಮ ಹಣವನ್ನು ಪಡೆಯಲು ಮೊದಲು ಹಣ ಠೇವಣಿ ಇಡುವಂತೆ ಕೇಳುತ್ತದೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "Guaranteed returns and demands for additional deposits are major warning signs.",
            kn: "ಖಚಿತ ಲಾಭದ ಭರವಸೆ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಹಣ ಠೇವಣಿ ಇಡುವಂತೆ ಕೇಳುವುದು ಪ್ರಮುಖ ವಂಚನೆಯ ಸೂಚನೆಗಳಾಗಿವೆ."
        }
    },

    {
        topic: "Digital Arrest",

        question: {
            en: "A person claiming to be a police officer threatens to arrest you over a video call unless you transfer money. Is it genuine or fraud?",
            kn: "ತಾನು ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ವ್ಯಕ್ತಿ ಹಣ ವರ್ಗಾಯಿಸದಿದ್ದರೆ ವಿಡಿಯೋ ಕಾಲ್ ಮೂಲಕ ಬಂಧಿಸುವುದಾಗಿ ಬೆದರಿಸುತ್ತಾರೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "This is a digital arrest scam pattern. End the call and independently verify through official authorities.",
            kn: "ಇದು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆಯ ವಿಧಾನವಾಗಿದೆ. ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಅಧಿಕೃತ ಅಧಿಕಾರಿಗಳ ಮೂಲಕ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ."
        }
    },

    {
        topic: "Account Safety",

        question: {
            en: "You receive a banking alert and contact your bank using the official number printed on your card. Is this genuine or fraud?",
            kn: "ಬ್ಯಾಂಕ್ ಎಚ್ಚರಿಕೆ ಸಂದೇಶ ಬಂದ ನಂತರ ನಿಮ್ಮ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಬ್ಯಾಂಕನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೀರಿ. ಇದು ಸುರಕ್ಷಿತವೇ?"
        },

        answer: "Genuine",

        explanation: {
            en: "Contacting your bank through an independently verified official channel is a safer action.",
            kn: "ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಬ್ಯಾಂಕನ್ನು ಸಂಪರ್ಕಿಸುವುದು ಸುರಕ್ಷಿತ ಕ್ರಮವಾಗಿದೆ."
        }
    },

    {
        topic: "Deepfake Fraud",

        question: {
            en: "Someone calls using a voice that sounds like your family member and urgently asks for money. You transfer it without checking. Is this safe or risky?",
            kn: "ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರ ಧ್ವನಿಯಂತೆ ಕೇಳಿಸುವ ಧ್ವನಿಯಲ್ಲಿ ಯಾರೋ ಕರೆ ಮಾಡಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳುತ್ತಾರೆ. ಪರಿಶೀಲಿಸದೆ ಹಣ ವರ್ಗಾಯಿಸುತ್ತೀರಿ. ಇದು ಸುರಕ್ಷಿತವೇ ಅಥವಾ ಅಪಾಯಕಾರಿಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "AI can imitate voices. Verify urgent money requests by calling the person using their saved number.",
            kn: "AI ತಂತ್ರಜ್ಞಾನ ಧ್ವನಿಯನ್ನು ಅನುಕರಿಸಬಹುದು. ಹಣ ಕೇಳಿದಾಗ ಆ ವ್ಯಕ್ತಿಯ ಉಳಿಸಿರುವ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ."
        }
    },

    {
        topic: "Screen Sharing",

        question: {
            en: "An unknown caller asks you to install a screen-sharing app to solve a banking problem. Is this genuine or fraud?",
            kn: "ಬ್ಯಾಂಕ್ ಸಮಸ್ಯೆ ಪರಿಹರಿಸಲು ಸ್ಕ್ರೀನ್ ಶೇರಿಂಗ್ ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವಂತೆ ಅಪರಿಚಿತ ಕರೆ ಮಾಡುವವರು ಕೇಳುತ್ತಾರೆ. ಇದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?"
        },

        answer: "Fraud",

        explanation: {
            en: "Remote access can expose your private information and banking activity. Never give unknown callers access.",
            kn: "ರಿಮೋಟ್ ಆಕ್ಸೆಸ್ ಮೂಲಕ ನಿಮ್ಮ ಖಾಸಗಿ ಮಾಹಿತಿ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಚಟುವಟಿಕೆಗಳನ್ನು ನೋಡಬಹುದು. ಅಪರಿಚಿತರಿಗೆ ಪ್ರವೇಶ ನೀಡಬೇಡಿ."
        }
    }

];


// LANGUAGE TEXT

const translations = {

    en: {
        home: "Home",
        dashboard: "Dashboard",
        simulator: "Simulator",

        tagline: "TEST YOUR CYBER AWARENESS",
        heading: "🧠 Genuine or Fraud?",
        description: "Read each situation carefully and decide whether it is genuine or a possible scam.",

        genuine: "Genuine",
        fraud: "Fraud",

        correct: "✅ Correct Answer!",
        incorrect: "❌ Incorrect Answer",

        correctAnswer: "Correct answer:",
        explanation: "Explanation:",

        next: "Next Question →",
        final: "See Final Result",

        question: "Question",
        of: "of",

        completed: "Quiz Completed!",

        excellent: "Excellent! You have strong cyber safety awareness.",
        good: "Good effort! Practise more to improve your awareness.",
        keepLearning: "Keep learning! Review the explanations and try again.",

        viewDashboard: "View Dashboard",
        restart: "Try Again",

        footerText: "Building a safer digital world, one click at a time.",
        copyright: "© 2026 CyberShield. All Rights Reserved."
    },

    kn: {
        home: "ಮುಖಪುಟ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        simulator: "ಅನುಕರಣೆ",

        tagline: "ನಿಮ್ಮ ಸೈಬರ್ ಅರಿವನ್ನು ಪರೀಕ್ಷಿಸಿ",
        heading: "🧠 ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ?",
        description: "ಪ್ರತಿಯೊಂದು ಸನ್ನಿವೇಶವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ ಅದು ನಿಜವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ನಿರ್ಧರಿಸಿ.",

        genuine: "ನಿಜ",
        fraud: "ವಂಚನೆ",

        correct: "✅ ಸರಿಯಾದ ಉತ್ತರ!",
        incorrect: "❌ ತಪ್ಪಾದ ಉತ್ತರ",

        correctAnswer: "ಸರಿಯಾದ ಉತ್ತರ:",
        explanation: "ವಿವರಣೆ:",

        next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ →",
        final: "ಅಂತಿಮ ಫಲಿತಾಂಶ ನೋಡಿ",

        question: "ಪ್ರಶ್ನೆ",
        of: "/",

        completed: "ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!",

        excellent: "ಅದ್ಭುತ! ನಿಮಗೆ ಉತ್ತಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅರಿವು ಇದೆ.",
        good: "ಉತ್ತಮ ಪ್ರಯತ್ನ! ನಿಮ್ಮ ಅರಿವನ್ನು ಹೆಚ್ಚಿಸಲು ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸ ಮಾಡಿ.",
        keepLearning: "ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ! ವಿವರಣೆಗಳನ್ನು ಓದಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

        viewDashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ",
        restart: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",

        footerText: "ಪ್ರತಿ ಕ್ಲಿಕ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸೋಣ.",
        copyright: "© 2026 ಸೈಬರ್‌ಶೀಲ್ಡ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
    }

};


// QUIZ VARIABLES

let currentQuestion = 0;
let correctAnswers = 0;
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

    displayQuestion();

}


// DISPLAY QUESTION

function displayQuestion() {

    const language = getLanguage();
    const words = translations[language];

    answered = false;

    const question = questions[currentQuestion];

    document.getElementById("quizProgress").textContent =
        `${words.question} ${currentQuestion + 1} ${words.of} ${questions.length}`;

    document.getElementById("questionText").textContent =
        question.question[language];

    const options = document.getElementById("quizOptions");

    options.innerHTML = "";

    const answerOptions = [
        {
            value: "Genuine",
            label: words.genuine
        },
        {
            value: "Fraud",
            label: words.fraud
        }
    ];

    answerOptions.forEach(option => {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option.label;

        button.addEventListener("click", () => {
            checkAnswer(option.value);
        });

        options.appendChild(button);

    });

    document.getElementById("quizFeedback").style.display = "none";

    document.getElementById("nextButton").style.display = "none";

}


// CHECK ANSWER

function checkAnswer(selectedAnswer) {

    if (answered) return;

    answered = true;
    window.quizSelectedAnswer=selectedAnswer;

    const language = getLanguage();
    const words = translations[language];

    const question = questions[currentQuestion];

    const isCorrect = selectedAnswer === question.answer;

    if (isCorrect) {
        correctAnswers++;
    }

    // SAVE ANSWER FOR DASHBOARD AND WEAK-SPOT PROFILE

    recordQuizAnswer(question.topic, isCorrect);


    // DISABLE BUTTONS AND SHOW CORRECT ANSWER

    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {

        button.disabled = true;

        const actualAnswer = index === 0 ? "Genuine" : "Fraud";

        if (actualAnswer === question.answer) {
            button.style.borderColor = "#279b70";
        }

        if (
            actualAnswer === selectedAnswer &&
            !isCorrect
        ) {
            button.style.borderColor = "#e35d68";
        }

    });


    // DISPLAY FEEDBACK

    showFeedback();

    const nextButton = document.getElementById("nextButton");

    nextButton.style.display = "inline-block";

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? words.final
            : words.next;

}


// SHOW FEEDBACK

function showFeedback() {

    const language = getLanguage();
    const words = translations[language];

    const question = questions[currentQuestion];

    const isCorrect = answered &&
        document.querySelectorAll(".quiz-option")[0].disabled;

    // Determine correctness from the selected answer stored below
    const feedback = document.getElementById("quizFeedback");

    const selected = window.quizSelectedAnswer;

    const correct = selected === question.answer;

    feedback.style.display = "block";

    feedback.innerHTML = `
        <h3>${correct ? words.correct : words.incorrect}</h3>

        <p>
            <strong>${words.correctAnswer}</strong>
            ${words[question.answer.toLowerCase()]}
        </p>

        <p>
            <strong>${words.explanation}</strong>
            ${question.explanation[language]}
        </p>
    `;

}


// NEXT QUESTION

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        showFinalResult();

    }

}


// FINAL RESULT

function showFinalResult() {

    const language = getLanguage();
    const words = translations[language];

    document.getElementById("quizGame").style.display = "none";

    const result = document.getElementById("quizResult");

    result.style.display = "block";

    document.getElementById("resultHeading").textContent =
        words.completed;

    document.getElementById("finalScore").textContent =
        `${correctAnswers}/${questions.length}`;

    let message;

    if (correctAnswers >= 8) {

        message = words.excellent;

    } else if (correctAnswers >= 5) {

        message = words.good;

    } else {

        message = words.keepLearning;

    }

    document.getElementById("finalMessage").textContent = message;

    document.querySelector('[data-translate="viewDashboard"]').textContent =
        words.viewDashboard;

    document.getElementById("restartQuiz").textContent =
        words.restart;

}


// RESTART QUIZ

function restartQuiz(event) {

    event.preventDefault();

    currentQuestion = 0;
    correctAnswers = 0;

    document.getElementById("quizResult").style.display = "none";

    document.getElementById("quizGame").style.display = "block";

    displayQuestion();

}


// LANGUAGE BUTTON

document.getElementById("languageButton")
    .addEventListener("click", function () {

        const nextLanguage =
            getLanguage() === "en" ? "kn" : "en";

        localStorage.setItem("cyberShieldLanguage", nextLanguage);

        applyLanguage();

    });


// CONNECT BUTTONS

document.getElementById("nextButton")
    .addEventListener("click", nextQuestion);

document.getElementById("restartQuiz")
    .addEventListener("click", restartQuiz);


// START QUIZ

applyLanguage();