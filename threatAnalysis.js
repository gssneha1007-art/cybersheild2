// CYBERSHIELD - BILINGUAL THREAT DETECTION ENGINE

const translations = {
    en: {
        home: "Home",
        dashboard: "Dashboard",
        simulator: "Simulator",
        tagline: "THINK BEFORE YOU CLICK",
        heading: "🔍 Threat Detection Centre",
        description: "Check suspicious links, messages and QR-code content before taking action.",

        linkTitle: "🔗 Link Checker",
        linkDescription: "Paste a website URL to identify suspicious patterns.",
        linkPlaceholder: "Example: https://example.com",
        checkLink: "Check Link",

        messageTitle: "💬 Message Checker",
        messageDescription: "Paste an SMS, WhatsApp message or email.",
        messagePlaceholder: "Paste your suspicious message here...",
        analyseMessage: "Analyse Message",

        qrTitle: "📱 QR Code Checker",
        qrDescription: "Paste the URL or text decoded from a QR code. Do not enter passwords or private information.",
        qrPlaceholder: "Paste decoded QR-code URL or text here...",
        checkQR: "Check QR Content",

        safetyTitle: "🛡️ Quick Safety Tips",
        remember: "Remember these important rules:",
        tip1: "Never share your OTP or UPI PIN.",
        tip2: "Do not open unknown links.",
        tip3: "Never install APK files sent by strangers.",
        tip4: "Verify payment requests independently.",
        tip5: "Do not scan unknown QR codes without checking.",

        importantTitle: "⚠️ Important Information",
        importantDescription: "CyberShield uses educational pattern-based checks. It cannot guarantee that a website, message or QR code is safe or fraudulent. Always verify suspicious requests through official sources.",

        footerText: "Building a safer digital world, one click at a time.",
        copyright: "© 2026 CyberShield. All Rights Reserved.",

        safe: "Safe",
        suspicious: "Suspicious",
        fraud: "Potentially Fraudulent",
        warningSigns: "Warning signs:",
        noWarnings: "No listed warning patterns were detected.",
        advice: "Safety advice:",
        invalidURL: "The entered address is not a valid URL.",
        checkAddress: "Check the address carefully. Do not open an invalid or unfamiliar link.",
        enterLink: "Please enter a website link.",
        enterMessage: "Please paste a message first.",
        enterQR: "Please paste decoded QR-code content.",
        invalidQR: "The decoded QR content contains an invalid URL.",
        qrPayment: "The QR content appears to contain a payment instruction. Verify the recipient and amount before paying."
    },

    kn: {
        home: "ಮುಖಪುಟ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        simulator: "ಅನುಕರಣೆ",
        tagline: "ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಯೋಚಿಸಿ",
        heading: "🔍 ಅಪಾಯ ಪತ್ತೆ ಕೇಂದ್ರ",
        description: "ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು, ಸಂದೇಶಗಳು ಮತ್ತು QR ಕೋಡ್ ವಿಷಯವನ್ನು ಪರಿಶೀಲಿಸಿ.",

        linkTitle: "🔗 ಲಿಂಕ್ ಪರಿಶೀಲಕ",
        linkDescription: "ಅನುಮಾನಾಸ್ಪದ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಲು ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ.",
        linkPlaceholder: "ಉದಾಹರಣೆ: https://example.com",
        checkLink: "ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ",

        messageTitle: "💬 ಸಂದೇಶ ಪರಿಶೀಲಕ",
        messageDescription: "SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಇಮೇಲ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ.",
        messagePlaceholder: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...",
        analyseMessage: "ಸಂದೇಶ ವಿಶ್ಲೇಷಿಸಿ",

        qrTitle: "📱 QR ಕೋಡ್ ಪರಿಶೀಲಕ",
        qrDescription: "QR ಕೋಡ್‌ನಿಂದ ಪಡೆದ URL ಅಥವಾ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಿ. ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ.",
        qrPlaceholder: "QR ಕೋಡ್‌ನಿಂದ ಪಡೆದ URL ಅಥವಾ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಿ...",
        checkQR: "QR ವಿಷಯ ಪರಿಶೀಲಿಸಿ",

        safetyTitle: "🛡️ ತ್ವರಿತ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
        remember: "ಈ ಪ್ರಮುಖ ನಿಯಮಗಳನ್ನು ನೆನಪಿಡಿ:",
        tip1: "ನಿಮ್ಮ OTP ಅಥವಾ UPI PIN ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
        tip2: "ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯಬೇಡಿ.",
        tip3: "ಅಪರಿಚಿತರು ಕಳುಹಿಸಿದ APK ಫೈಲ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಬೇಡಿ.",
        tip4: "ಹಣ ಪಾವತಿ ವಿನಂತಿಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
        tip5: "ಪರಿಶೀಲಿಸದೆ ಅಪರಿಚಿತ QR ಕೋಡ್‌ಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.",

        importantTitle: "⚠️ ಪ್ರಮುಖ ಮಾಹಿತಿ",
        importantDescription: "ಸೈಬರ್‌ಶೀಲ್ಡ್ ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾದರಿ ಆಧಾರಿತ ಪರಿಶೀಲನೆಗಳನ್ನು ಬಳಸುತ್ತದೆ. ವೆಬ್‌ಸೈಟ್, ಸಂದೇಶ ಅಥವಾ QR ಕೋಡ್ ಸುರಕ್ಷಿತವಾಗಿದೆ ಅಥವಾ ವಂಚನೆಯಾಗಿದೆ ಎಂದು ಇದು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ. ಅನುಮಾನಾಸ್ಪದ ವಿನಂತಿಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.",

        footerText: "ಪ್ರತಿ ಕ್ಲಿಕ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸೋಣ.",
        copyright: "© 2026 ಸೈಬರ್‌ಶೀಲ್ಡ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",

        safe: "ಸುರಕ್ಷಿತ",
        suspicious: "ಅನುಮಾನಾಸ್ಪದ",
        fraud: "ವಂಚನೆಯ ಸಾಧ್ಯತೆ ಇದೆ",
        warningSigns: "ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು:",
        noWarnings: "ಪಟ್ಟಿ ಮಾಡಿರುವ ಯಾವುದೇ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
        advice: "ಸುರಕ್ಷತಾ ಸಲಹೆ:",
        invalidURL: "ನೀವು ನಮೂದಿಸಿದ ವಿಳಾಸ ಸರಿಯಾದ URL ಅಲ್ಲ.",
        checkAddress: "ವಿಳಾಸವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ. ಅಪರಿಚಿತ ಅಥವಾ ತಪ್ಪಾದ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ.",
        enterLink: "ದಯವಿಟ್ಟು ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ನಮೂದಿಸಿ.",
        enterMessage: "ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ.",
        enterQR: "ದಯವಿಟ್ಟು QR ಕೋಡ್‌ನಿಂದ ಪಡೆದ ವಿಷಯವನ್ನು ಅಂಟಿಸಿ.",
        invalidQR: "QR ಕೋಡ್‌ನಿಂದ ಪಡೆದ ವಿಷಯದಲ್ಲಿ ತಪ್ಪಾದ URL ಇದೆ.",
        qrPayment: "ಈ QR ವಿಷಯವು ಪಾವತಿ ಸೂಚನೆಯನ್ನು ಹೊಂದಿರುವಂತೆ ಕಾಣುತ್ತದೆ. ಪಾವತಿಸುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರನ್ನು ಮತ್ತು ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ."
    }
};

