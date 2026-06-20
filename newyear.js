const music = document.getElementById("bgMusic");
const heartScreen = document.getElementById("heartScreen");
const heartRain = document.getElementById("heartRain");
const mainPage = document.getElementById("mainPage");
const giftBox = document.getElementById("giftBox");
const ambientEffects = document.getElementById("ambientEffects");
const celebrationBurst = document.getElementById("celebrationBurst");
const typingText = document.getElementById("typingText");
const sliderDots = document.getElementById("sliderDots");

music.volume = 0.25;

const text = `🎂 Happy Birthday Muski 🎂

You are a wonderful person and an amazing friend.

May your life always be filled with happiness, success, laughter and beautiful memories.

May every dream you see come true.

May every year bring new opportunities and endless reasons to smile.

Keep smiling.
Keep shining.
Keep being the amazing person you are.

Thank you for being such a special friend.

✨ Happy Birthday Once Again ✨`;

let ti = 0;
let sliderInterval;
let overlayInterval;
let magicStarted = false;

const slides = Array.from(document.querySelectorAll(".slide"));
const overlaySlides = Array.from(document.querySelectorAll(".vSlide"));
let sIndex = 0;

function setupDots() {
    slides.forEach((_, index) => {
        const dot = document.createElement("span");
        if (index === 0) {
            dot.classList.add("active");
        }
        sliderDots.appendChild(dot);
    });
}

function updateDots() {
    const dots = sliderDots.querySelectorAll("span");
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === sIndex);
    });
}

function showSlide(i) {
    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === i);
    });
    updateDots();
}

function nextSlide() {
    sIndex = (sIndex + 1) % slides.length;
    showSlide(sIndex);
}

function prevSlide() {
    sIndex = (sIndex - 1 + slides.length) % slides.length;
    showSlide(sIndex);
}

function startAutoSlide() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 3000);
}

function typeEffect() {
    if (ti < text.length) {
        typingText.innerHTML += text[ti] === "\n" ? "<br>" : text[ti];
        ti += 1;
        setTimeout(typeEffect, text[ti] === "\n" ? 30 : 42);
    }
}

function createParticle(container, className, symbol, life, xRange) {
    const particle = document.createElement("span");
    particle.className = `particle ${className}`;
    if (symbol) {
        particle.textContent = symbol;
    }

    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.top = `${100 + Math.random() * 8}vh`;
    particle.style.setProperty("--size", `${Math.random() * 16 + 8}px`);
    particle.style.setProperty("--x-shift", `${(Math.random() - 0.5) * xRange}px`);
    particle.style.animationDuration = `${life}ms`;
    container.appendChild(particle);

    setTimeout(() => particle.remove(), life + 100);
}

function spawnAmbient() {
    const particleTypes = [
        ["heart", "♥", 7000 + Math.random() * 2200, 60],
        ["sparkle", "", 4800 + Math.random() * 1800, 42],
        ["star", "", 5200 + Math.random() * 1800, 24],
        ["petal", "❀", 7600 + Math.random() * 2200, 90],
        ["firefly", "", 5400 + Math.random() * 2200, 68]
    ];

    particleTypes.forEach(([className, symbol, life, xRange], index) => {
        setTimeout(() => createParticle(ambientEffects, className, symbol, life, xRange), index * 120);
    });
}

function createHearts() {
    for (let i = 0; i < 32; i += 1) {
        createParticle(heartRain, "heart", i % 4 === 0 ? "💖" : "❤️", 2600 + Math.random() * 1200, 110);
    }
}

function createRosePetals() {
    for (let i = 0; i < 26; i += 1) {
        createParticle(heartRain, "petal", i % 2 === 0 ? "🌸" : "🌹", 3400 + Math.random() * 1600, 130);
    }
}

function createBurst(centerX, centerY, symbols) {
    const rect = celebrationBurst.getBoundingClientRect();
    const baseX = centerX ?? rect.width / 2;
    const baseY = centerY ?? rect.height / 2;

    symbols.forEach((symbol, index) => {
        const piece = document.createElement("span");
        const angle = (Math.PI * 2 * index) / symbols.length;
        const radius = 70 + Math.random() * 90;
        piece.className = "burst-piece";
        piece.textContent = symbol;
        piece.style.left = `${baseX}px`;
        piece.style.top = `${baseY}px`;
        piece.style.setProperty("--dx", `${Math.cos(angle) * radius}px`);
        piece.style.setProperty("--dy", `${Math.sin(angle) * radius}px`);
        piece.style.setProperty("--size", `${18 + Math.random() * 16}px`);
        celebrationBurst.appendChild(piece);
        setTimeout(() => piece.remove(), 1100);
    });
}

function startMagic() {
    if (magicStarted) {
        return;
    }
    magicStarted = true;

    music.play().catch(() => {});
    giftBox.classList.add("opened");
    createBurst(window.innerWidth / 2, window.innerHeight / 2, ["✨", "🎆", "💖", "🎇", "🌸", "💫", "🎉", "🌹"]);
    createHearts();
    createRosePetals();

    heartRain.style.display = "block";

    setTimeout(() => {
        heartScreen.style.display = "none";
        mainPage.style.display = "block";
        requestAnimationFrame(() => {
            mainPage.style.opacity = "1";
        });
        startAutoSlide();
        setTimeout(typeEffect, 500);
    }, 1500);

    setTimeout(() => {
        heartRain.style.display = "none";
    }, 4200);
}

function showWish() {
    const overlay = document.getElementById("videoOverlay");
    overlay.style.display = "flex";
    createBurst(window.innerWidth / 2, window.innerHeight / 2, ["🎆", "✨", "💖", "🎉", "🌸", "💫"]);

    let i = 0;
    clearInterval(overlayInterval);
    overlayInterval = setInterval(() => {
        overlaySlides.forEach((slide, index) => {
            slide.classList.toggle("active", index === i);
        });
        i = (i + 1) % overlaySlides.length;
    }, 900);
}

giftBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startMagic();
    }
});

setupDots();
spawnAmbient();
setInterval(spawnAmbient, 1600);

window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.showWish = showWish;
window.startMagic = startMagic;
