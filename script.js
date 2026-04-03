const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const startEl = document.querySelector(".start-btn");
const pauseEl = document.querySelector(".pause-btn");
const resetEl = document.querySelector(".reset-btn");
const inputEl = document.getElementById("target-date");
const statusEl = document.getElementById("status-msg");

let intervalId = null;
let isRunning = false;

function startTimer() {
  if (!inputEl.value) {
    alert("Fill it out properly first. 😑");
    return;
  }

  const parsedTime = new Date(inputEl.value).getTime();
  if (parsedTime <= Date.now()) {
    alert("Don't pick a date in the past, you're not a time traveler! 🗿");
    return;
  }

  localStorage.setItem("targetDate", inputEl.value);

  if (!isRunning) {
    isRunning = true;
    intervalId = setInterval(updateTimer, 1000);
  }
}

function pauseBtn() {
  if (isRunning) {
    clearInterval(intervalId);
    isRunning = false;
  }
}

function resetBtn() {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
  inputEl.value = "";

  daysEl.textContent = "00";
  hoursEl.textContent = "00";
  minutesEl.textContent = "00";
  secondsEl.textContent = "00";

  localStorage.removeItem("targetDate");
}

function updateTimer() {
  const now = Date.now();
  const target = new Date(inputEl.value).getTime();
  const diff = target - now;

  if (diff <= 0) {
    clearInterval(intervalId);
    isRunning = false;
    statusEl.textContent = "Time's up! 🎉";
    return;
  }
  let d = Math.floor(diff / (1000 * 60 * 60 * 24));
  let h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let s = Math.floor((diff % (1000 * 60)) / 1000);

  daysEl.textContent = String(d).padStart(2, "0");
  hoursEl.textContent = String(h).padStart(2, "0");
  minutesEl.textContent = String(m).padStart(2, "0");
  secondsEl.textContent = String(s).padStart(2, "0");
}

const savedDate = localStorage.getItem("targetDate");
if (savedDate) {
    const parsedTime = new Date(savedDate).getTime();
    if (parsedTime > Date.now()){
        inputEl.value = savedDate;
        startTimer();
    } else {
        localStorage.removeItem("targetDate");
    }
}