function getLanguage() {
    return localStorage.getItem("cyberShieldLanguage") || "en";
}

function t(key) {
    const language = getLanguage();
    return translations[language][key] || translations.en[key] || key;
}


// TRANSLATE PAGE CONTENT

function applyLanguage() {
    const language = getLanguage();

    document.documentElement.lang = language;

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.dataset.translate;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.querySelectorAll("[data-placeholder]").forEach(element => {
        const key = element.dataset.placeholder;

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }
    });

    const button = document.getElementById("languageButton");

    if (button) {
        button.textContent = language === "en" ? "ಕನ್ನಡ" : "English";
    }
}


// DISPLAY ANALYSIS RESULTS

function showResult(elementId, title, warnings, advice) {
    const box = document.getElementById(elementId);

    if (!box) return;

    let level = t("safe");
    let className = "safe-result";

    if (warnings.length >= 3) {
        level = t("fraud");
        className = "fraud-result";
    } else if (warnings.length > 0) {
        level = t("suspicious");
        className = "suspicious-result";
    }

    box.style.display = "block";
    box.className = "result-box " + className;

    box.innerHTML = `
        <h3>${title}: ${level}</h3>
        <h4>${t("warningSigns")}</h4>
        ${
            warnings.length
                ? `<ul>${warnings.map(w => `<li>${w}</li>`).join("")}</ul>`
                : `<p>${t("noWarnings")}</p>`
        }
        <p><strong>${t("advice")}</strong> ${advice}</p>
    `;
}


