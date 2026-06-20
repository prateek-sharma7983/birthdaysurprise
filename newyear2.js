const pageEffects = document.getElementById("pageEffects");
const pageBursts = document.getElementById("pageBursts");
const bgMusic = document.getElementById("bgMusic");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const cakeScene = document.getElementById("cakeScene");
const wishPrompt = document.getElementById("wishPrompt");
const revealItems = document.querySelectorAll(".reveal");
const thankYouModal = document.getElementById("thankYouModal");
const closeThankYou = document.getElementById("closeThankYou");
const cakeCinematic = document.getElementById("cakeCinematic");

let cakeBlown = false;
let ambientInterval;

bgMusic.volume = 0.32;

function createParticle(container, className, symbol, life, xRange, fromTop = false, options = {}) {
  const particle = document.createElement("span");
  particle.className = `particle ${className}`;
  if (symbol) {
    particle.textContent = symbol;
  }

  const size = options.size ?? (Math.random() * 16 + 8);
  const left = options.left ?? (Math.random() * 100);
  const top = options.top ?? (fromTop ? `${-10 - Math.random() * 12}vh` : `${100 + Math.random() * 8}vh`);
  const xShift = options.xShift ?? ((Math.random() - 0.5) * xRange);
  const driftTwo = options.driftTwo ?? ((Math.random() - 0.5) * (xRange * 0.6));
  const layerScale = options.layerScale ?? 1;
  const layerOpacity = options.layerOpacity ?? 0.9;

  particle.style.left = `${left}vw`;
  particle.style.top = top;
  particle.style.setProperty("--size", `${size}px`);
  particle.style.setProperty("--x-shift", `${xShift}px`);
  particle.style.setProperty("--drift-two", `${driftTwo}px`);
  particle.style.setProperty("--rotate-start", `${options.rotateStart ?? ((Math.random() - 0.5) * 90)}deg`);
  particle.style.setProperty("--rotate-mid", `${options.rotateMid ?? (80 + Math.random() * 180)}deg`);
  particle.style.setProperty("--rotate-end", `${options.rotateEnd ?? ((Math.random() - 0.5) * 720)}deg`);
  particle.style.setProperty("--layer-scale", layerScale);
  particle.style.setProperty("--layer-opacity", layerOpacity);
  particle.style.setProperty("--layer", options.layer ?? 1);
  particle.style.animationDuration = `${life}ms`;

  if (options.extraClass) {
    particle.classList.add(options.extraClass);
  }
  container.appendChild(particle);

  setTimeout(() => particle.remove(), life + 120);
}

function spawnPageEffects() {
  const configs = [
    ["heart", "♥", 7200 + Math.random() * 2200, 70, false],
    ["sparkle", "", 5000 + Math.random() * 1600, 36, false],
    ["star", "", 5200 + Math.random() * 1800, 24, false],
    ["petal", "🌸", 7600 + Math.random() * 1600, 110, true],
    ["firefly", "", 5600 + Math.random() * 1800, 66, false]
  ];

  configs.forEach(([className, symbol, life, xRange, fromTop], index) => {
    setTimeout(() => createParticle(pageEffects, className, symbol, life, xRange, fromTop), index * 110);
  });
}

function burst(symbols, x = window.innerWidth / 2, y = window.innerHeight / 2) {
  symbols.forEach((symbol, index) => {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / symbols.length;
    const radius = 70 + Math.random() * 100;

    piece.className = "burst-piece";
    piece.textContent = symbol;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.setProperty("--dx", `${Math.cos(angle) * radius}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * radius}px`);
    piece.style.setProperty("--size", `${18 + Math.random() * 16}px`);

    pageBursts.appendChild(piece);
    setTimeout(() => piece.remove(), 1100);
  });
}

function createConfettiRain() {
  for (let i = 0; i < 36; i += 1) {
    createParticle(pageEffects, "confetti", "", 3200 + Math.random() * 1800, 160, true);
  }
}

function createPetalRain(count = 24) {
  for (let i = 0; i < count; i += 1) {
    createParticle(pageEffects, "petal", i % 2 === 0 ? "🌸" : "🌹", 4200 + Math.random() * 1800, 150, true);
  }
}

function createGoldenSparkleRain(count = 28, durationBase = 6500) {
  for (let i = 0; i < count; i += 1) {
    const backgroundLayer = Math.random() < 0.7;
    createParticle(pageEffects, "flower-spark", "", durationBase + Math.random() * 2400, 140, true, {
      size: backgroundLayer ? 5 + Math.random() * 6 : 7 + Math.random() * 8,
      layerScale: backgroundLayer ? 0.72 + Math.random() * 0.2 : 0.95 + Math.random() * 0.25,
      layerOpacity: backgroundLayer ? 0.34 + Math.random() * 0.18 : 0.5 + Math.random() * 0.24,
      layer: backgroundLayer ? 0 : 1,
      driftTwo: (Math.random() - 0.5) * 50
    });
  }
}

