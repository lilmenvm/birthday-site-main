/* ==========================================
   A Special Birthday For Tamara ❤️
   Complete JavaScript
========================================== */


/* 0. Twemoji Helper */

function convertEmojis(target) {
    if (!window.twemoji || typeof window.twemoji.parse !== "function") {
        return;
    }

    const root = target || document.body;
    if (!root) {
        return;
    }

    try {
        window.twemoji.parse(root, {
            folder: "svg",
            ext: ".svg"
        });
    } catch (err) {
        console.warn("Twemoji parse fallback:", err);
    }
}


/* 1. Birthday Countdown & Lock Control */
// July 22, 2027 at 12:00 AM

const birthdayDate = new Date(2027, 6, 22, 0, 0, 0).getTime();
let isCountdownFinished = false;

function lockSurpriseBeforeCountdown() {
    isCountdownFinished = false;
    document.body.classList.add("countdown-locked");

    const btn = document.getElementById("start-button");
    if (btn) {
        btn.classList.add("countdown-disabled");
        btn.setAttribute("aria-disabled", "true");
    }
}

function unlockSurpriseAfterCountdown() {
    isCountdownFinished = true;
    document.body.classList.remove("countdown-locked");

    const btn = document.getElementById("start-button");
    if (btn) {
        btn.classList.remove("countdown-disabled");
        btn.setAttribute("aria-disabled", "false");
    }
}

lockSurpriseBeforeCountdown();

function updateCountdown() {

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement ||
        !minutesElement || !secondsElement) {
        return;
    }

    const now = new Date().getTime();
    const difference = birthdayDate - now;

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        clearInterval(countdownInterval);
        unlockSurpriseAfterCountdown();
        return;
    }

    lockSurpriseBeforeCountdown();

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

const countdownInterval = setInterval(updateCountdown, 1000);

updateCountdown();


/* 2. Create Animated Stars */

const starsContainer = document.getElementById("stars");

if (starsContainer) {

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("div");

        star.className = "star";

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        starsContainer.appendChild(star);
    }
}


/* 3. Get Website Sections & Message Typewriter */

const sections = [
    "countdown-section",
    "gift-section",
    "message-section",
    "gallery-section",
    "wish-section",
    "final-section"
];

const stageMetaMap = {
    "countdown-section": { label: "Countdown", step: 1 },
    "gift-section": { label: "Gift Box", step: 2 },
    "message-section": { label: "Birthday Note", step: 3 },
    "gallery-section": { label: "Memories", step: 4 },
    "wish-section": { label: "Make A Wish", step: 5 },
    "final-section": { label: "Finale", step: 6 }
};

function updateStageIndicator(sectionId) {
    const meta = stageMetaMap[sectionId] || stageMetaMap["countdown-section"];
    const totalSteps = sections.length || 6;
    const progressPercent = (meta.step / totalSteps) * 100;

    const stageLabelEl = document.getElementById("stage-label");
    const stageCounterEl = document.getElementById("stage-counter");
    const stageFillEl = document.getElementById("stage-progress-fill");

    if (stageLabelEl) {
        stageLabelEl.textContent = meta.label;
    }
    if (stageCounterEl) {
        stageCounterEl.textContent = `${meta.step} / ${totalSteps}`;
    }
    if (stageFillEl) {
        stageFillEl.style.width = `${progressPercent}%`;
    }
}

const messageParagraph = document.getElementById("birthday-message");
const fullMessageText = messageParagraph
    ? (messageParagraph.getAttribute("data-full-text") || messageParagraph.textContent.trim())
    : "";

let typewriterTimer = null;

function revealFullMessageNow() {
    if (!messageParagraph || !fullMessageText) {
        return;
    }
    if (typewriterTimer) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
    }
    messageParagraph.textContent = fullMessageText;
    messageParagraph.classList.remove("typing");
    convertEmojis(messageParagraph);
}

