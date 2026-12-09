document.addEventListener("DOMContentLoaded", () => {
  const countdown = document.getElementById("countdown");
  if (!countdown) return;

  const targetTime = Date.parse(countdown.dataset.target);
  if (Number.isNaN(targetTime)) {
    throw new Error("The system launch countdown has an invalid target date.");
  }

  const days = document.getElementById("c-d");
  const hours = document.getElementById("c-h");
  const minutes = document.getElementById("c-m");
  const seconds = document.getElementById("c-s");
  const title = countdown.querySelector(".launch-title");

  function updateCountdown() {
    const remainingSeconds = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));

    days.textContent = String(Math.floor(remainingSeconds / 86400)).padStart(2, "0");
    hours.textContent = String(Math.floor((remainingSeconds % 86400) / 3600)).padStart(2, "0");
    minutes.textContent = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
    seconds.textContent = String(remainingSeconds % 60).padStart(2, "0");

    if (remainingSeconds === 0) {
      title.textContent = "System launch is live";
      clearInterval(timer);
    }
  }

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown();
});
