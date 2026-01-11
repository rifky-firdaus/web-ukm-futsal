// countdown.js
function startCountdown(eventDate) {
    const countDownDate = new Date(eventDate).getTime();
    const countdown = setInterval(() => {
      const now = new Date().getTime();
      const distance = countDownDate - now;
  
      if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown").innerHTML = "<span>Event telah dimulai!</span>";
        return;
      }
  
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
      document.getElementById("days").textContent = days.toString().padStart(2, "0");
      document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
      document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
      document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
    }, 1000);
  }
  
  // Jalankan countdown jika ada variabel eventDate
  if (typeof eventDate !== "undefined") {
    startCountdown(eventDate);
  }
  