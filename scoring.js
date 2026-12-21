// CYBERSHIELD - CYBER SAFETY SCORING SYSTEM

const STORAGE_KEY = "cyberShieldProgress";

function getProgress() {
    let saved;

    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
        saved = null;
    }

    return {
        quizCount: saved?.quizCount || 0,
        correctCount: saved?.correctCount || 0,
        scenarioCount: saved?.scenarioCount || 0,
        totalQuestions: saved?.totalQuestions || 0,
        topics: saved?.topics || {},
        ...saved
    };
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function updateTopic(progress, topic, isCorrect) {
    if (!progress.topics[topic]) {
        progress.topics[topic] = {
            correct: 0,
            wrong: 0
        };
    }

    if (isCorrect) {
        progress.topics[topic].correct++;
    } else {
        progress.topics[topic].wrong++;
    }
}

// RECORD QUIZ OR LEARNING ACTIVITY ANSWER

export function recordQuizAnswer(topic, isCorrect) {
    const progress = getProgress();

    progress.totalQuestions++;
    progress.quizCount++;

    if (isCorrect) {
        progress.correctCount++;
    }

    updateTopic(progress, topic, isCorrect);

    saveProgress(progress);
    updateDashboard();
}

// RECORD SCAM SIMULATOR ANSWER

export function recordScenario(isCorrect = false) {
    const progress = getProgress();

    progress.scenarioCount++;
    progress.totalQuestions++;

    if (isCorrect) {
        progress.correctCount++;
    }

    updateTopic(progress, "Scam Simulator", isCorrect);

    saveProgress(progress);
    updateDashboard();
}

// CALCULATE CYBER SAFETY SCORE

export function calculateSafetyScore() {
    const progress = getProgress();

    if (progress.totalQuestions === 0) {
        return 0;
    }

    return Math.round(
        (progress.correctCount / progress.totalQuestions) * 100
    );
}

// UPDATE DASHBOARD

export function updateDashboard() {
    const progress = getProgress();
    const score = calculateSafetyScore();

    const scoreElement = document.getElementById("safetyScore");
    const fillElement = document.getElementById("scoreFill");
    const messageElement = document.getElementById("scoreMessage");

    if (scoreElement) {
        scoreElement.textContent = score;
    }

    if (fillElement) {
        fillElement.style.width = score + "%";
    }

    if (messageElement) {
        if (progress.totalQuestions === 0) {
            messageElement.textContent =
                "Complete learning activities to calculate your score.";
        } else if (score >= 80) {
            messageElement.textContent =
                "Excellent! You have strong cyber safety awareness.";
        } else if (score >= 50) {
            messageElement.textContent =
                "Good progress! Keep practising.";
        } else {
            messageElement.textContent =
                "Keep learning and practising cyber safety.";
        }
    }

    const quizElement = document.getElementById("quizCount");
    const correctElement = document.getElementById("correctCount");
    const scenarioElement = document.getElementById("scenarioCount");

    if (quizElement) {
        quizElement.textContent = progress.totalQuestions;
    }

    if (correctElement) {
        correctElement.textContent = progress.correctCount;
    }

    if (scenarioElement) {
        scenarioElement.textContent = progress.scenarioCount;
    }
}

// LOAD SAVED PROGRESS

document.addEventListener("DOMContentLoaded", updateDashboard);