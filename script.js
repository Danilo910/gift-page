const images = [
    {
        src: "assets/images/cats.jpg",
        text: "Tú y yo siendo gatitos"
    },
    {
        src: "assets/images/dogs.jpg",
        text: "Tú y yo siendo perritos"
    },
    {
        src: "assets/images/sloths.jpg",
        text: "Tú y yo siendo topitos"
    },
    {
        src: "assets/images/us_real.jpg",
        text: "Tú y yo en este universo"
    }
];

let index = 0;

const imgElement = document.getElementById("mainImage");
const captionElement = document.getElementById("caption");
const hintElement = document.getElementById("hint");

function randomLoveNumber() {
    const base = Math.floor(Math.random() * 10_000_000) + 1;

    const symbols = [
        { symbol: "π", value: Math.PI },
        { symbol: "e", value: Math.E },
        { symbol: "γ", value: 0.57721 } // constante de Euler–Mascheroni
    ];

    const chosen = symbols[Math.floor(Math.random() * symbols.length)];
    const result = Math.floor(base * chosen.value);

    return `${result.toLocaleString()} × ${chosen.symbol}`;
}

function showFinalScreen() {
    imgElement.style.display = "none";
    hintElement.style.display = "none";

    captionElement.innerHTML = `
        <div class="final-title">
            ¿Quieres ser mi San Valentín<br>
            en todos los universos posibles? 💖
        </div>

        <button class="final-button" id="yesBtn">
            Obvio que sí 💕
        </button>

        <div id="loveResult"></div>
    `;

    document.getElementById("yesBtn").addEventListener("click", () => {
        document.getElementById("loveResult").innerHTML = `
            <div class="final-love">
                Amor estimado: ${randomLoveNumber()}
            </div>
        `;
    });
}


function nextStep() {
    index++;

    if (index < images.length) {
        imgElement.src = images[index].src;
        captionElement.textContent = images[index].text;
    } else {
        showFinalScreen();
        document.removeEventListener("click", nextStep);
        document.removeEventListener("keydown", keyHandler);
    }
}

function keyHandler(event) {
    if (event.key === "Enter") {
        nextStep();
    }
}

document.addEventListener("click", nextStep);
document.addEventListener("keydown", keyHandler);
document.getElementById("nextBtn").addEventListener("click", nextStep);

