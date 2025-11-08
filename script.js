let count = 0;
const coinCount = document.getElementById("coinCount");
const coinBtn = document.getElementById("coinBtn");
const resetBtn = document.getElementById("resetBtn");

coinBtn.addEventListener("click", () => {
  count++;
  coinCount.textContent = count;

  // Kichik animatsiya effekti
  coinBtn.style.transform = "scale(0.9)";
  setTimeout(() => {
    coinBtn.style.transform = "scale(1)";
  }, 100);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  coinCount.textContent = count;
});