function startMessageTypewriter() {
    if (!messageParagraph || !fullMessageText) {
        return;
    }

    if (typewriterTimer) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
    }

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        revealFullMessageNow();
        return;
    }

    messageParagraph.textContent = "";
    messageParagraph.classList.add("typing");

    let index = 0;
    typewriterTimer = setInterval(function () {
        index += 1;
        messageParagraph.textContent = fullMessageText.slice(0, index);

        if (index >= fullMessageText.length) {
            clearInterval(typewriterTimer);
            typewriterTimer = null;
            messageParagraph.classList.remove("typing");
            convertEmojis(messageParagraph);
        }
    }, 28);
}

function stopMessageTypewriter() {
    if (typewriterTimer) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
    }
    if (messageParagraph) {
        messageParagraph.classList.remove("typing");
    }
}

if (messageParagraph) {
    messageParagraph.addEventListener("click", function () {
        if (typewriterTimer) {
            revealFullMessageNow();
        }
    });
}


/* 4. Show Specific Section */

function updateFinalFireworks(active) {
    const canvas = document.getElementById("final-fireworks");
    if (!canvas) {
        return;
    }
    canvas.classList.toggle("hidden", !active);
}

function showSection(sectionId) {

    if (sectionId !== "countdown-section" && !isCountdownFinished) {
        return;
    }

    if (sectionId !== "message-section") {
        stopMessageTypewriter();
    }

    if (sectionId === "gift-section") {
        giftOpened = false;
        const gift = document.getElementById("gift-box");
        if (gift) {
            gift.classList.remove("gift-open");
        }
    }

    if (sectionId === "wish-section") {
        resetWishState();
    }

    updateFinalFireworks(sectionId === "final-section");

    sections.forEach(function (id) {

        const section = document.getElementById(id);

        if (section) {
            section.classList.add("hidden");
        }
    });

    const selectedSection =
        document.getElementById(sectionId);

    if (selectedSection) {

        selectedSection.classList.remove("hidden");
        updateStageIndicator(sectionId);
        convertEmojis(selectedSection);

        if (sectionId === "message-section") {
            startMessageTypewriter();
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


/* 5. Countdown Start Button (+ Auto-Play Music) */

const startButton =
    document.getElementById("start-button");

if (startButton) {

    startButton.addEventListener("click", function (e) {

        if (!isCountdownFinished) {
            e.preventDefault();
            return;
        }

        if (typeof startMusicAutomatically === "function") {
            startMusicAutomatically();
        }

        showSection("gift-section");

    });
}


/* 6. Create Floating Hearts, Confetti & Interactive Balloons */

function createHearts() {

    const heartSymbols = [
        "❤️", "💜", "💕", "💗", "💖"
    ];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.textContent =
            heartSymbols[
                Math.floor(Math.random() * heartSymbols.length)
            ];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.bottom = "-40px";

        heart.style.fontSize =
            (Math.random() * 20 + 18) + "px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";

        heart.style.animation =
            "floatingHeart " +
            (Math.random() * 2 + 2) +
            "s linear forwards";

        convertEmojis(heart);
        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 4500);
    }
}

function createConfetti() {

    const colors = ["#c084fc", "#ec4899", "#fde68a", "#f5d0fe", "#ffffff"];

    for (let i = 0; i < 40; i++) {

        const piece = document.createElement("div");

        const width = Math.random() * 8 + 6;
        const height = Math.random() * 6 + 4;

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.width = width + "px";
        piece.style.height = height + "px";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = Math.random() > 0.5 ? "2px" : "999px";
        piece.style.pointerEvents = "none";
        piece.style.zIndex = "9998";
        piece.style.animation =
            "confettiFall " +
            (Math.random() * 1.6 + 1.8) +
            "s ease-in forwards";
        piece.style.animationDelay = (Math.random() * 0.25) + "s";

        document.body.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 3800);
    }
}

