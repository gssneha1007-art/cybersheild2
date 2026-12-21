// CYBERSHIELD - BILINGUAL INTERACTIVE SCAM SIMULATOR

import { recordScenario } from "./scoring.js";

const pageText = {
    en: {
        home: "Home",
        dashboard: "Dashboard",
        threat: "Threat Detection",
        tagline: "LEARN THROUGH REAL-LIFE SITUATIONS",
        heading: "🎯 Interactive Scam Simulator",
        description: "Imagine you are facing an online scam. Choose what you would do and learn from the consequences.",
        digitalDescription: "A caller claims to be a police officer and threatens you with arrest.",
        simDescription: "Your mobile network suddenly stops working and you receive suspicious account alerts.",
        screenDescription: "A stranger asks you to share your phone screen to solve a banking problem.",
        apkDescription: "Someone sends an APK file claiming it is an important delivery application.",
        investmentDescription: "A person promises high returns if you complete online tasks and deposit money.",
        deepfakeDescription: "You receive a voice call that sounds like a family member asking for urgent money.",
        start: "Start Scenario",
        question: "What would you do?",
        back: "Back to Scenarios",
        correct: "✅ Correct Decision!",
        unsafe: "⚠️ Unsafe Decision",
        lesson: "Safety lesson:",
        result: "Your result:",
        one: "1 out of 1",
        zero: "0 out of 1",
        footerText: "Building a safer digital world, one click at a time.",
        copyright: "© 2026 CyberShield. All Rights Reserved."
    },

    kn: {
        home: "ಮುಖಪುಟ",
        dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        threat: "ಅಪಾಯ ಪತ್ತೆ",
        tagline: "ನೈಜ ಜೀವನದ ಸಂದರ್ಭಗಳ ಮೂಲಕ ಕಲಿಯಿರಿ",
        heading: "🎯 ಸಂವಾದಾತ್ಮಕ ವಂಚನೆ ಅನುಕರಣೆ",
        description: "ನೀವು ಆನ್‌ಲೈನ್ ವಂಚನೆಯನ್ನು ಎದುರಿಸುತ್ತಿದ್ದೀರಿ ಎಂದು ಕಲ್ಪಿಸಿಕೊಳ್ಳಿ. ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ ಎಂಬುದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಅದರ ಪರಿಣಾಮಗಳನ್ನು ತಿಳಿಯಿರಿ.",
        digitalDescription: "ಒಬ್ಬ ಕರೆ ಮಾಡುವ ವ್ಯಕ್ತಿ ತಾನು ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳಿಕೊಂಡು ನಿಮ್ಮನ್ನು ಬಂಧಿಸುವುದಾಗಿ ಬೆದರಿಸುತ್ತಾನೆ.",
        simDescription: "ನಿಮ್ಮ ಮೊಬೈಲ್ ನೆಟ್‌ವರ್ಕ್ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ನಿಂತುಹೋಗುತ್ತದೆ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಖಾತೆ ಎಚ್ಚರಿಕೆಗಳು ಬರುತ್ತವೆ.",
        screenDescription: "ಬ್ಯಾಂಕಿಂಗ್ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಲು ಅಪರಿಚಿತ ವ್ಯಕ್ತಿಯೊಬ್ಬರು ನಿಮ್ಮ ಫೋನ್ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳುತ್ತಾರೆ.",
        apkDescription: "ಪ್ರಮುಖ ಡೆಲಿವರಿ ಆಪ್ ಎಂದು ಹೇಳಿ ಯಾರೋ ನಿಮಗೆ APK ಫೈಲ್ ಕಳುಹಿಸುತ್ತಾರೆ.",
        investmentDescription: "ಆನ್‌ಲೈನ್ ಕೆಲಸಗಳನ್ನು ಮಾಡಿ ಹಣ ಠೇವಣಿ ಮಾಡಿದರೆ ಹೆಚ್ಚಿನ ಲಾಭ ಸಿಗುತ್ತದೆ ಎಂದು ಒಬ್ಬರು ಭರವಸೆ ನೀಡುತ್ತಾರೆ.",
        deepfakeDescription: "ಕುಟುಂಬದ ಸದಸ್ಯರ ಧ್ವನಿಯಂತೆ ಕೇಳಿಸುವ ವ್ಯಕ್ತಿಯೊಬ್ಬರು ತುರ್ತಾಗಿ ಹಣ ಕೇಳುತ್ತಾರೆ.",
        start: "ಸನ್ನಿವೇಶ ಪ್ರಾರಂಭಿಸಿ",
        question: "ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?",
        back: "ಸನ್ನಿವೇಶಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
        correct: "✅ ಸರಿಯಾದ ನಿರ್ಧಾರ!",
        unsafe: "⚠️ ಅಸುರಕ್ಷಿತ ನಿರ್ಧಾರ",
        lesson: "ಸುರಕ್ಷತಾ ಪಾಠ:",
        result: "ನಿಮ್ಮ ಫಲಿತಾಂಶ:",
        one: "1 ರಲ್ಲಿ 1",
        zero: "1 ರಲ್ಲಿ 0",
        footerText: "ಪ್ರತಿ ಕ್ಲಿಕ್‌ನೊಂದಿಗೆ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜಗತ್ತನ್ನು ನಿರ್ಮಿಸೋಣ.",
        copyright: "© 2026 ಸೈಬರ್‌ಶೀಲ್ಡ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ."
    }
};