// 1. LINK CHECKER

function checkLink() {
    const input = document.getElementById("linkInput").value.trim();

    const warnings = [];

    if (!input) {
        alert(t("enterLink"));
        return;
    }

    let url;

    try {
        url = new URL(
            /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(input)
                ? input
                : "https://" + input
        );
    } catch {
        showResult(
            "linkResult",
            "Link Analysis",
            [t("invalidURL")],
            t("checkAddress")
        );
        return;
    }

    const hostname = url.hostname.toLowerCase();

    if (url.protocol !== "https:") {
        warnings.push(getWarning(
            "The link does not use HTTPS encryption.",
            "ಈ ಲಿಂಕ್ HTTPS ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಬಳಸುತ್ತಿಲ್ಲ."
        ));
    }

    if (url.username || url.password) {
        warnings.push(getWarning(
            "The URL contains unusual login information.",
            "ಈ URL ನಲ್ಲಿ ಅಸಾಮಾನ್ಯ ಲಾಗಿನ್ ಮಾಹಿತಿ ಇದೆ."
        ));
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
        warnings.push(getWarning(
            "The website uses an IP address instead of a normal domain name.",
            "ವೆಬ್‌ಸೈಟ್ ಸಾಮಾನ್ಯ ಡೊಮೇನ್ ಹೆಸರಿನ ಬದಲು IP ವಿಳಾಸವನ್ನು ಬಳಸುತ್ತದೆ."
        ));
    }

    if (hostname.includes("xn--")) {
        warnings.push(getWarning(
            "The domain uses encoded characters that may imitate another website.",
            "ಈ ಡೊಮೇನ್ ಬೇರೆ ವೆಬ್‌ಸೈಟ್‌ನಂತೆ ಕಾಣುವ ಎನ್‌ಕೋಡ್ ಮಾಡಿದ ಅಕ್ಷರಗಳನ್ನು ಬಳಸುತ್ತದೆ."
        ));
    }

    if (hostname.split(".").length > 4) {
        warnings.push(getWarning(
            "The website has an unusually long subdomain structure.",
            "ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾದ ಸಬ್‌ಡೊಮೇನ್ ರಚನೆ ಇದೆ."
        ));
    }

    const suspiciousWords = [
        "login", "verify", "free", "gift",
        "prize", "urgent", "bank", "reward",
        "claim", "account", "update"
    ];

    if (suspiciousWords.some(word => hostname.includes(word))) {
        warnings.push(getWarning(
            "The domain contains words commonly used in deceptive links.",
            "ಈ ಡೊಮೇನ್ ವಂಚನೆಯ ಲಿಂಕ್‌ಗಳಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ ಪದಗಳನ್ನು ಹೊಂದಿದೆ."
        ));
    }

    if (url.href.length > 120) {
        warnings.push(getWarning(
            "The URL is unusually long.",
            "ಈ URL ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾಗಿದೆ."
        ));
    }

    showResult(
        "linkResult",
        getWarning("Link Analysis", "ಲಿಂಕ್ ವಿಶ್ಲೇಷಣೆ"),
        warnings,
        getWarning(
            "Verify the domain through the organisation's official website. Never enter passwords or OTPs on an unverified page.",
            "ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಡೊಮೇನ್ ಪರಿಶೀಲಿಸಿ. ಪರಿಶೀಲಿಸದ ಪುಟದಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ."
        )
    );
}


// 2. MESSAGE CHECKER