function spawnBalloonBurst(x, y) {
    const burst = document.createElement("div");
    burst.className = "balloon-pop-burst";
    burst.textContent = "✨💖";
    burst.style.left = x + "px";
    burst.style.top = y + "px";
    convertEmojis(burst);
    document.body.appendChild(burst);

    setTimeout(function () {
        burst.remove();
    }, 700);
}

function createBalloons() {
    const balloonGradients = [
        "linear-gradient(145deg, #c084fc, #7e22ce)",
        "linear-gradient(145deg, #f472b6, #be185d)",
        "linear-gradient(145deg, #fde68a, #d97706)",
        "linear-gradient(145deg, #f0abfc, #9333ea)"
    ];

    for (let i = 0; i < 14; i++) {
        const balloon = document.createElement("div");
        balloon.className = "floating-balloon";
        balloon.style.left = (Math.random() * 88 + 4) + "vw";
        balloon.style.background = balloonGradients[i % balloonGradients.length];
        balloon.style.setProperty("--rise-duration", (Math.random() * 2.5 + 4.5).toFixed(2) + "s");
        balloon.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";

        balloon.addEventListener("pointerdown", function (e) {
            e.stopPropagation();
            if (balloon.classList.contains("popped")) {
                return;
            }
            balloon.classList.add("popped");
            spawnBalloonBurst(e.clientX, e.clientY);
            setTimeout(function () {
                balloon.remove();
            }, 180);
        });

        document.body.appendChild(balloon);

        setTimeout(function () {
            if (balloon.parentNode) {
                balloon.remove();
            }
        }, 7600);
    }
}


/* 6.5 Sparkle Trail (Pointer / Touch) */

(function initSparkleTrail() {
    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        return;
    }

    const sparkleSymbols = ["✦", "✧", "✨", "💜", "💕"];
    let lastSparkleTime = 0;

    function createSparkle(clientX, clientY) {
        const now = Date.now();
        if (now - lastSparkleTime < 45) {
            return;
        }
        lastSparkleTime = now;

        const sparkle = document.createElement("span");
        sparkle.className = "sparkle-particle";
        sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
        sparkle.style.left = clientX + "px";
        sparkle.style.top = clientY + "px";
        sparkle.style.fontSize = (Math.random() * 8 + 12).toFixed(0) + "px";
        sparkle.style.color = Math.random() > 0.5 ? "#f5d0fe" : "#fde68a";

        convertEmojis(sparkle);
        document.body.appendChild(sparkle);

        setTimeout(function () {
            sparkle.remove();
        }, 880);
    }

    document.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse" || e.pointerType === "touch" || e.pointerType === "pen") {
            createSparkle(e.clientX, e.clientY);
        }
    }, { passive: true });
})();


/* 7. Open Birthday Gift */

let giftOpened = false;

function openGift() {

    if (!isCountdownFinished) {
        return;
    }

    const gift = document.getElementById("gift-box");

    if (!gift || giftOpened) {
        return;
    }

    giftOpened = true;

    gift.classList.add("gift-open");

    createHearts();
    createConfetti();
    createBalloons();

    setTimeout(function () {

        showSection("message-section");

    }, 1000);
}


/* 8. Open Gift Button */

const openGiftButton =
    document.getElementById("open-gift");

if (openGiftButton) {

    openGiftButton.addEventListener("click", openGift);

}


/* 9. Gallery Button */

const galleryButton =
    document.getElementById("gallery-button");

if (galleryButton) {

    galleryButton.addEventListener("click", function () {

        showSection("gallery-section");

    });
}


/* 9.5 Make A Wish & Candle Celebration */

const wishButton =
    document.getElementById("wish-button");

if (wishButton) {

    wishButton.addEventListener("click", function () {

        showSection("wish-section");

    });
}

const cakeCandle = document.getElementById("cake-candle");
const cakeStage = document.getElementById("cake-stage");
const wishResult = document.getElementById("wish-result");
const wishInstruction = document.getElementById("wish-instruction");
let candleBlown = false;