function createRoyalFlowerRain(config = {}) {
  const counts = {
    redRoses: config.redRoses ?? 320,
    pinkRoses: config.pinkRoses ?? 240,
    rosePetals: config.rosePetals ?? 320,
    flowerPetals: config.flowerPetals ?? 55,
    blossoms: config.blossoms ?? 45
  };
  const total = counts.redRoses + counts.pinkRoses + counts.rosePetals + counts.flowerPetals + counts.blossoms;
  const duration = config.duration ?? 13000;
  const batchEvery = config.batchEvery ?? 230;
  const totalBatches = Math.max(1, Math.ceil(duration / batchEvery));
  let created = 0;
  let remainingForPlan = total;

  const pool = [];
  for (let i = 0; i < counts.redRoses; i += 1) {
    pool.push("🌹");
  }
  for (let i = 0; i < counts.pinkRoses; i += 1) {
    pool.push("🌷");
  }
  for (let i = 0; i < counts.rosePetals; i += 1) {
    pool.push("❀");
  }
  for (let i = 0; i < counts.flowerPetals; i += 1) {
    pool.push("🌸");
  }
  for (let i = 0; i < counts.blossoms; i += 1) {
    pool.push("🌺");
  }

  for (let batch = 0; batch < totalBatches; batch += 1) {
    if (remainingForPlan <= 0) {
      break;
    }

    const batchesLeft = totalBatches - batch;
    const amount = Math.ceil(remainingForPlan / batchesLeft);
    remainingForPlan -= amount;

    setTimeout(() => {
      createGoldenSparkleRain(18, 7200);

      for (let i = 0; i < amount && created < total; i += 1) {
        const symbol = pool[created];
        const foreground = Math.random() < 0.36;
        const background = !foreground && Math.random() < 0.42;
        const layerScale = foreground ? 1.05 + Math.random() * 0.45 : background ? 0.58 + Math.random() * 0.2 : 0.78 + Math.random() * 0.26;
        const layerOpacity = foreground ? 0.92 : background ? 0.42 + Math.random() * 0.16 : 0.66 + Math.random() * 0.18;
        const life = foreground ? 9800 + Math.random() * 3200 : background ? 11800 + Math.random() * 2600 : 10400 + Math.random() * 3000;
        const drift = foreground ? 220 : background ? 120 : 170;
        const isRoseFamily = symbol === "🌹" || symbol === "🌷" || symbol === "❀";

        createParticle(pageEffects, "petal", symbol, life, drift, true, {
          size: symbol === "🌹" ? 20 + Math.random() * 18 : symbol === "🌷" ? 18 + Math.random() * 16 : symbol === "❀" ? 14 + Math.random() * 14 : 16 + Math.random() * 14,
          left: Math.random() * 100,
          layerScale,
          layerOpacity,
          layer: foreground ? 3 : background ? 1 : 2,
          xShift: (Math.random() - 0.5) * drift,
          driftTwo: (Math.random() - 0.5) * (foreground ? 90 : 54),
          rotateStart: (Math.random() - 0.5) * 120,
          rotateMid: 120 + Math.random() * 220,
          rotateEnd: (Math.random() - 0.5) * 980,
          extraClass: Math.random() < (isRoseFamily ? 0.24 : 0.12) ? "glow" : ""
        });

        created += 1;
      }
    }, batch * batchEvery);
  }
}

function createSparkleBurst(count = 24) {
  for (let i = 0; i < count; i += 1) {
    createParticle(pageEffects, "sparkle", "", 2600 + Math.random() * 1400, 120, false);
  }
}

function createHeartBurstFromCake(count = 26) {
  const rect = cakeScene.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + 90;
  burst(["💖", "❤️", "✨", "💫", "🌸", "🎉", "🎆"], x, y);
  for (let i = 0; i < count; i += 1) {
    createParticle(pageEffects, "heart", i % 2 === 0 ? "💖" : "❤️", 3600 + Math.random() * 1400, 120, false);
  }
}

function runFireworks(rounds = 3, delay = 400) {
  for (let i = 0; i < rounds; i += 1) {
    setTimeout(() => {
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.12 + Math.random() * 0.45);
      burst(["🎆", "🎇", "✨", "💖", "🎉", "💫", "🌸", "🌟"], x, y);
    }, i * delay);
  }
}

