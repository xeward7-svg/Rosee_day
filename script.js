/* 💬 Typing */
const text = `Heyyoo babyy mele 🥺🎀
Solly 😘 me abhi study study kal laha hu bacha mele 🥺
Time se khana khate hona aur paani bhi pite hona 🥺💖
I love you sooo much mela bacha 🥺🥰
Will you accept this rose my love? 🌹`;

let i = 0;
const typing = document.getElementById("typing");

function typeText() {
  if (i < text.length) {
    typing.innerHTML = text.slice(0, i + 1) + '<span class="cursor">|</span>';
    i++;
    setTimeout(typeText, 35);
  }
}
typeText();

/* 🎵 Music */
function playMusic() {
  document.getElementById("music").play();
}

/* 🌙 Auto dark mode */
const hour = new Date().getHours();
if (hour >= 19 || hour <= 6) document.body.classList.add("dark");
function toggleMode() {
  document.body.classList.toggle("dark");
}

/* ❤️ YES click */
function yesClicked() {
  playMusic();
  launchRoses();
  heartConfetti();
  vibrate();

  // Her name pulses
  document.getElementById("herName").classList.add("pulse-name");

  // Signature fades in
  document.getElementById("signature").classList.add("show");
}

/* 🙈 NO click */
function noClicked() {
  alert("Awww 🥺 please think again babyy 💖");
}

/* 🌹 Rose glow */
function roseGlow() {
  const rose = document.querySelector(".rose");
  rose.classList.add("glow");
  setTimeout(() => rose.classList.remove("glow"), 600);
}

/* 📳 Vibration */
function vibrate() {
  if (navigator.vibrate) navigator.vibrate(60);
}

/* 🌹 Roses */
function launchRoses() {
  const container = document.querySelector(".roses");
  for (let i = 0; i < 25; i++) {
    const rose = document.createElement("span");
    rose.innerHTML = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (3 + Math.random() * 4) + "s";
    container.appendChild(rose);
    setTimeout(() => rose.remove(), 7000);
  }
}

/* 💕 Floating hearts */
const heartBox = document.querySelector(".hearts");
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = "8s";
  heartBox.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 1200);

/* 💖 Confetti hearts */
function heartConfetti() {
  const box = document.querySelector(".confetti");
  for (let i = 0; i < 30; i++) {
    const h = document.createElement("span");
    h.innerHTML = "💖";
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = (2 + Math.random() * 2) + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 4000);
  }
}

/* 💘 Countdown */
const timer = document.getElementById("timer");
const valentines = new Date("February 14, 2026 00:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = valentines - now;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  timer.innerHTML = `${d}d ${h}h ${m}m`;
}, 1000);