function celebrateWishAroundCake() {
    const symbols = ["✨", "💜", "💖", "✦", "🌟"];
    const rect = cakeStage ? cakeStage.getBoundingClientRect() : null;
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    for (let i = 0; i < 16; i++) {
        const spark = document.createElement("span");
        spark.className = "wish-celebration-spark";
        spark.textContent = symbols[i % symbols.length];

        const angle = (Math.PI * 2 * i) / 16 + (Math.random() * 0.25 - 0.125);
        const radius = 55 + Math.random() * 55;
        const offsetX = Math.cos(angle) * radius;
        const offsetY = Math.sin(angle) * (radius * 0.65);
        const driftX = (Math.random() * 36 - 18).toFixed(0) + "px";

        spark.style.left = (centerX + offsetX) + "px";
        spark.style.top = (centerY + offsetY) + "px";
        spark.style.setProperty("--drift-x", driftX);
        spark.style.animationDelay = (i * 0.03).toFixed(2) + "s";

        convertEmojis(spark);
        document.body.appendChild(spark);

        setTimeout(function () {
            spark.remove();
        }, 1650);
    }
}

function resetWishState() {
    candleBlown = false;
    if (cakeCandle) {
        cakeCandle.classList.add("lit");
        cakeCandle.classList.remove("blown");
        cakeCandle.setAttribute("aria-pressed", "false");
    }
    if (wishResult) {
        wishResult.classList.add("hidden");
    }
    if (wishInstruction) {
        wishInstruction.textContent = "Close your eyes, make a special wish, and tap the candle to blow it out...";
    }
}

function blowOutCandle() {
    if (!cakeCandle || candleBlown) {
        return;
    }

    candleBlown = true;
    cakeCandle.classList.remove("lit");
    cakeCandle.classList.remove("blown");
    void cakeCandle.offsetWidth;
    cakeCandle.classList.add("blown");
    cakeCandle.setAttribute("aria-pressed", "true");

    if (wishInstruction) {
        wishInstruction.textContent = "The candle is out...";
    }

    if (wishResult) {
        wishResult.classList.remove("hidden");
        convertEmojis(wishResult);
    }

    celebrateWishAroundCake();
}

if (cakeCandle) {
    cakeCandle.setAttribute("aria-pressed", "false");
    cakeCandle.addEventListener("click", blowOutCandle);
    cakeCandle.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            blowOutCandle();
        }
    });
}


/* 9.8 Little Notes / Fortune Box in Final Section */

const littleNotesList = [
    "وحشني أحكيلك على يومي وأسمع منك كل التفاصيل، حتى لو كانت حاجات عادية جدًا✨",
    "وحشني كلامك وضحكتك وكل تفاصيلك، حتى الحاجات البسيطة اللي يمكن إنتي متاخديش بالك منها 💜",
    "في تفاصيل كتير بتحصل في يومي وبلاقي أول واحدة نفسي أحكيلها هي إنتي 🌟",
    "😂انا كدا مستني شويايا كتير",
    "بيسس My Teee 🌸",
    "عايزك تعرفي إنك على بالي كتير، وإن في أوقات كتير كل اللي بتمناه إني أطمن عليكي. 💖"
];

let currentNoteIndex = 0;
const littleNoteText = document.getElementById("little-note-text");
const littleNoteCounter = document.getElementById("little-note-counter");
const nextNoteBtn = document.getElementById("next-note-btn");

function renderLittleNote(index) {
    if (!littleNotesList.length) {
        return;
    }
    currentNoteIndex = (index + littleNotesList.length) % littleNotesList.length;

    if (littleNoteText) {
        littleNoteText.textContent = littleNotesList[currentNoteIndex];
        convertEmojis(littleNoteText);
    }
    if (littleNoteCounter) {
        littleNoteCounter.textContent = `${currentNoteIndex + 1} / ${littleNotesList.length}`;
    }
}

