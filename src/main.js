import { analyzeFrequencyBands } from "./audioProfile.js";
import { createScene } from "./scene.js";

const canvas = document.getElementById("scene");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const intensityInput = document.getElementById("intensity");
const modeSelect = document.getElementById("mode");
const levelLabel = document.getElementById("level");
const moodLabel = document.getElementById("mood");

const scene = createScene(canvas);
const state = {
  running: true,
  intensity: Number(intensityInput.value) / 100,
  mode: modeSelect.value,
  metrics: null,
};

let analyser = null;
let dataArray = null;
let rafId = null;

function updateAudio() {
  if (!analyser || !dataArray) return;
  analyser.getByteFrequencyData(dataArray);
  state.metrics = analyzeFrequencyBands(dataArray);
  levelLabel.textContent = state.metrics.level.toFixed(2);
}

function tick(time) {
  if (!state.running) return;
  updateAudio();
  const result = scene.render({
    time,
    metrics: state.metrics,
    intensity: state.intensity,
    mode: state.mode,
  });
  moodLabel.textContent = result.paletteName;
  rafId = requestAnimationFrame(tick);
}

async function enableMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const source = audioContext.createMediaStreamSource(stream);
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 512;
  analyser.smoothingTimeConstant = 0.72;
  dataArray = new Uint8Array(analyser.frequencyBinCount);
  source.connect(analyser);

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  startBtn.textContent = "已启用麦克风";
  if (!rafId) rafId = requestAnimationFrame(tick);
}

startBtn.addEventListener("click", () => {
  enableMic().catch((error) => {
    console.error(error);
    alert("需要允许麦克风权限，MoodWall 才能根据声音变化。");
  });
});

pauseBtn.addEventListener("click", () => {
  state.running = !state.running;
  pauseBtn.textContent = state.running ? "暂停" : "继续";
  if (state.running) {
    rafId = requestAnimationFrame(tick);
  } else if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
});

intensityInput.addEventListener("input", (event) => {
  state.intensity = Number(event.target.value) / 100;
});

modeSelect.addEventListener("change", (event) => {
  state.mode = event.target.value;
});

window.addEventListener("resize", scene.resize);
scene.render({ time: 0, metrics: null, intensity: state.intensity, mode: state.mode });