function checkMessage() {
    const message = document.getElementById("messageInput").value.trim();

    if (!message) {
        alert(t("enterMessage"));
        return;
    }

    const text = message.toLowerCase();
    const warnings = [];

    const moneyPatterns = [
        /\bsend me\b.*\b(rupees?|rs\.?|inr|₹|\d+)\b/i,
        /\b(transfer|pay|send)\b.*\b(money|cash|amount|rupees?|rs\.?|inr|₹)\b/i,
        /\bpay me\b/i,
        /\bsend\s+₹?\s*\d+/i,
        /\b(upi payment|payment request|collect request)\b/i
    ];

    if (moneyPatterns.some(pattern => pattern.test(text))) {
        warnings.push(getWarning(
            "The message contains a request to send or transfer money. Verify the person and reason before paying.",
            "ಈ ಸಂದೇಶದಲ್ಲಿ ಹಣ ಕಳುಹಿಸಲು ಅಥವಾ ವರ್ಗಾಯಿಸಲು ವಿನಂತಿಸಲಾಗಿದೆ. ಪಾವತಿಸುವ ಮೊದಲು ವ್ಯಕ್ತಿ ಮತ್ತು ಕಾರಣವನ್ನು ಪರಿಶೀಲಿಸಿ."
        ));
    }

    if (/\b(urgent|immediately|right now|within 24 hours|hurry|quickly)\b/i.test(text)) {
        warnings.push(getWarning(
            "Uses urgency or pressure to make you act quickly.",
            "ತ್ವರಿತವಾಗಿ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಒತ್ತಡ ಅಥವಾ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ."
        ));
    }

    if (/\b(otp|one time password|verification code)\b/i.test(text)) {
        warnings.push(getWarning(
            "Mentions an OTP or verification code. Never share your OTP.",
            "OTP ಅಥವಾ ಪರಿಶೀಲನಾ ಕೋಡ್ ಅನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ. ನಿಮ್ಮ OTP ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
        ));
    }

    if (/\b(upi pin|atm pin|card pin|password)\b/i.test(text)) {
        warnings.push(getWarning(
            "Mentions confidential passwords or PINs.",
            "ಗೌಪ್ಯ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN ಅನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ."
        ));
    }

    if (/\b(blocked|suspended|deactivated|account closed)\b/i.test(text)) {
        warnings.push(getWarning(
            "Threatens account blocking or suspension.",
            "ಖಾತೆಯನ್ನು ನಿರ್ಬಂಧಿಸುವ ಅಥವಾ ಸ್ಥಗಿತಗೊಳಿಸುವ ಬೆದರಿಕೆ ಹಾಕುತ್ತದೆ."
        ));
    }

    if (/\b(lottery|won a prize|lucky winner|free gift|reward money)\b/i.test(text)) {
        warnings.push(getWarning(
            "Promises unexpected prizes or rewards.",
            "ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನಗಳು ಅಥವಾ ಬಹುಮಾನ ಹಣದ ಭರವಸೆ ನೀಡುತ್ತದೆ."
        ));
    }

    if (/\b(click here|verify now|open this link)\b/i.test(text)) {
        warnings.push(getWarning(
            "Pressures you to click or open a link.",
            "ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲು ಅಥವಾ ತೆರೆಯಲು ಒತ್ತಡ ಹೇರುತ್ತದೆ."
        ));
    }

    if (/https?:\/\/|www\./i.test(message)) {
        warnings.push(getWarning(
            "Contains a website link. Verify its destination.",
            "ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅನ್ನು ಹೊಂದಿದೆ. ಅದರ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಪರಿಶೀಲಿಸಿ."
        ));
    }

    if (/\b(install apk|download apk|screen share|remote access)\b/i.test(text)) {
        warnings.push(getWarning(
            "Requests risky app installation or screen sharing.",
            "ಅಪಾಯಕಾರಿ ಆಪ್ ಸ್ಥಾಪನೆ ಅಥವಾ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆಗೆ ವಿನಂತಿಸುತ್ತದೆ."
        ));
    }

    if (/\b(bank|rbi|police|courier|customer care)\b/i.test(text) &&
        /\b(otp|pay|transfer|account blocked|verify)\b/i.test(text)) {
        warnings.push(getWarning(
            "May involve impersonation of an official organisation.",
            "ಅಧಿಕೃತ ಸಂಸ್ಥೆಯ ಹೆಸರಿನಲ್ಲಿ ವಂಚನೆ ಮಾಡುವ ಪ್ರಯತ್ನವಾಗಿರಬಹುದು."
        ));
    }

    showResult(
        "messageResult",
        getWarning("Message Analysis", "ಸಂದೇಶ ವಿಶ್ಲೇಷಣೆ"),
        warnings,
        warnings.length > 0
            ? getWarning(
                "Do not send money or share confidential information until you independently verify the request.",
                "ವಿನಂತಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸುವವರೆಗೆ ಹಣ ಕಳುಹಿಸಬೇಡಿ ಅಥವಾ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
            )
            : getWarning(
                "No listed scam patterns were detected. This does not guarantee the message is genuine.",
                "ಪಟ್ಟಿ ಮಾಡಿರುವ ವಂಚನೆಯ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಇದರಿಂದ ಸಂದೇಶ ನಿಜವೆಂದು ಖಚಿತವಾಗುವುದಿಲ್ಲ."
            )
    );
}