function showNextLittleNote() {
    renderLittleNote(currentNoteIndex + 1);
}

if (nextNoteBtn) {
    nextNoteBtn.addEventListener("click", showNextLittleNote);
}

if (littleNoteText) {
    littleNoteText.addEventListener("click", showNextLittleNote);
    littleNoteText.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            showNextLittleNote();
        }
    });
}

renderLittleNote(0);


/* 10. Final Surprise, Greeting Card Modal, PNG Download & Replay Buttons */

const finalButton =
    document.getElementById("final-button");

if (finalButton) {

    finalButton.addEventListener("click", function () {

        showSection("final-section");

    });
}

const cardButton = document.getElementById("card-button");
const greetingCardModal = document.getElementById("greeting-card-modal");
const closeCardModalBtn = document.getElementById("close-card-modal");
const downloadCardBtn = document.getElementById("download-card-btn");
const downloadCardStatus = document.getElementById("download-card-status");
let lastModalTrigger = null;

if (cardButton) {
    cardButton.setAttribute("aria-expanded", "false");
}

function setDownloadCardStatus(msg) {
    if (!downloadCardStatus) {
        return;
    }
    if (!msg) {
        downloadCardStatus.textContent = "";
        downloadCardStatus.classList.add("hidden");
        return;
    }
    downloadCardStatus.textContent = msg;
    downloadCardStatus.classList.remove("hidden");
    convertEmojis(downloadCardStatus);
}

function openGreetingCard() {
    if (!greetingCardModal) {
        return;
    }
    lastModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : cardButton;
    setDownloadCardStatus("");
    greetingCardModal.classList.remove("hidden");
    if (cardButton) {
        cardButton.setAttribute("aria-expanded", "true");
    }
    convertEmojis(greetingCardModal);

    if (closeCardModalBtn) {
        requestAnimationFrame(function () {
            closeCardModalBtn.focus();
        });
    }
}

function closeGreetingCard() {
    if (!greetingCardModal) {
        return;
    }
    greetingCardModal.classList.add("hidden");
    if (cardButton) {
        cardButton.setAttribute("aria-expanded", "false");
    }
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
        requestAnimationFrame(function () {
            lastModalTrigger.focus();
            lastModalTrigger = null;
        });
    }
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = "";
    let currentY = y;

    for (let i = 0; i < words.length; i++) {
        const testLine = line ? `${line} ${words[i]}` : words[i];
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && line) {
            ctx.fillText(line, x, currentY);
            line = words[i];
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    if (line) {
        ctx.fillText(line, x, currentY);
        currentY += lineHeight;
    }
    return currentY;
}

