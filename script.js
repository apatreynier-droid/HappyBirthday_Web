/* ================= EDIT THIS ================= */
const BIRTHDAY_NAME = "Jielly Abao"; // <-- put their name here
/* =============================================== */

document.getElementById("nameDisplay").textContent = BIRTHDAY_NAME;
document.getElementById("finalName").textContent = BIRTHDAY_NAME;

/* ---------- SCREEN NAVIGATION ---------- */
const order = [
  "screen-welcome",
  "screen-bouquet",
  "screen-gift",
  "screen-photos",
  "screen-wishes",
  "screen-music",
  "screen-cake",
  "screen-final",
];
let current = 0;
let visited = 0;

const dotsWrap = document.getElementById("dots");
order.forEach((_, i) => {
  const d = document.createElement("div");
  d.className = "dot";
  dotsWrap.appendChild(d);
});
const dots = [...dotsWrap.children];

function renderDots() {
  dots.forEach((d, i) => d.classList.toggle("on", i === current));
  document.getElementById("backBtn").classList.toggle("show", current > 0);
}

function goTo(i) {
  if (blowDetecting) {
    stopMicrophone();
    blowDetecting = false;
  }

  document.getElementById(order[current]).classList.remove("active");
  current = i;
  document.getElementById(order[current]).classList.add("active");
  renderDots();
  if (order[current] !== "screen-music") stopMusic();
  if (order[current] === "screen-final") startFireworks();
  else stopFireworks();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function nextScreen() {
  if (current < order.length - 1) goTo(current + 1);
}
document.getElementById("backBtn").addEventListener("click", () => {
  if (current > 0) goTo(current - 1);
});
renderDots();

/* ---------- AMBIENT PETALS ---------- */
const petalLayer = document.getElementById("petal-layer");
const petalChars = ["🌸", "🌷", "💗", "🌹", "✿"];
function spawnPetal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.textContent = petalChars[Math.floor(Math.random() * petalChars.length)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
  const dur = 8 + Math.random() * 8;
  p.style.animationDuration = dur + "s";
  p.style.fontSize = 14 + Math.random() * 12 + "px";
  petalLayer.appendChild(p);
  setTimeout(() => p.remove(), dur * 1000 + 200);
}
setInterval(spawnPetal, 900);
for (let i = 0; i < 6; i++) setTimeout(spawnPetal, i * 300);

/* ---------- WELCOME: BALLOONS ---------- */
const balloonColors = ["#D88C9A", "#C9A15D", "#E9A6BA", "#6B1E3C", "#F0B9C4"];
const balloonField = document.getElementById("balloonField");
for (let i = 0; i < 7; i++) {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.left = i * 13 + Math.random() * 6 + "%";
  b.style.background = balloonColors[i % balloonColors.length];
  b.style.animationDelay = Math.random() * 2 + "s";
  b.style.bottom = Math.random() * 30 + "px";
  balloonField.appendChild(b);
}

/* ---------- GIFT ---------- */
function openGift() {
  const letter = document.getElementById("giftBox");

  if (letter.classList.contains("opened")) return;

  letter.classList.add("opened");

  document.getElementById("giftHint").style.opacity = 0;

  setTimeout(() => {
    document.getElementById("giftMessage").classList.add("show");
    document.getElementById("giftNext").classList.remove("hidden");

    burstConfetti(80);
  }, 1100);
}

/* ---------- PHOTOS ---------- */
const photos = [
  {
    img: "img/br.jpg",
    caption: "Murag kalibangon kay nangulba",
    rot: -4,
    bg: "linear-gradient(135deg,#F0B9C4,#F7E1E8)",
  },
  {
    img: "img/madam.jpg",
    caption: "Madam?...",
    rot: 3,
    bg: "linear-gradient(135deg,#E7CE9C,#F7E1E8)",
  },
  {
    img: "img/uh.jpg",
    caption: "Random pic",
    rot: -2,
    bg: "linear-gradient(135deg,#D88C9A,#F0B9C4)",
  },
  {
    img: "img/uh1.jpg",
    caption: "Another random pic",
    rot: 5,
    bg: "linear-gradient(135deg,#C9A15D,#E7CE9C)",
  },
  {
    img: "img/app.jpg",
    caption: "Mamords na mobile app",
    rot: 5,
    bg: "linear-gradient(135deg,#C9A15D,#E7CE9C)",
  },
  {
    img: "img/iro.jpg",
    caption: "Free pulutan ni??",
    rot: 5,
    bg: "linear-gradient(135deg,#C9A15D,#E7CE9C)",
  },
];
const photoGrid = document.getElementById("photoGrid");

photos.forEach((p) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid";
  fig.style.setProperty("--rot", p.rot + "deg");

  fig.innerHTML = `
    <div class="polaroid-photo">
      <img src="${p.img}" alt="${p.caption}">
    </div>
    <figcaption>${p.caption}</figcaption>
  `;

  fig.querySelector(".polaroid-photo").style.setProperty("--photo-bg", p.bg);

  photoGrid.appendChild(fig);
});

