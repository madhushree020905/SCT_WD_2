let startTime = 0;
let updatedTime = 0;
let difference = 0;
let tInterval;
let running = false;
let lapCount = 1;
let lapTimes = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const laps = document.getElementById('laps');
const highestLap = document.getElementById('highestLap');
const lowestLap = document.getElementById('lowestLap');

// Start
startBtn.addEventListener('click', () => {
  if (!running) {
    startTime = new Date().getTime() - difference;
    tInterval = setInterval(updateTime, 10);
    running = true;
  }
});

// Pause
pauseBtn.addEventListener('click', () => {
  if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
  }
});

// Reset
resetBtn.addEventListener('click', () => {
  clearInterval(tInterval);
  running = false;
  display.innerHTML = "00:00:00";
  difference = 0;
  lapCount = 1;
  laps.innerHTML = "";
  lapTimes = [];
  highestLap.textContent = "Highest Lap: --";
  lowestLap.textContent = "Lowest Lap: --";
});

// Lap
lapBtn.addEventListener('click', () => {
  if (running) {
    const lapTime = display.innerHTML;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapCount}: ${lapTime}`;
    laps.prepend(li);

    let parts = lapTime.split(':');
    let ms = parseInt(parts[0]) * 60000 + parseInt(parts[1]) * 1000 + parseInt(parts[2]) * 10;
    lapTimes.push(ms);

    const maxLap = Math.max(...lapTimes);
    const minLap = Math.min(...lapTimes);

    highestLap.textContent = `Highest Lap: ${formatTime(maxLap)}`;
    lowestLap.textContent = `Lowest Lap: ${formatTime(minLap)}`;

    lapCount++;
  }
});

function updateTime() {
  updatedTime = new Date().getTime() - startTime;
  display.innerHTML = formatTime(updatedTime);
}

function formatTime(ms) {
  let centiseconds = Math.floor((ms % 1000) / 10);
  let seconds = Math.floor((ms / 1000) % 60);
  let minutes = Math.floor((ms / (1000 * 60)) % 60);

  return (
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + ":" +
    (centiseconds < 10 ? "0" + centiseconds : centiseconds)
  );
}