function downloadGreetingCardPng() {
    const canvas = document.createElement("canvas");
    const width = 900;
    const height = 1120;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        setDownloadCardStatus("Could not generate image on this browser. Please use a screenshot.");
        return;
    }

    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#140929");
    bgGrad.addColorStop(0.5, "#2b124c");
    bgGrad.addColorStop(1, "#120824");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const glow1 = ctx.createRadialGradient(220, 220, 20, 220, 220, 340);
    glow1.addColorStop(0, "rgba(192, 132, 252, 0.35)");
    glow1.addColorStop(1, "rgba(192, 132, 252, 0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, width, height);

    const glow2 = ctx.createRadialGradient(690, 860, 20, 690, 860, 360);
    glow2.addColorStop(0, "rgba(236, 72, 153, 0.3)");
    glow2.addColorStop(1, "rgba(236, 72, 153, 0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, width, height);

    const stars = [
        [110, 120, 3], [790, 140, 3.5], [150, 960, 3], [760, 980, 3],
        [450, 90, 2.5], [85, 540, 2.5], [820, 520, 2.5], [460, 1030, 3]
    ];
    stars.forEach(function (st) {
        ctx.beginPath();
        ctx.arc(st[0], st[1], st[2], 0, Math.PI * 2);
        ctx.fillStyle = "rgba(253, 230, 138, 0.85)";
        ctx.fill();
    });

    const cardX = 76;
    const cardY = 120;
    const cardW = width - 152;
    const cardH = height - 240;

    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 44);
    const cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    cardGrad.addColorStop(0, "rgba(64, 28, 112, 0.96)");
    cardGrad.addColorStop(1, "rgba(29, 13, 54, 0.98)");
    ctx.fillStyle = cardGrad;
    ctx.fill();

    ctx.lineWidth = 4;
    ctx.strokeStyle = "#fde68a";
    ctx.stroke();

    const badgeW = 290;
    const badgeH = 52;
    const badgeX = (width - badgeW) / 2;
    const badgeY = cardY + 64;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 26);
    ctx.fillStyle = "rgba(168, 85, 247, 0.28)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(253, 230, 138, 0.6)";
    ctx.stroke();

    ctx.fillStyle = "#fde68a";
    ctx.font = "600 22px 'Playfair Display', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Special Keepsake ✨", width / 2, badgeY + badgeH / 2 + 1);

    ctx.fillStyle = "#f9a8d4";
    ctx.font = "700 54px 'Playfair Display', serif";
    ctx.fillText("Happy Birthday, Tamara! 🎂", width / 2, cardY + 205);

    ctx.strokeStyle = "rgba(253, 230, 138, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 110, cardY + 265);
    ctx.lineTo(cardX + cardW - 110, cardY + 265);
    ctx.stroke();

    const titleEl = greetingCardModal ? greetingCardModal.querySelector(".greeting-card-text") : null;
    const cardMsg = titleEl && titleEl.textContent
        ? titleEl.textContent.replace(/\s+/g, " ").trim()
        : "Wishing you endless joy, warm laughter, and every dream coming true. Keep shining bright and always be yourself. 💜";

    ctx.fillStyle = "#f5d0fe";
    ctx.font = "400 32px 'Playfair Display', serif";
    const nextLineY = wrapCanvasText(ctx, cardMsg, width / 2, cardY + 350, cardW - 140, 50);

    const activeNote = littleNotesList[currentNoteIndex] || "";
    if (activeNote) {
        const noteBoxY = Math.max(nextLineY + 28, cardY + 545);
        const noteBoxH = 110;
        drawRoundedRect(ctx, cardX + 70, noteBoxY, cardW - 140, noteBoxH, 24);
        ctx.fillStyle = "rgba(168, 85, 247, 0.18)";
        ctx.fill();
        ctx.strokeStyle = "rgba(240, 171, 252, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#fde68a";
        ctx.font = "500 22px 'Playfair Display', serif";
        wrapCanvasText(ctx, activeNote, width / 2, noteBoxY + 42, cardW - 190, 32);
    }

    const footerY = cardY + cardH - 85;
    ctx.strokeStyle = "rgba(253, 230, 138, 0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 110, footerY - 42);
    ctx.lineTo(cardX + cardW - 110, footerY - 42);
    ctx.stroke();

    ctx.fillStyle = "#fde68a";
    ctx.font = "600 30px 'Playfair Display', serif";
    ctx.fillText("With Love, Mohamed ❤️", width / 2, footerY);

    try {
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "Happy-Birthday-Tamara.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setDownloadCardStatus("Card saved as Happy-Birthday-Tamara.png ✨");
    } catch (err) {
        console.warn("Card PNG download error:", err);
        setDownloadCardStatus("Could not auto-download here. Please take a screenshot 💜");
    }
}

if (cardButton) {
    cardButton.addEventListener("click", openGreetingCard);
}

if (closeCardModalBtn) {
    closeCardModalBtn.addEventListener("click", closeGreetingCard);
}

