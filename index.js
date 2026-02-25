let count = 0;

const countEl = document.getElementById("count-el");
const saveEl = document.getElementById("save-el");

const incrementBtn = document.getElementById("increment-btn");
const saveBtn = document.getElementById("save-btn");
const resetBtn = document.getElementById("reset-btn");

incrementBtn.addEventListener("click", function () {
  count += 1;
  countEl.textContent = count;
});

saveBtn.addEventListener("click", function () {
  // Add current count to the entries line
  saveEl.textContent += count + " - ";
  // Reset counter after saving
  count = 0;
  countEl.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  countEl.textContent = count;
  saveEl.textContent = "Previous entries: ";
});