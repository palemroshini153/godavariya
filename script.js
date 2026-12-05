
const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

const translations = {
    en: {
        nav: ["Home", "Explore", "Temples", "Food", "Culture"],
        welcome: "WELCOME TO THE LAND OF STORIES",
        subtitle: "The World of Godavari & Konaseema",
        tagline: "నదుల అందం • నేల గొప్పతనం • సంస్కృతి వైభవం",
        description: "Discover the beauty of rivers, the glory of temples, the flavours of tradition and the timeless stories of Godavari.",
        button: "BEGIN YOUR JOURNEY",
        label: "A LAND OF BEAUTY AND HERITAGE",
        introTitle: "Where Every Story Begins",
        introText: "Explore the rivers, sacred temples, natural wonders, traditional food and living culture of the Godavari region.",
        collectionTitle: "Discover Our Heritage",
        cards: [
            ["Divine Heritage", "Explore sacred temples and spiritual traditions."],
            ["Nature & Escapes", "Discover rivers, waterfalls and beautiful landscapes."],
            ["Flavours of Godavari", "Taste the traditional recipes and famous sweets."],
            ["Culture & Traditions", "Experience festivals, heritage and village life."]
        ],
        konaseemaTitle: "A Glimpse of Konaseema",
        konaseemaText: "A beautiful land of coconut groves, green fields and peaceful waterways.",
        footer: "Preserving the stories of Godavari & Konaseema."
    },

    te: {
        nav: ["హోమ్", "ప్రదేశాలు", "దేవాలయాలు", "ఆహారం", "సంస్కృతి"],
        welcome: "కథల నేలకి స్వాగతం",
        subtitle: "గోదావరి మరియు కోనసీమ ప్రపంచం",
        tagline: "నదుల అందం • నేల గొప్పతనం • సంస్కృతి వైభవం",
        description: "గోదావరి నదుల అందాలు, దేవాలయాల వైభవం, సంప్రదాయ రుచులు మరియు తరతరాల కథలను అన్వేషించండి.",
        button: "మీ ప్రయాణాన్ని ప్రారంభించండి",
        label: "అందం మరియు వారసత్వం కలిగిన నేల",
        introTitle: "ప్రతి కథ మొదలయ్యే చోటు",
        introText: "గోదావరి ప్రాంతంలోని నదులు, పవిత్ర దేవాలయాలు, ప్రకృతి అందాలు, సంప్రదాయ ఆహారం మరియు సంస్కృతిని అన్వేషించండి.",
        collectionTitle: "మన వారసత్వాన్ని తెలుసుకోండి",
        cards: [
            ["దైవిక వారసత్వం", "పవిత్ర దేవాలయాలు మరియు ఆధ్యాత్మిక సంప్రదాయాలను తెలుసుకోండి."],
            ["ప్రకృతి అందాలు", "నదులు, జలపాతాలు మరియు అందమైన ప్రకృతి ప్రదేశాలను చూడండి."],
            ["గోదావరి రుచులు", "సంప్రదాయ వంటకాలు మరియు ప్రసిద్ధ మిఠాయిలను ఆస్వాదించండి."],
            ["సంస్కృతి మరియు సంప్రదాయాలు", "పండుగలు, వారసత్వం మరియు గ్రామీణ జీవితాన్ని అనుభవించండి."]
        ],
        konaseemaTitle: "కోనసీమ అందాల ఒక చూపు",
        konaseemaText: "కొబ్బరి తోటలు, పచ్చని పొలాలు మరియు ప్రశాంతమైన కాలువలతో అందమైన ప్రాంతం.",
        footer: "గోదావరి మరియు కోనసీమ కథలను కాపాడుదాం."
    }
};

function changeLanguage() {
    const t = translations[currentLanguage];

    document.querySelectorAll("nav a").forEach((link, i) => {
        link.textContent = t.nav[i];
    });

    document.querySelector(".welcome").textContent = t.welcome;
    document.querySelector(".hero h2").textContent = t.subtitle;
    document.querySelector(".telugu").textContent = t.tagline;
    document.querySelector(".description").textContent = t.description;
    document.querySelector(".explore-btn").textContent = t.button;

    document.querySelector(".section-label").textContent = t.label;
    document.querySelector(".intro h2").textContent = t.introTitle;
    document.querySelector(".intro p:last-child").textContent = t.introText;

    document.querySelector(".collections h2").textContent = t.collectionTitle;

    document.querySelectorAll(".collection-card").forEach((card, i) => {
        card.querySelector("h3").textContent = t.cards[i][0];
        card.querySelector("p").textContent = t.cards[i][1];
    });

    document.querySelector(".konaseema h2").textContent = t.konaseemaTitle;
    document.querySelector(".konaseema p").textContent = t.konaseemaText;
    document.querySelector("footer p:nth-of-type(1)").textContent = t.footer;

    languageBtn.textContent = currentLanguage === "en" ? "English" : "తెలుగు";
}

languageBtn.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "te" : "en";
    changeLanguage();
});