if (downloadCardBtn) {
    downloadCardBtn.addEventListener("click", downloadGreetingCardPng);
}

if (greetingCardModal) {
    greetingCardModal.addEventListener("click", function (e) {
        if (e.target === greetingCardModal) {
            closeGreetingCard();
        }
    });
}

const replayButton =
    document.getElementById("replay-button");

if (replayButton) {

    replayButton.addEventListener("click", function () {

        showSection("countdown-section");

    });
}


/* 10.5 Gallery Lightbox */

const memoryCards = Array.from(document.querySelectorAll(".gallery .memory-card"));
const galleryImages = Array.from(document.querySelectorAll(".gallery img"));
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxStory = document.getElementById("lightbox-story");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let currentPhotoIndex = 0;
let lastLightboxTrigger = null;

function getPhotoTitle(index) {
    const card = memoryCards[index];
    const figcaption = card ? card.querySelector("figcaption") : null;
    if (figcaption && figcaption.textContent.trim()) {
        return figcaption.textContent.trim();
    }
    const img = galleryImages[index];
    return (img && img.alt) ? img.alt.trim() : "Memory";
}

function getPhotoStory(index) {
    const card = memoryCards[index];
    return card ? (card.getAttribute("data-story") || "").trim() : "";
}

function renderLightboxPhoto(index) {
    if (!galleryImages.length || !lightboxImg) {
        return;
    }

    currentPhotoIndex = (index + galleryImages.length) % galleryImages.length;
    const activeImg = galleryImages[currentPhotoIndex];
    const photoTitle = getPhotoTitle(currentPhotoIndex);
    const photoStory = getPhotoStory(currentPhotoIndex);

    lightboxImg.src = activeImg.src;
    lightboxImg.alt = photoTitle;

    if (lightboxCaption) {
        lightboxCaption.textContent = `${photoTitle} (${currentPhotoIndex + 1} / ${galleryImages.length})`;
        convertEmojis(lightboxCaption);
    }

    if (lightboxStory) {
        lightboxStory.textContent = photoStory;
        lightboxStory.classList.toggle("hidden", !photoStory);
        if (photoStory) {
            convertEmojis(lightboxStory);
        }
    }
}

function openLightbox(index, triggerEl) {
    if (!lightbox) {
        return;
    }

    lastLightboxTrigger = triggerEl || (document.activeElement instanceof HTMLElement ? document.activeElement : memoryCards[index] || null);
    renderLightboxPhoto(index);
    lightbox.classList.remove("hidden");
    document.body.classList.add("lightbox-open");

    if (memoryCards[index]) {
        memoryCards[index].setAttribute("aria-expanded", "true");
    }

    if (lightboxClose) {
        requestAnimationFrame(function () {
            lightboxClose.focus();
        });
    }
}

function closeLightbox() {
    if (!lightbox) {
        return;
    }

    lightbox.classList.add("hidden");
    document.body.classList.remove("lightbox-open");

    memoryCards.forEach(function (card) {
        card.setAttribute("aria-expanded", "false");
    });

    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
        requestAnimationFrame(function () {
            lastLightboxTrigger.focus();
            lastLightboxTrigger = null;
        });
    }
}

if (memoryCards.length) {
    memoryCards.forEach(function (card, idx) {
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-expanded", "false");

        card.addEventListener("click", function () {
            openLightbox(idx, card);
        });

        card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(idx, card);
            }
        });
    });
} else {
    galleryImages.forEach(function (img, idx) {
        img.addEventListener("click", function () {
            openLightbox(idx, img);
        });
    });
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function (e) {
        e.stopPropagation();
        renderLightboxPhoto(currentPhotoIndex - 1);
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", function (e) {
        e.stopPropagation();
        renderLightboxPhoto(currentPhotoIndex + 1);
    });
}

