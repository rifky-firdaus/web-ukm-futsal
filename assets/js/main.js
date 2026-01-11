// COUNTDOWN
const countDownDate = new Date("2025-07-01T08:00:00").getTime(); // bisa diganti manual
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

setInterval(() => {
    const now = new Date().getTime();
    const diff = countDownDate - now;
    if (diff <= 0) return;

    daysEl.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    hoursEl.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    minutesEl.textContent = Math.floor((diff / (1000 * 60)) % 60);
    secondsEl.textContent = Math.floor((diff / 1000) % 60);
}, 1000);

// SCROLL ANIMATION
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Fake Loading on Form Submit
document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', function(e) {
      let btn = this.querySelector('button');
      btn.innerHTML = 'Mengirim...';
      btn.style.opacity = "0.7";
      setTimeout(() => {
        btn.innerHTML = 'Terkirim ✅';
        btn.style.background = "#28a745";
      }, 1500);
    });
  });
  
  // === CLICK SOUND EFFECT ===
const clickSound = new Audio("https://cdn.pixabay.com/download/audio/2023/01/24/audio_6b4a1b56df.mp3");

document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
  });
});

// Reveal animation saat scroll
window.addEventListener("scroll", reveal);

function reveal() {
  const reveals = document.querySelectorAll(".reveal, .news-card");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const revealTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 100;
    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add("active", "reveal-active");
    }
  }
}
