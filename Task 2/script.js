let time = 0;
let running = false;
let interval;

function update() {
  time += 10;

  let ms = time % 1000;
  let sec = Math.floor(time / 1000) % 60;
  let min = Math.floor(time / 60000);

  document.getElementById("display").innerText =
    `${pad(min)}:${pad(sec)}:${pad(ms,3)}`;
}

function start() {
  if (!running) {
    interval = setInterval(update, 10);
    running = true;
  }
}

function pause() {
  clearInterval(interval);
  running = false;
}

function reset() {
  clearInterval(interval);
  time = 0;
  running = false;
  document.getElementById("display").innerText = "00:00:00:000";
}

function pad(num, size=2) {
  return num.toString().padStart(size, "0");
}