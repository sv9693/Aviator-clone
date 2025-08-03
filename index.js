let multiplier = 1.0, crashPoint=0;
let interval, planePos=0;
const multiplierText = document.getElementById("multiplier");
const plane = document.getElementById("plane");
const startBtn = document.getElementById("startBtn");
const cashOutBtn = document.getElementById("cashOutBtn");
const resultText = document.getElementById("result");

function startGame() {
  multiplier = 1.0;
  crashPoint = parseFloat((Math.random()*5+1.5).toFixed(2));
  planePos = 0;
  plane.style.left = "0px";
  resultText.textContent = "";

  startBtn.disabled = true;
  cashOutBtn.disabled = false;

  flySound.currentTime = 0;
  flySound.play();

  interval = setInterval(() => {
    multiplier = +(multiplier + 0.01).toFixed(2);
    multiplierText.textContent = multiplier.toFixed(2) + "x";
    planePos += 5;
    plane.style.left = planePos + "px";

    if (multiplier >= crashPoint) crash();
  }, 50);
}

function crash() {
  clearInterval(interval);
  flySound.pause();
  crashSound.currentTime = 0;
  crashSound.play();

  cashOutBtn.disabled = true;
  startBtn.disabled = false;

  resultText.textContent = `💥 Crashed at ${multiplier.toFixed(2)}x – You lost!`;
}

function cashOut() {
  if (interval == null) return;
  clearInterval(interval);
  flySound.pause();
  cashOutSound.currentTime = 0;
  cashOutSound.play();

  cashOutBtn.disabled = true;
  startBtn.disabled = false;

  resultText.textContent = `✅ You cashed out at ${multiplier.toFixed(2)}x`;
}