/* ---------- WISHES ---------- */
const wishes = [
  { icon: "🌟", text: "Wishing you happiness, today and always." },
  { icon: "💫", text: "May all your dreams come true." },
  { icon: "🥂", text: "Have an amazing year ahead." },
  { icon: "🎉", text: "Enjoy every second of your special day!" },
  { icon: "🌷", text: "Keep smiling and being your wonderful self." },
  {
    icon: "🌿",
    text: "Take good care of yourself and always remember to put your health first.",
  },
];
const wishGrid = document.getElementById("wishGrid");
wishes.forEach((w) => {
  const c = document.createElement("div");
  c.className = "wish-card";
  c.innerHTML = `<span class="icon">${w.icon}</span><p>${w.text}</p>`;
  wishGrid.appendChild(c);
});

//MUSIC (Web Audio API, no file needed)
let audioCtx = null;
let playing = false;
let noteTimer = null;
let noteSpawner = null;
// simple melody: [frequency in Hz, duration in seconds] — 0 = rest
const melody = [
  [392, 0.35],
  [392, 0.2],
  [440, 0.55],
  [392, 0.55],
  [523.25, 0.55],
  [493.88, 1.0],
  [392, 0.35],
  [392, 0.2],
  [440, 0.55],
  [392, 0.55],
  [587.33, 0.55],
  [523.25, 1.0],
  [392, 0.35],
  [392, 0.2],
  [783.99, 0.55],
  [659.25, 0.55],
  [523.25, 0.55],
  [493.88, 0.55],
  [440, 0.9],
  [698.46, 0.35],
  [698.46, 0.2],
  [659.25, 0.55],
  [523.25, 0.55],
  [587.33, 0.55],
  [523.25, 1.1],
];
let melodyIndex = 0;

function playNote(freq, dur) {
  if (freq === 0) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur + 0.05);
}

function scheduleNext() {
  if (!playing) return;
  const [freq, dur] = melody[melodyIndex % melody.length];
  playNote(freq, dur);
  melodyIndex++;
  noteTimer = setTimeout(scheduleNext, dur * 1000);
}

function spawnNote() {
  const layer = document.getElementById("notesLayer");
  const n = document.createElement("span");
  n.className = "note";
  n.textContent = Math.random() > 0.5 ? "♪" : "♫";
  n.style.left = 30 + Math.random() * 40 + "%";
  n.style.top = 30 + Math.random() * 30 + "%";
  n.style.setProperty("--nx", Math.random() * 60 - 30 + "px");
  layer.appendChild(n);
  setTimeout(() => n.remove(), 2500);
}

function toggleMusic() {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  playing = !playing;
  document.getElementById("musicToggle").innerHTML = playing
    ? "&#10073;&#10073;"
    : "&#9658;";
  document.getElementById("disc").classList.toggle("spinning", playing);
  if (playing) {
    scheduleNext();
    noteSpawner = setInterval(spawnNote, 500);
  } else {
    clearTimeout(noteTimer);
    clearInterval(noteSpawner);
  }
}
function stopMusic() {
  if (playing) toggleMusic();
}