// SCENARIO CONTENT

const scenarios = {

    digital: {
        title: ["🚨 Digital Arrest Scam", "🚨 ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆ"],
        description: [
            "A caller claims to be a police officer. They say your identity is linked to a crime and threaten to arrest you unless you follow their instructions.",
            "ಒಬ್ಬ ಕರೆ ಮಾಡುವ ವ್ಯಕ್ತಿ ತಾನು ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಎಂದು ಹೇಳುತ್ತಾನೆ. ನಿಮ್ಮ ಗುರುತನ್ನು ಅಪರಾಧಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ ಎಂದು ಹೇಳಿ, ಅವರ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸದಿದ್ದರೆ ಬಂಧಿಸುವುದಾಗಿ ಬೆದರಿಸುತ್ತಾನೆ."
        ],
        choices: [
            [
                "Stay on the call and follow their instructions.",
                "End the call and independently contact the official police helpline.",
                "Transfer money to prove that you are innocent."
            ],
            [
                "ಕರೆ ಮುಂದುವರಿಸಿ ಅವರ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.",
                "ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಅಧಿಕೃತ ಪೊಲೀಸ್ ಸಹಾಯವಾಣಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.",
                "ನೀವು ನಿರಪರಾಧಿ ಎಂದು ಸಾಬೀತುಪಡಿಸಲು ಹಣ ವರ್ಗಾಯಿಸಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! Scammers use fear and authority to control victims. Do not follow instructions from an unverified caller.",
                "Correct! Real law enforcement does not conduct arrests through video calls or demand money to avoid arrest. Verify independently.",
                "Unsafe! Never transfer money because someone threatens you with arrest."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ವಂಚಕರು ಜನರನ್ನು ನಿಯಂತ್ರಿಸಲು ಭಯ ಮತ್ತು ಅಧಿಕಾರದ ಹೆಸರನ್ನು ಬಳಸುತ್ತಾರೆ. ಪರಿಶೀಲಿಸದ ಕರೆ ಮಾಡುವವರ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಬೇಡಿ.",
                "ಸರಿಯಾಗಿದೆ! ನಿಜವಾದ ಪೊಲೀಸ್ ಅಧಿಕಾರಿಗಳು ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ಬಂಧಿಸುವುದಿಲ್ಲ ಅಥವಾ ಬಂಧನ ತಪ್ಪಿಸಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ. ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
                "ಅಸುರಕ್ಷಿತ! ಯಾರಾದರೂ ಬಂಧಿಸುವುದಾಗಿ ಬೆದರಿಸಿದ ಕಾರಣಕ್ಕೆ ಎಂದಿಗೂ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ."
            ]
        ],
        lesson: [
            "Stay calm. End suspicious calls, preserve evidence and verify through official authorities.",
            "ಶಾಂತವಾಗಿರಿ. ಅನುಮಾನಾಸ್ಪದ ಕರೆಗಳನ್ನು ಕಡಿತಗೊಳಿಸಿ, ಸಾಕ್ಷ್ಯಗಳನ್ನು ಉಳಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಅಧಿಕಾರಿಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
        ]
    },

    sim: {
        title: ["📱 SIM Swap Scam", "📱 ಸಿಮ್ ಸ್ವಾಪ್ ವಂಚನೆ"],
        description: [
            "Your phone suddenly loses mobile network service. You also notice unexpected banking alerts. What should you do?",
            "ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಮೊಬೈಲ್ ನೆಟ್‌ವರ್ಕ್ ನಿಂತುಹೋಗುತ್ತದೆ. ಜೊತೆಗೆ ಅನಿರೀಕ್ಷಿತ ಬ್ಯಾಂಕಿಂಗ್ ಎಚ್ಚರಿಕೆಗಳು ಬರುತ್ತವೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?"
        ],
        choices: [
            [
                "Ignore the problem and wait until tomorrow.",
                "Contact your mobile operator through its official channel and alert your bank.",
                "Share your OTP with someone offering to fix the network."
            ],
            [
                "ಸಮಸ್ಯೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ನಾಳೆಯವರೆಗೆ ಕಾಯಿರಿ.",
                "ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ಮೊಬೈಲ್ ಸೇವಾ ಸಂಸ್ಥೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.",
                "ನೆಟ್‌ವರ್ಕ್ ಸರಿಪಡಿಸುವುದಾಗಿ ಹೇಳುವ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ OTP ಹಂಚಿಕೊಳ್ಳಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! Unexpected loss of network combined with banking alerts may indicate SIM misuse. Act quickly.",
                "Correct! Ask your operator to investigate the SIM and contact your bank through its official number or app.",
                "Unsafe! Never share an OTP, even with someone claiming to be customer support."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ನೆಟ್‌ವರ್ಕ್ ನಷ್ಟ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಎಚ್ಚರಿಕೆಗಳು ಸಿಮ್ ದುರುಪಯೋಗವನ್ನು ಸೂಚಿಸಬಹುದು. ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.",
                "ಸರಿಯಾಗಿದೆ! ನಿಮ್ಮ ಸಿಮ್ ಕುರಿತು ಪರಿಶೀಲಿಸಲು ಸೇವಾ ಸಂಸ್ಥೆಗೆ ತಿಳಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಸಂಖ್ಯೆ ಅಥವಾ ಆಪ್ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.",
                "ಅಸುರಕ್ಷಿತ! ಗ್ರಾಹಕ ಸೇವೆ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ವ್ಯಕ್ತಿಯೊಂದಿಗೂ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
            ]
        ],
        lesson: [
            "Treat unexpected loss of mobile service and account alerts seriously. Contact your operator and bank immediately.",
            "ಮೊಬೈಲ್ ಸೇವೆ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ನಿಂತುಹೋಗುವುದು ಮತ್ತು ಖಾತೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಗಂಭೀರವಾಗಿ ಪರಿಗಣಿಸಿ. ತಕ್ಷಣ ಸೇವಾ ಸಂಸ್ಥೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ."
        ]
    },

    screen: {
        title: ["🖥️ Screen Sharing Scam", "🖥️ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆ ವಂಚನೆ"],
        description: [
            "A stranger calls claiming to be bank support. They ask you to install a screen-sharing app so they can fix your banking problem.",
            "ಒಬ್ಬ ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ ಬ್ಯಾಂಕ್ ಸಹಾಯ ಕೇಂದ್ರದಿಂದ ಕರೆ ಮಾಡುತ್ತಿರುವುದಾಗಿ ಹೇಳುತ್ತಾನೆ. ಬ್ಯಾಂಕಿಂಗ್ ಸಮಸ್ಯೆ ಸರಿಪಡಿಸಲು ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆ ಆಪ್ ಸ್ಥಾಪಿಸಲು ಕೇಳುತ್ತಾನೆ."
        ],
        choices: [
            [
                "Install the app and share your screen.",
                "Refuse, end the call and contact your bank using its official contact details.",
                "Share your screen but hide only your messages."
            ],
            [
                "ಆಪ್ ಸ್ಥಾಪಿಸಿ ನಿಮ್ಮ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೊಳ್ಳಿ.",
                "ನಿರಾಕರಿಸಿ, ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.",
                "ಸಂದೇಶಗಳನ್ನು ಮಾತ್ರ ಮರೆಮಾಡಿ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೊಳ್ಳಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! Screen sharing can expose private messages, banking details and OTPs.",
                "Correct! Genuine bank support does not need remote access to your phone to receive your OTP or PIN.",
                "Unsafe! Other sensitive information may still appear on your screen."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆಯಿಂದ ಖಾಸಗಿ ಸಂದೇಶಗಳು, ಬ್ಯಾಂಕಿಂಗ್ ವಿವರಗಳು ಮತ್ತು OTP ಕಾಣಿಸಬಹುದು.",
                "ಸರಿಯಾಗಿದೆ! ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಹಾಯ ಕೇಂದ್ರಕ್ಕೆ ನಿಮ್ಮ OTP ಅಥವಾ PIN ಪಡೆಯಲು ಫೋನ್‌ನ ರಿಮೋಟ್ ಪ್ರವೇಶ ಅಗತ್ಯವಿಲ್ಲ.",
                "ಅಸುರಕ್ಷಿತ! ಇತರ ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿಗಳು ನಿಮ್ಮ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಕಾಣಿಸಬಹುದು."
            ]
        ],
        lesson: [
            "Never give strangers remote access to your phone or banking applications.",
            "ಅಪರಿಚಿತರಿಗೆ ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಆಪ್‌ಗಳ ರಿಮೋಟ್ ಪ್ರವೇಶವನ್ನು ಎಂದಿಗೂ ನೀಡಬೇಡಿ."
        ]
    },

    apk: {
        title: ["📦 APK Application Scam", "📦 APK ಅಪ್ಲಿಕೇಶನ್ ವಂಚನೆ"],
        description: [
            "You receive a message from an unknown number containing an APK file. The sender claims it is required to track a delivery.",
            "ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ APK ಫೈಲ್ ಇರುವ ಸಂದೇಶ ಬರುತ್ತದೆ. ಡೆಲಿವರಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ಈ ಆಪ್ ಅಗತ್ಯ ಎಂದು ಕಳುಹಿಸಿದವರು ಹೇಳುತ್ತಾರೆ."
        ],
        choices: [
            [
                "Install the APK immediately.",
                "Avoid installing it and check the delivery using the official app or website.",
                "Forward the APK to your friends to check it."
            ],
            [
                "ತಕ್ಷಣ APK ಸ್ಥಾಪಿಸಿ.",
                "ಅದನ್ನು ಸ್ಥಾಪಿಸದೆ ಅಧಿಕೃತ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಡೆಲಿವರಿ ಪರಿಶೀಲಿಸಿ.",
                "ಪರಿಶೀಲಿಸಲು APK ಅನ್ನು ಸ್ನೇಹಿತರಿಗೆ ಕಳುಹಿಸಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! Unknown APK files may contain malware or spyware.",
                "Correct! Use trusted app stores and official delivery channels instead of unknown APK files.",
                "Unsafe! Forwarding an unknown application can put other people at risk."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳಲ್ಲಿ ಮಾಲ್‌ವೇರ್ ಅಥವಾ ಸ್ಪೈವೇರ್ ಇರಬಹುದು.",
                "ಸರಿಯಾಗಿದೆ! ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳ ಬದಲು ವಿಶ್ವಾಸಾರ್ಹ ಆಪ್ ಸ್ಟೋರ್‌ಗಳು ಮತ್ತು ಅಧಿಕೃತ ಡೆಲಿವರಿ ಮಾರ್ಗಗಳನ್ನು ಬಳಸಿ.",
                "ಅಸುರಕ್ಷಿತ! ಅಪರಿಚಿತ ಆಪ್ ಅನ್ನು ಇತರರಿಗೆ ಕಳುಹಿಸುವುದರಿಂದ ಅವರಿಗೂ ಅಪಾಯ ಉಂಟಾಗಬಹುದು."
            ]
        ],
        lesson: [
            "Do not install applications sent by unknown people. Verify through official sources.",
            "ಅಪರಿಚಿತರು ಕಳುಹಿಸಿದ ಆಪ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಬೇಡಿ. ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ."
        ]
    },

    investment: {
        title: ["💰 Investment Task Scam", "💰 ಹೂಡಿಕೆ ಕಾರ್ಯ ವಂಚನೆ"],
        description: [
            "A person on social media promises large returns for completing simple online tasks. They ask you to deposit money before withdrawing your earnings.",
            "ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮದಲ್ಲಿ ಒಬ್ಬರು ಸರಳ ಆನ್‌ಲೈನ್ ಕೆಲಸಗಳನ್ನು ಮಾಡಿದರೆ ಹೆಚ್ಚಿನ ಲಾಭ ಸಿಗುತ್ತದೆ ಎಂದು ಭರವಸೆ ನೀಡುತ್ತಾರೆ. ಗಳಿಸಿದ ಹಣವನ್ನು ಪಡೆಯುವ ಮೊದಲು ಠೇವಣಿ ಮಾಡಲು ಕೇಳುತ್ತಾರೆ."
        ],
        choices: [
            [
                "Deposit money to unlock your earnings.",
                "Stop, avoid paying and independently verify the investment.",
                "Borrow money to complete more tasks."
            ],
            [
                "ನಿಮ್ಮ ಗಳಿಕೆಯನ್ನು ಪಡೆಯಲು ಹಣ ಠೇವಣಿ ಮಾಡಿ.",
                "ನಿಲ್ಲಿಸಿ, ಹಣ ಪಾವತಿಸದೆ ಹೂಡಿಕೆಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
                "ಹೆಚ್ಚಿನ ಕೆಲಸಗಳನ್ನು ಮಾಡಲು ಸಾಲ ಮಾಡಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! Demands for additional deposits to release earnings are a major warning sign.",
                "Correct! Guaranteed high returns and advance-payment demands are serious warning signs.",
                "Unsafe! Do not borrow or invest more money to recover supposed earnings."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ಗಳಿಸಿದ ಹಣವನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲು ಹೆಚ್ಚುವರಿ ಠೇವಣಿ ಕೇಳುವುದು ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣವಾಗಿದೆ.",
                "ಸರಿಯಾಗಿದೆ! ಖಚಿತ ಹೆಚ್ಚಿನ ಲಾಭದ ಭರವಸೆ ಮತ್ತು ಮುಂಗಡ ಪಾವತಿ ಬೇಡಿಕೆಗಳು ಗಂಭೀರ ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳಾಗಿವೆ.",
                "ಅಸುರಕ್ಷಿತ! ಹೇಳಲಾದ ಗಳಿಕೆಯನ್ನು ಮರಳಿ ಪಡೆಯಲು ಸಾಲ ಮಾಡಬೇಡಿ ಅಥವಾ ಹೆಚ್ಚಿನ ಹಣ ಹೂಡಿಕೆ ಮಾಡಬೇಡಿ."
            ]
        ],
        lesson: [
            "Never pay money to unlock promised earnings. Verify financial opportunities independently.",
            "ಭರವಸೆ ನೀಡಿದ ಗಳಿಕೆಯನ್ನು ಪಡೆಯಲು ಎಂದಿಗೂ ಹಣ ಪಾವತಿಸಬೇಡಿ. ಹಣಕಾಸಿನ ಅವಕಾಶಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ."
        ]
    },

    deepfake: {
        title: ["🎙️ Deepfake Voice Scam", "🎙️ ಡೀಪ್‌ಫೇಕ್ ಧ್ವನಿ ವಂಚನೆ"],
        description: [
            "You receive a call that sounds exactly like a family member. The caller says they are in trouble and urgently need money.",
            "ನಿಮ್ಮ ಕುಟುಂಬದ ಸದಸ್ಯರ ಧ್ವನಿಯಂತೆಯೇ ಕೇಳಿಸುವ ಕರೆ ಬರುತ್ತದೆ. ಕರೆ ಮಾಡುವವರು ತೊಂದರೆಯಲ್ಲಿದ್ದೇವೆ ಮತ್ತು ತುರ್ತಾಗಿ ಹಣ ಬೇಕು ಎಂದು ಹೇಳುತ್ತಾರೆ."
        ],
        choices: [
            [
                "Transfer money immediately because the voice sounds familiar.",
                "Hang up and call the family member using their saved number.",
                "Ask the caller to send bank details and transfer the money."
            ],
            [
                "ಧ್ವನಿ ಪರಿಚಿತವಾಗಿದೆ ಎಂದು ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ.",
                "ಕರೆ ಕಡಿತಗೊಳಿಸಿ, ಉಳಿಸಿಕೊಂಡಿರುವ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಕರೆ ಮಾಡಿ.",
                "ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಲು ಹೇಳಿ ಹಣ ವರ್ಗಾಯಿಸಿ."
            ]
        ],
        feedback: [
            [
                "Unsafe! AI-generated voices can imitate familiar people.",
                "Correct! Verify the request using a separate trusted communication channel.",
                "Unsafe! Bank details do not prove someone's identity."
            ],
            [
                "ಅಸುರಕ್ಷಿತ! ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆಯಿಂದ ರಚಿಸಿದ ಧ್ವನಿಗಳು ಪರಿಚಿತ ವ್ಯಕ್ತಿಗಳ ಧ್ವನಿಯನ್ನು ಅನುಕರಿಸಬಹುದು.",
                "ಸರಿಯಾಗಿದೆ! ಬೇರೆ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕ ಮಾರ್ಗದ ಮೂಲಕ ವಿನಂತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
                "ಅಸುರಕ್ಷಿತ! ಬ್ಯಾಂಕ್ ವಿವರಗಳು ವ್ಯಕ್ತಿಯ ಗುರುತನ್ನು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ."
            ]
        ],
        lesson: [
            "Always verify urgent money requests directly with the person using a trusted contact method.",
            "ತುರ್ತು ಹಣದ ವಿನಂತಿಗಳನ್ನು ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕ ಮಾರ್ಗದ ಮೂಲಕ ಆ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ."
        ]
    }
};


