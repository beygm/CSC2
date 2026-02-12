const message =
"Feliz Dia de la Amistad \n" +
"Porque eres la persona más especial que conozco y admiro ✨\n" +
"Gracias por contar con mi amistad \n" +
"TQM 🧡";;

let index = 0;

function openLetter() {
    document.querySelector('.envelope').classList.add('open');
    typeText();
    createChocolates();

    const music = document.getElementById("music");
    music.play().catch(() => {});
}

function typeText() {
    if (index < message.length) {
        document.getElementById("text").innerHTML +=
            message.charAt(index) === "\n" ? "<br>" : message.charAt(index);
        index++;
        setTimeout(typeText, 40);
    }
}

function createChocolates() {
    setInterval(() => {
        const choco = document.createElement("div");
        choco.className = "chocolate";
        choco.innerHTML = "🍫";
        choco.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(choco);

        setTimeout(() => choco.remove(), 7000);
    }, 500);
}

function showSurprise(e) {
    e.stopPropagation();
    document.getElementById("final").classList.add("show");

    const l1 = document.getElementById("l1");
    const l2 = document.getElementById("l2");
    const l3 = document.getElementById("l3");
    const bene = document.getElementById("benedetti");
    const close = document.getElementById("close-msg");

    l1.innerHTML = "Gracias por ser esa amiga con la que puedo contar.";
    l2.innerHTML = "Gracias por darme apoyo.";
    l3.innerHTML =
        "Sé que no soy el mejor amigo del mundo (el más despistado ),<br>" +
        "pero me esfuerzo para ser mejor <span class='heart-pulse'>🧡</span>";

    bene.innerHTML =
        "“Cuando creíamos que teníamos todas las respuestas,<br>" +
        "de pronto, cambiaron todas las preguntas.”";

    close.innerHTML = "Gracias por quedarte. 🧡";

    // Secuencia
    setTimeout(() => l1.classList.add("show"), 600);
    setTimeout(() => l2.classList.add("show"), 1600);
    setTimeout(() => l3.classList.add("show"), 2800);

    setTimeout(() => bene.classList.add("show"), 4800);
    setTimeout(() => close.classList.add("show"), 6800);

    // Música suave aquí si quieres
    const music = document.getElementById("music");
    if (music) {
        music.volume = 0.25;
        music.play().catch(() => {});
    }
setTimeout(() => launchConfetti(), 7200);
const restartBtn = document.getElementById("restart");
setTimeout(() => restartBtn.classList.add("show"), 8200);
function restartStory() {
    document.getElementById("final").classList.remove("show");
    location.reload();
}
}
/* CONTADOR DE TIEMPO REAL */
const startDate = new Date("2025-05-20T00:00:00");

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML =
        `${days} días<br>
         ${hours} horas · ${minutes} min · ${seconds} seg`;
}

setInterval(updateTimer, 1000);
updateTimer();
function launchConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDelay = Math.random() * 1.5 + "s";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}