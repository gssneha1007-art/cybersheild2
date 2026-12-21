const PROGRESS_KEY = "cyberShieldProgress";

const translations = {
    en: {
        empty: "Complete quiz activities to discover your weak spots.",
        correct: "Correct",
        incorrect: "Incorrect",
        accuracy: "Accuracy",
        practice: "⚠️ Needs more practice",
        good: "✓ Good progress"
    },
    kn: {
        empty: "ನಿಮ್ಮ ದುರ್ಬಲ ವಿಷಯಗಳನ್ನು ತಿಳಿಯಲು ಕೆಲವು ಚಟುವಟಿಕೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
        correct: "ಸರಿಯಾದ ಉತ್ತರಗಳು",
        incorrect: "ತಪ್ಪಾದ ಉತ್ತರಗಳು",
        accuracy: "ನಿಖರತೆ",
        practice: "⚠️ ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸ ಅಗತ್ಯವಿದೆ",
        good: "✓ ಉತ್ತಮ ಪ್ರಗತಿ"
    }
};

export function displayWeakSpots() {
    const container = document.getElementById("weakSpotList");
    if (!container) return;

    const language = document.documentElement.lang === "kn" ? "kn" : "en";
    const words = translations[language];

    const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
        topics: {}
    };

    const topics = progress.topics || {};
    const topicNames = Object.keys(topics);

    if (topicNames.length === 0) {
        container.innerHTML = `<p class="weak-item">${words.empty}</p>`;
        return;
    }

    const sortedTopics = topicNames.sort(
        (a, b) => (topics[b].wrong || 0) - (topics[a].wrong || 0)
    );

    container.innerHTML = "";

    sortedTopics.forEach(topic => {
        const correct = topics[topic].correct || 0;
        const wrong = topics[topic].wrong || 0;
        const total = correct + wrong;

        const accuracy = total > 0
            ? Math.round((correct / total) * 100)
            : 0;

        const item = document.createElement("div");
        item.className = "weak-item";

        const topicHeading = document.createElement("strong");
        topicHeading.textContent = topic;

        const details = document.createElement("p");
        details.textContent =
            `${words.correct}: ${correct} | ${words.incorrect}: ${wrong}`;

        const accuracyText = document.createElement("p");
        accuracyText.textContent = `${words.accuracy}: ${accuracy}%`;

        const bar = document.createElement("div");
        bar.className = "score-bar";

        const fill = document.createElement("div");
        fill.className = "score-fill";
        fill.style.width = `${accuracy}%`;

        bar.appendChild(fill);

        const feedback = document.createElement("p");
        feedback.textContent =
            accuracy < 60 ? words.practice : words.good;

        item.appendChild(topicHeading);
        item.appendChild(details);
        item.appendChild(accuracyText);
        item.appendChild(bar);
        item.appendChild(feedback);

        container.appendChild(item);
    });
}

document.addEventListener("DOMContentLoaded", displayWeakSpots);

// Refresh the weak-spot text when the language changes.
const languageObserver = new MutationObserver(() => {
    displayWeakSpots();
});

languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
});