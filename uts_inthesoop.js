function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", { hour12: false });
  clock.innerHTML = `${time} <span class="loc">Jakarta, Indonesia</span>`;
}
setInterval(updateClock, 1000);
updateClock();

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "light_mode";
    } else {
      toggleBtn.textContent = "dark_mode";
    }
  });
});