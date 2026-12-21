let largeTextEnabled = false;

const instructions = [
    {
        english: "Welcome to your Cyber Safety Dashboard.",
        kannada: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸ್ವಾಗತ."
    },
    {
        english: "Your cyber safety score shows how well you identify online threats.",
        kannada: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಅಂಕವು ಆನ್‌ಲೈನ್ ಅಪಾಯಗಳನ್ನು ನೀವು ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಗುರುತಿಸುತ್ತೀರಿ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ."
    },
    {
        english: "Your weak spot profile shows topics where you need more practice.",
        kannada: "ನಿಮ್ಮ ದುರ್ಬಲ ವಿಷಯಗಳ ಪಟ್ಟಿ ನೀವು ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸ ಮಾಡಬೇಕಾದ ವಿಷಯಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."
    },
    {
        english: "Never share your OTP, password or PIN with anyone.",
        kannada: "ನಿಮ್ಮ ಒಟಿಪಿ, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಪಿನ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
    },
    {
        english: "Do not click suspicious links. Verify the sender before opening links.",
        kannada: "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ. ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ."
    }
];

function getLanguage() {
    return document.documentElement.lang === "kn" ? "kn" : "en";
}

function updateButtonText() {
    const button = document.getElementById("largeTextButton");

    if (!button) return;

    const language = getLanguage();

    if (language === "kn") {
        button.textContent = largeTextEnabled
            ? "A- ಸಾಮಾನ್ಯ ಅಕ್ಷರಗಳು"
            : "A+ ದೊಡ್ಡ ಅಕ್ಷರಗಳು";
    } else {
        button.textContent = largeTextEnabled
            ? "A- Normal Text"
            : "A+ Larger Text";
    }
}

function speakInstructions() {
    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support audio instructions.");
        return;
    }

    window.speechSynthesis.cancel();

    const language = getLanguage();

    instructions.forEach(item => {
        const message = language === "kn"
            ? item.kannada
            : item.english;

        const speech = new SpeechSynthesisUtterance(message);

        speech.lang = language === "kn" ? "kn-IN" : "en-IN";
        speech.rate = 0.9;

        window.speechSynthesis.speak(speech);
    });

    const message = document.getElementById("audioMessage");

    if (message) {
        message.textContent = language === "kn"
            ? "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳನ್ನು ಆಲಿಸಿ."
            : "Playing cyber safety instructions...";
    }
}

function toggleLargeText() {
    largeTextEnabled = !largeTextEnabled;

    document.body.classList.toggle("large-text", largeTextEnabled);

    updateButtonText();
}

document.addEventListener("DOMContentLoaded", function () {
    const audioButton = document.getElementById("audioButton");
    const largeTextButton = document.getElementById("largeTextButton");

    if (audioButton) {
        audioButton.addEventListener("click", speakInstructions);
    }

    if (largeTextButton) {
        largeTextButton.addEventListener("click", toggleLargeText);
    }

    updateButtonText();
});

// Update the larger-text button when English/Kannada changes.
const languageObserver = new MutationObserver(() => {
    updateButtonText();
});

languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
});

window.addEventListener("beforeunload", function () {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
});