// 3. QR CODE CHECKER

function checkQR() {
    const input = document.getElementById("qrInput").value.trim();

    if (!input) {
        alert(t("enterQR"));
        return;
    }

    const warnings = [];

    if (/^https?:\/\//i.test(input) || /^www\./i.test(input)) {
        let url;

        try {
            url = new URL(
                /^www\./i.test(input) ? "https://" + input : input
            );

            if (url.protocol !== "https:") {
                warnings.push(getWarning(
                    "The QR destination does not use HTTPS.",
                    "QR ಕೋಡ್‌ನ ಗಮ್ಯಸ್ಥಾನ HTTPS ಬಳಸುತ್ತಿಲ್ಲ."
                ));
            }

            if (url.username || url.password) {
                warnings.push(getWarning(
                    "The URL contains unusual login information.",
                    "URL ನಲ್ಲಿ ಅಸಾಮಾನ್ಯ ಲಾಗಿನ್ ಮಾಹಿತಿ ಇದೆ."
                ));
            }

            if (url.hostname.includes("xn--")) {
                warnings.push(getWarning(
                    "The domain uses encoded characters.",
                    "ಡೊಮೇನ್ ಎನ್‌ಕೋಡ್ ಮಾಡಿದ ಅಕ್ಷರಗಳನ್ನು ಬಳಸುತ್ತದೆ."
                ));
            }

            if (url.hostname.split(".").length > 4) {
                warnings.push(getWarning(
                    "The destination has an unusually long subdomain structure.",
                    "ಗಮ್ಯಸ್ಥಾನದಲ್ಲಿ ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾದ ಸಬ್‌ಡೊಮೇನ್ ರಚನೆ ಇದೆ."
                ));
            }

        } catch {
            warnings.push(t("invalidQR"));
        }

    } else if (/upi:\/\/|pay\?/i.test(input)) {
        warnings.push(t("qrPayment"));
    } else {
        warnings.push(getWarning(
            "The QR code contains text or a non-web destination. Verify its source before acting.",
            "QR ಕೋಡ್ ಪಠ್ಯ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲದ ಗಮ್ಯಸ್ಥಾನವನ್ನು ಹೊಂದಿದೆ. ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಅದರ ಮೂಲವನ್ನು ಪರಿಶೀಲಿಸಿ."
        ));
    }

    showResult(
        "qrResult",
        getWarning("QR Code Analysis", "QR ಕೋಡ್ ವಿಶ್ಲೇಷಣೆ"),
        warnings,
        getWarning(
            "Check the destination and payment details before proceeding. Never enter your UPI PIN to receive money.",
            "ಮುಂದುವರಿಯುವ ಮೊದಲು ಗಮ್ಯಸ್ಥಾನ ಮತ್ತು ಪಾವತಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಹಣ ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮ UPI PIN ನಮೂದಿಸಬೇಡಿ."
        )
    );
}


// SELECT WARNING LANGUAGE

function getWarning(english, kannada) {
    return getLanguage() === "kn" ? kannada : english;
}


// CONNECT BUTTONS

document.addEventListener("DOMContentLoaded", function () {

    applyLanguage();

    document.getElementById("languageButton")
        ?.addEventListener("click", function () {

            const nextLanguage =
                getLanguage() === "en" ? "kn" : "en";

            localStorage.setItem("cyberShieldLanguage", nextLanguage);

            applyLanguage();
        });

    document.getElementById("checkLinkButton")
        ?.addEventListener("click", checkLink);

    document.getElementById("checkMessageButton")
        ?.addEventListener("click", checkMessage);

    document.getElementById("checkQRButton")
        ?.addEventListener("click", checkQR);

});