function launchGrandFinaleEffects() {
  runFireworks(12, 240);
  for (let i = 0; i < 4; i += 1) {
    setTimeout(() => createConfettiRain(), i * 320);
    setTimeout(() => createSparkleBurst(22), i * 260);
  }
  createRoyalFlowerRain({
    redRoses: 180,
    pinkRoses: 120,
    rosePetals: 180,
    flowerPetals: 20,
    blossoms: 18,
    duration: 7000,
    batchEvery: 260
  });
}

function playCelebrationSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }

  const ctx = new AudioCtx();
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];

  notes.forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = index % 2 === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(frequency, now + index * 0.16);
    gain.gain.setValueAtTime(0.0001, now + index * 0.16);
    gain.gain.exponentialRampToValueAtTime(0.12, now + index * 0.16 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.16 + 0.45);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + index * 0.16);
    osc.stop(now + index * 0.16 + 0.48);
  });
}

function showCinematicStage(stageName) {
  cakeCinematic.classList.remove("show-wish", "show-message", "show-finale", "flash");
  if (stageName) {
    cakeCinematic.classList.add(stageName);
  }
}

function showRevealItems() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => observer.observe(item));
}

function startSurprise() {
  page1.classList.add("hidden");
  page2.classList.remove("hidden");
  bgMusic.play().catch(() => {});
  burst(["🎆", "✨", "💖", "🎉", "🌸", "🎇"]);
  createConfettiRain();
  showRevealItems();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function celebrateCake() {
  if (cakeBlown) {
    return;
  }

  cakeBlown = true;
  document.body.classList.add("cake-focus");
  cakeCinematic.classList.remove("hidden");
  cakeCinematic.setAttribute("aria-hidden", "false");
  showCinematicStage("show-wish");
  wishPrompt.textContent = "✨ Make A Wish... ✨";

  const originalVolume = bgMusic.volume;
  bgMusic.volume = 0.14;

  setTimeout(() => {
    cakeScene.classList.add("blown");
    wishPrompt.textContent = "Make A Wish ✨";
    cakeCinematic.classList.add("flash");
    runFireworks(7, 260);
    createConfettiRain();
    createConfettiRain();
    createHeartBurstFromCake(30);
    createRoyalFlowerRain({
      redRoses: 320,
      pinkRoses: 240,
      rosePetals: 320,
      flowerPetals: 55,
      blossoms: 45,
      duration: 13000,
      batchEvery: 230
    });
    createSparkleBurst(34);
    createGoldenSparkleRain(54, 11000);
    playCelebrationSound();
  }, 2000);

  setTimeout(() => {
    showCinematicStage("show-message");
  }, 2700);

  setTimeout(() => {
    showCinematicStage("show-finale");
    launchGrandFinaleEffects();
  }, 5200);

  setTimeout(() => {
    cakeCinematic.classList.add("hidden");
    cakeCinematic.setAttribute("aria-hidden", "true");
    showCinematicStage("");
    bgMusic.volume = originalVolume;
    document.body.classList.remove("cake-focus");
  }, 17500);
}

cakeScene.addEventListener("click", celebrateCake);
cakeScene.addEventListener("keypress", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    celebrateCake();
  }
});

function showThanksModal() {
  thankYouModal.classList.remove("hidden");
  thankYouModal.setAttribute("aria-hidden", "false");
  burst(["✨", "💖", "🎂", "🌸", "🎉"]);
}

function hideThanksModal() {
  thankYouModal.classList.add("hidden");
  thankYouModal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", function () {
  spawnPageEffects();
  ambientInterval = setInterval(spawnPageEffects, 1700);

  emailjs.init("6il8QkWv3NipOMSPo");

  const sendBtn = document.getElementById("sendWish");

  if (!sendBtn) {
    return;
  }

  sendBtn.addEventListener("click", function () {
    emailjs.send("service_4xfaqz7", "template_s7r8k8l", {
      message: "Thank you for the lovely birthday surprise ❤️"
    })
    .then(() => {
      showThanksModal();
      burst(["💌", "✨", "💖", "🌸", "🎉"]);
    })
    .catch((err) => {
      alert("Message nahi gaya ❌");
      console.log(err);
    });
  });
});

if (closeThankYou) {
  closeThankYou.addEventListener("click", hideThanksModal);
}

if (thankYouModal) {
  thankYouModal.addEventListener("click", (event) => {
    if (event.target === thankYouModal || event.target.classList.contains("thank-you-backdrop")) {
      hideThanksModal();
    }
  });
}

window.startSurprise = startSurprise;
