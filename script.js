
const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

const translations = {
    te: {
        "Home": "హోమ్",
        "Temples": "దేవాలయాలు",
        "Tourism": "పర్యాటకం",
        "Food": "ఆహారం",
        "Traditions": "సంప్రదాయాలు",
        "Stories": "కథలు",
        "The World of Godavari & Konaseema": "గోదావరి మరియు కోనసీమ ప్రపంచం",
        "Where every river has a story, every temple has a legacy, and every flavour has a memory.": "ప్రతి నదికీ ఒక కథ ఉంది, ప్రతి ఆలయానికీ ఒక చరిత్ర ఉంది, ప్రతి రుచికీ ఒక జ్ఞాపకం ఉంది.",
        "Explore the Heritage": "వారసత్వాన్ని అన్వేషించండి",
        "Discover Godavari": "గోదావరిని తెలుసుకోండి",
        "A River, A Civilization, A Thousand Stories": "ఒక నది, ఒక నాగరికత, వెయ్యి కథలు",
        "Explore the beauty, traditions, history and unforgettable flavours of the Godavari region.": "గోదావరి ప్రాంత అందాలు, సంప్రదాయాలు, చరిత్ర మరియు మరపురాని రుచులను అన్వేషించండి.",
        "Sacred Temples": "పవిత్ర దేవాలయాలు",
        "Discover ancient temples, architecture, festivals and spiritual traditions.": "ప్రాచీన దేవాలయాలు, శిల్పకళ, పండుగలు మరియు ఆధ్యాత్మిక సంప్రదాయాలను తెలుసుకోండి.",
        "Explore Temples": "దేవాలయాలను చూడండి",
        "Nature & Destinations": "ప్రకృతి మరియు పర్యాటక ప్రదేశాలు",
        "Explore rivers, waterfalls, forests, islands and beautiful landscapes.": "నదులు, జలపాతాలు, అడవులు, దీవులు మరియు అందమైన ప్రకృతి దృశ్యాలను అన్వేషించండి.",
        "Explore Places": "ప్రదేశాలను చూడండి",
        "Flavours of Godavari": "గోదావరి రుచులు",
        "Taste the famous sweets, traditional meals and special local recipes.": "ప్రసిద్ధ మిఠాయిలు, సంప్రదాయ భోజనాలు మరియు ప్రత్యేక స్థానిక వంటకాలను ఆస్వాదించండి.",
        "Discover Food": "ఆహారాన్ని తెలుసుకోండి",
        "Living Traditions": "జీవంతమైన సంప్రదాయాలు",
        "Experience Sankranti, village festivals, folk arts and local culture.": "సంక్రాంతి, గ్రామ పండుగలు, జానపద కళలు మరియు స్థానిక సంస్కృతిని అనుభవించండి.",
        "Explore Traditions": "సంప్రదాయాలను తెలుసుకోండి",
        "River Chronicles": "నదీ కథలు",
        "Read fascinating stories, local legends and memories of the Godavari.": "ఆసక్తికరమైన కథలు, స్థానిక గాథలు మరియు గోదావరి జ్ఞాపకాలను చదవండి.",
        "Read Stories": "కథలను చదవండి",
        "The Beauty of Konaseema": "కోనసీమ అందాలు",
        "A land of coconut trees, green fields, winding waterways and warm hospitality.": "కొబ్బరి చెట్లు, పచ్చని పొలాలు, మెలికలు తిరిగే జలమార్గాలు మరియు ఆత్మీయ ఆతిథ్యానికి నిలయం కోనసీమ.",
        "One authentic Konaseema photograph will be featured here.": "ఇక్కడ కోనసీమకు సంబంధించిన ఒక నిజమైన ఛాయాచిత్రం ఉంటుంది.",
        "The World of Godavari & Konaseema": "గోదావరి మరియు కోనసీమ ప్రపంచం",
        "The World of Godavari & Konaseema.": "గోదావరి మరియు కోనసీమ ప్రపంచం."
    }
};

function translatePage(language) {
    const elements = document.querySelectorAll(
        "header a, .hero h2, .hero p, .hero a, section h2, section h3, section p, section a"
    );

    elements.forEach((element) => {
        if (!element.dataset.originalText) {
            element.dataset.originalText = element.textContent.trim();
        }

        const original = element.dataset.originalText;

        if (language === "te" && translations.te[original]) {
            element.textContent = translations.te[original];
        } else {
            element.textContent = original;
        }
    });

    if (languageBtn) {
        languageBtn.textContent = language === "en" ? "తెలుగు" : "English";
    }
}

if (languageBtn) {
    languageBtn.addEventListener("click", () => {
        currentLanguage = currentLanguage === "en" ? "te" : "en";
        translatePage(currentLanguage);
    });
}