/* ---------- CAKE / CANDLES ---------- */
/* ---------- CAKE / MICROPHONE BLOW DETECTION ---------- */

const candleCount = 5;
const candleRow = document.getElementById("candleRow");

let litCount = candleCount;
let micStream = null;
let audioContext = null;
let analyser = null;
let microphone = null;
let blowDetecting = false;
let blowAnimation = null;

function createCandles() {
  candleRow.innerHTML = "";
  litCount = candleCount;

  for (let i = 0; i < candleCount; i++) {
    const c = document.createElement("div");

    c.className = "candle";

    c.innerHTML = `
      <div class="flame"></div>
      <div class="smoke"></div>
    `;

    candleRow.appendChild(c);
  }
}

createCandles();

/* ---------- START MICROPHONE ---------- */

async function startBlowDetection() {
  if (blowDetecting) return;

  const hint = document.getElementById("cakeHint");
  const micBtn = document.getElementById("micBtn");

  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    audioContext = new (window.AudioContext || window.webkitAudioContext)();

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    analyser = audioContext.createAnalyser();

    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.2;

    microphone = audioContext.createMediaStreamSource(micStream);

    microphone.connect(analyser);

    blowDetecting = true;

    micBtn.textContent = "🎤 Listening...";
    micBtn.disabled = true;

    hint.textContent = "Now blow into your microphone! 💨🎂";

    detectBlow();
  } catch (error) {
    console.error("Microphone error:", error);

    hint.textContent =
      "Microphone access was denied. Please allow microphone access. 🎤";

    micBtn.textContent = "🎤 Try Again";
  }
}

/* ---------- DETECT BLOW ---------- */

function detectBlow() {
  if (!blowDetecting || !analyser) return;

  const bufferLength = analyser.fftSize;
  const dataArray = new Uint8Array(bufferLength);

  analyser.getByteTimeDomainData(dataArray);

  let sum = 0;

  for (let i = 0; i < bufferLength; i++) {
    const value = (dataArray[i] - 128) / 128;
    sum += value * value;
  }

  const volume = Math.sqrt(sum / bufferLength);

  /*
   * Blow threshold.
   *
   * Lower = more sensitive
   * Higher = less sensitive
   */
  const blowThreshold = 0.18;

  if (volume > blowThreshold) {
    blowCandles();

    return;
  }

  blowAnimation = requestAnimationFrame(detectBlow);
}

/* ---------- BLOW OUT ALL CANDLES ---------- */

function blowCandles() {
  if (!blowDetecting) return;

  blowDetecting = false;

  if (blowAnimation) {
    cancelAnimationFrame(blowAnimation);
    blowAnimation = null;
  }

  const candles = document.querySelectorAll(".candle");

  candles.forEach((candle, index) => {
    setTimeout(() => {
      candle.classList.add("out");
    }, index * 120);
  });

  litCount = 0;

  stopMicrophone();

  const hint = document.getElementById("cakeHint");
  const micBtn = document.getElementById("micBtn");

  hint.textContent = "✨ Make a wish! 🎂💖";

  micBtn.classList.add("hidden");

  setTimeout(() => {
    burstConfetti(160);

    document.getElementById("cakeNext").classList.remove("hidden");
  }, 700);
}

/* ---------- STOP MICROPHONE ---------- */

function stopMicrophone() {
  if (micStream) {
    micStream.getTracks().forEach((track) => track.stop());
    micStream = null;
  }

  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }

  analyser = null;
  microphone = null;
}

/* ---------- FINAL SCREEN: floating icons + sparkles ---------- */
const floatWrap = document.getElementById("floatIcons");
const finalIcons = ["🎈", "💖", "✨", "🎊", "🌷", "💫", "🎂"];
function seedFinalIcons() {
  floatWrap.innerHTML = "";
  for (let i = 0; i < 16; i++) {
    const el = document.createElement("span");
    const isSparkle = Math.random() > 0.6;
    if (isSparkle) {
      el.className = "sparkle";
      el.style.left = Math.random() * 100 + "%";
      el.style.top = Math.random() * 100 + "%";
      el.style.animationDelay = Math.random() * 1.6 + "s";
    } else {
      el.className = "fi";
      el.textContent =
        finalIcons[Math.floor(Math.random() * finalIcons.length)];
      el.style.left = Math.random() * 100 + "%";
      el.style.bottom = "-40px";
      el.style.animationDuration = 5 + Math.random() * 5 + "s";
      el.style.animationDelay = Math.random() * 4 + "s";
    }
    floatWrap.appendChild(el);
  }
}