if (lightbox) {
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", function (e) {
    if (greetingCardModal && !greetingCardModal.classList.contains("hidden")) {
        if (e.key === "Escape") {
            e.preventDefault();
            closeGreetingCard();
        }
        return;
    }

    if (!lightbox || lightbox.classList.contains("hidden")) {
        return;
    }

    if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
    } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        renderLightboxPhoto(currentPhotoIndex - 1);
    } else if (e.key === "ArrowRight") {
        e.preventDefault();
        renderLightboxPhoto(currentPhotoIndex + 1);
    }
});


/* 11. Music Player Controls & Progress */

const birthdayAudio = document.getElementById("birthday-audio");
const musicWidget = document.getElementById("music-widget");
const musicToggle = document.getElementById("music-toggle");
const muteToggle = document.getElementById("mute-toggle");
const volumeSlider = document.getElementById("volume-slider");
const audioProgress = document.getElementById("audio-progress");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");

function formatAudioTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) {
        return "0:00";
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
}

function syncMusicUi(playing) {
    document.body.classList.toggle("music-playing", playing);
    if (musicWidget) {
        musicWidget.classList.toggle("playing", playing);
        musicWidget.classList.toggle("fallback-wave", playing);
    }
    if (musicToggle) {
        musicToggle.textContent = playing ? "❚❚ Pause Music 🎵" : "▶ Play Music 🎵";
        convertEmojis(musicToggle);
    }
}

function startMusicAutomatically() {
    if (!birthdayAudio) {
        return;
    }
    birthdayAudio.play().then(function () {
        syncMusicUi(true);
    }).catch(function () {
        // Autoplay blocked by browser until explicit user interaction
    });
}

if (musicToggle && birthdayAudio) {
    musicToggle.addEventListener("click", function () {
        if (birthdayAudio.paused) {
            birthdayAudio.play().then(function () {
                syncMusicUi(true);
            }).catch(function (err) {
                console.warn("Audio play error:", err);
            });
        } else {
            birthdayAudio.pause();
            syncMusicUi(false);
        }
    });
}

if (muteToggle && birthdayAudio) {
    muteToggle.addEventListener("click", function () {
        birthdayAudio.muted = !birthdayAudio.muted;
        muteToggle.textContent = birthdayAudio.muted ? "🔇" : "🔊";
        convertEmojis(muteToggle);
    });
}

if (volumeSlider && birthdayAudio) {
    volumeSlider.addEventListener("input", function () {
        const vol = parseFloat(volumeSlider.value);
        birthdayAudio.volume = isNaN(vol) ? 1 : vol;
        if (birthdayAudio.volume > 0 && birthdayAudio.muted) {
            birthdayAudio.muted = false;
            if (muteToggle) {
                muteToggle.textContent = "🔊";
                convertEmojis(muteToggle);
            }
        }
    });
}

if (birthdayAudio) {
    birthdayAudio.addEventListener("loadedmetadata", function () {
        if (durationTimeEl) {
            durationTimeEl.textContent = formatAudioTime(birthdayAudio.duration);
        }
    });

    birthdayAudio.addEventListener("timeupdate", function () {
        if (currentTimeEl) {
            currentTimeEl.textContent = formatAudioTime(birthdayAudio.currentTime);
        }
        if (audioProgress && isFinite(birthdayAudio.duration) && birthdayAudio.duration > 0) {
            audioProgress.value = ((birthdayAudio.currentTime / birthdayAudio.duration) * 100).toFixed(1);
        }
    });

    birthdayAudio.addEventListener("pause", function () {
        syncMusicUi(false);
    });

    birthdayAudio.addEventListener("play", function () {
        syncMusicUi(true);
    });
}

if (audioProgress && birthdayAudio) {
    audioProgress.addEventListener("input", function () {
        if (isFinite(birthdayAudio.duration) && birthdayAudio.duration > 0) {
            const pct = parseFloat(audioProgress.value) / 100;
            birthdayAudio.currentTime = pct * birthdayAudio.duration;
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    convertEmojis(document.body);
});