// LANGUAGE HELPER

function getLanguage() {
    return localStorage.getItem("cyberShieldLanguage") || "en";
}

function getText(key) {
    return pageText[getLanguage()][key] || pageText.en[key];
}

let currentScenarioId = null;


// APPLY PAGE LANGUAGE

function applyLanguage() {
    const language = getLanguage();

    document.documentElement.lang = language;

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.dataset.translate;

        if (pageText[language][key]) {
            element.textContent = pageText[language][key];
        }
    });

    const button = document.getElementById("languageButton");

    if (button) {
        button.textContent = language === "en" ? "ಕನ್ನಡ" : "English";
    }

    // Refresh the active scenario in the selected language.
    if (currentScenarioId) {
        renderScenario(currentScenarioId);
    }
}


// DISPLAY A SCENARIO

function renderScenario(scenarioId) {
    const scenario = scenarios[scenarioId];

    if (!scenario) return;

    const languageIndex = getLanguage() === "kn" ? 1 : 0;

    document.getElementById("gameArea").style.display = "block";

    document.getElementById("scenarioTitle").textContent =
        scenario.title[languageIndex];

    document.getElementById("scenarioDescription").textContent =
        scenario.description[languageIndex];

    const choicesContainer =
        document.getElementById("scenarioChoices");

    const feedback =
        document.getElementById("scenarioFeedback");

    choicesContainer.innerHTML = "";
    choicesContainer.dataset.answered = "false";

    feedback.style.display = "none";
    feedback.innerHTML = "";

    scenario.choices[languageIndex].forEach((choiceText, index) => {

        const button = document.createElement("button");

        button.className = "choice-button";
        button.textContent = choiceText;

        button.addEventListener("click", function () {

            if (choicesContainer.dataset.answered === "true") return;

            choicesContainer.dataset.answered = "true";

            choicesContainer.querySelectorAll("button").forEach(btn => {
                btn.disabled = true;
            });

            const correct = index === 1;

            feedback.style.display = "block";

            feedback.innerHTML = `
                <h3>${correct ? getText("correct") : getText("unsafe")}</h3>
                <p>${scenario.feedback[languageIndex][index]}</p>
                <hr>
                <p><strong>${getText("lesson")}</strong>
                    ${scenario.lesson[languageIndex]}
                </p>
                <p><strong>${getText("result")}</strong>
                    ${correct ? getText("one") : getText("zero")}
                </p>
            `;

            // Save the scenario result once.
            recordScenario(correct);

            const nextButton = document.createElement("button");

            nextButton.className = "choice-button";
            nextButton.style.marginTop = "15px";
            nextButton.textContent = getText("back");

            nextButton.addEventListener("click", backToScenarios);

            feedback.appendChild(nextButton);
        });

        choicesContainer.appendChild(button);
    });

    document.getElementById("gameArea").scrollIntoView({
        behavior: "smooth"
    });
}


// START SCENARIO

window.startScenario = function (scenarioId) {
    if (!scenarios[scenarioId]) return;

    currentScenarioId = scenarioId;
    renderScenario(scenarioId);
};


// RETURN TO SCENARIO LIST

window.backToScenarios = function () {

    currentScenarioId = null;

    document.getElementById("gameArea").style.display = "none";

    document.getElementById("scenarioChoices").innerHTML = "";

    document.getElementById("scenarioFeedback").style.display = "none";

    document.querySelector(".sim-heading").scrollIntoView({
        behavior: "smooth"
    });
};


// INITIALISE PAGE

document.addEventListener("DOMContentLoaded", function () {

    applyLanguage();

    document.getElementById("languageButton")
        ?.addEventListener("click", function () {

            const nextLanguage =
                getLanguage() === "en" ? "kn" : "en";

            localStorage.setItem("cyberShieldLanguage", nextLanguage);

            applyLanguage();
        });

});