/* ---------- FIREWORKS ---------- */
const fwCanvas = document.getElementById("fireworks-canvas");
const fwCtx = fwCanvas.getContext("2d");
let fwParticles = [];
let fwRunning = false;
let fwInterval = null;

function resizeCanvases() {
  [fwCanvas, document.getElementById("confetti-canvas")].forEach((cv) => {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
  });
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

function launchFirework() {
  const x = Math.random() * fwCanvas.width;
  const y = Math.random() * fwCanvas.height * 0.5 + 40;
  const colors = ["#D88C9A", "#C9A15D", "#6B1E3C", "#F0B9C4", "#FFD98E"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 34;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.6 + Math.random() * 2.2;
    fwParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 60 + Math.random() * 20,
      color,
    });
  }
}

function fwLoop() {
  if (!fwRunning) return;
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03;
    p.life--;
    fwCtx.globalAlpha = Math.max(p.life / 80, 0);
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
    fwCtx.fill();
  });
  fwCtx.globalAlpha = 1;
  fwParticles = fwParticles.filter((p) => p.life > 0);
  requestAnimationFrame(fwLoop);
}

function startFireworks() {
  seedFinalIcons();
  fwRunning = true;
  fwLoop();
  launchFirework();
  fwInterval = setInterval(launchFirework, 900);
}
function stopFireworks() {
  fwRunning = false;
  clearInterval(fwInterval);
  fwParticles = [];
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
}

/* ---------- CONFETTI BURST (gift open / candles / etc) ---------- */
const cfCanvas = document.getElementById("confetti-canvas");
const cfCtx = cfCanvas.getContext("2d");
let cfParticles = [];
let cfRunning = false;

function burstConfetti(count) {
  const colors = ["#D88C9A", "#C9A15D", "#6B1E3C", "#F0B9C4", "#FFF8F2"];
  for (let i = 0; i < count; i++) {
    cfParticles.push({
      x: Math.random() * cfCanvas.width,
      y: -20 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 3,
      size: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      life: 140 + Math.random() * 60,
    });
  }
  if (!cfRunning) {
    cfRunning = true;
    cfLoop();
  }
}

function cfLoop() {
  cfCtx.clearRect(0, 0, cfCanvas.width, cfCanvas.height);
  cfParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.02;
    p.rot += p.vr;
    p.life--;
    cfCtx.save();
    cfCtx.translate(p.x, p.y);
    cfCtx.rotate((p.rot * Math.PI) / 180);
    cfCtx.globalAlpha = Math.max(p.life / 200, 0);
    cfCtx.fillStyle = p.color;
    cfCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    cfCtx.restore();
  });
  cfParticles = cfParticles.filter(
    (p) => p.life > 0 && p.y < cfCanvas.height + 40,
  );
  if (cfParticles.length) {
    requestAnimationFrame(cfLoop);
  } else {
    cfRunning = false;
    cfCtx.clearRect(0, 0, cfCanvas.width, cfCanvas.height);
  }
}
/* =========================================================
   PRELOADER
   ========================================================= */

const preloader = document.getElementById("preloader");

const PRELOADER_START = performance.now();
const MIN_LOADING_TIME = 4000; // 4 seconds

function finishPreloader() {
  if (!preloader) return;

  const elapsed = performance.now() - PRELOADER_START;
  const remaining = Math.max(0, MIN_LOADING_TIME - elapsed);

  setTimeout(() => {
    preloader.classList.add("loaded");

    setTimeout(() => {
      preloader.remove();
    }, 1000);
  }, remaining);
}

/* Wait for all important page assets */
if (document.readyState === "complete") {
  finishPreloader();
} else {
  window.addEventListener("load", finishPreloader, {
    once: true,
  });
}
