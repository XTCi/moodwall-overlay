const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const intensityInput = document.getElementById("intensity");
const levelLabel = document.getElementById("level");
const beatLabel = document.getElementById("beat");

const state = {
  running: true,
  intensity: Number(intensityInput.value) / 100,
  level: 0,
  beat: false,
  width: 0,
  height: 0,
  particles: [],
};

let audioContext = null;
let analyser = null;
let dataArray = null;
let rafId = null;

function resize() {
  const dpr = window.devicePixelRatio || 1;
  state.width = Math.floor(window.innerWidth * dpr);
  state.height = Math.floor(window.innerHeight * dpr);
  canvas.width = state.width;
  canvas.height = state.height;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnParticle(force = 1) {
  const x = Math.random() * window.innerWidth;
  state.particles.push({
    x,
    y: window.innerHeight + 20,
    vx: (Math.random() - 0.5) * 0.45 * force,
    vy: -(0.8 + Math.random() * 1.9) * force,
    r: 1 + Math.random() * 3,
    life: 1,
    hue: 185 + Math.random() * 55,
  });
}

function updateAudio() {
  if (!analyser || !dataArray) return;
  analyser.getByteFrequencyData(dataArray);

  let sum = 0;
  let bass = 0;
  const bassLimit = Math.max(4, Math.floor(dataArray.length * 0.08));
  for (let i = 0; i < dataArray.length; i++) {
    const value = dataArray[i] / 255;
    sum += value;
    if (i < bassLimit) bass += value;
  }

  const nextLevel = sum / dataArray.length;
  const nextBeat = bass / bassLimit > 0.42 && nextLevel > 0.08;
  state.level = state.level * 0.82 + nextLevel * 0.18;
  state.beat = nextBeat;
  levelLabel.textContent = state.level.toFixed(2);
  beatLabel.textContent = state.beat ? "on" : "off";

  const density = Math.max(0.15, state.level * 3.2 * state.intensity);
  if (Math.random() < density) {
    spawnParticle(state.beat ? 1.8 : 1);
  }
}

function drawBackground(time) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  const pulse = state.level * state.intensity;
  const glow = 0.12 + pulse * 0.58;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, `rgba(7, 10, 22, ${0.28 + glow * 0.08})`);
  bg.addColorStop(0.5, `rgba(12, 18, 32, ${0.14 + glow * 0.12})`);
  bg.addColorStop(1, `rgba(4, 5, 12, ${0.34 + glow * 0.1})`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const centerX = w * 0.5 + Math.sin(time * 0.0005) * 24 * pulse;
  const centerY = h * 0.52 + Math.cos(time * 0.0004) * 18 * pulse;
  const radius = Math.min(w, h) * (0.18 + pulse * 0.25);
  const orb = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, radius);
  orb.addColorStop(0, `rgba(145, 224, 255, ${0.18 + glow * 0.28})`);
  orb.addColorStop(0.45, `rgba(147, 119, 255, ${0.06 + glow * 0.1})`);
  orb.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, w, h);

  const edgeStrength = 12 + pulse * 28;
  const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.min(w, h) * 0.75);
  edge.addColorStop(0.72, "rgba(0, 0, 0, 0)");
  edge.addColorStop(1, `rgba(7, 10, 16, ${0.14 + edgeStrength / 100})`);
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, w, h);
}

function drawRipples(time) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const pulse = state.level * state.intensity;
  const count = state.beat ? 3 : 1;

  for (let i = 0; i < count; i++) {
    const phase = (time * 0.001 + i * 0.2) % 1;
    const radius = (Math.min(w, h) * (0.08 + phase * 0.35 + pulse * 0.2));
    const alpha = (1 - phase) * (0.22 + pulse * 0.25);
    ctx.beginPath();
    ctx.strokeStyle = `rgba(139, 233, 253, ${alpha})`;
    ctx.lineWidth = 2 + pulse * 5;
    ctx.arc(w * 0.5, h * 0.55, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawParticles() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  state.particles = state.particles.filter((particle) => particle.life > 0 && particle.y > -30);
  for (const particle of state.particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life -= 0.008 + state.intensity * 0.01;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${particle.hue}, 100%, 74%, ${particle.life * 0.8})`;
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function tick(time) {
  if (!state.running) return;
  updateAudio();
  drawBackground(time);
  drawRipples(time);
  drawParticles();
  rafId = requestAnimationFrame(tick);
}

async function enableMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const source = audioContext.createMediaStreamSource(stream);
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 512;
  dataArray = new Uint8Array(analyser.frequencyBinCount);
  source.connect(analyser);

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  if (!rafId) {
    rafId = requestAnimationFrame(tick);
  }
}

startBtn.addEventListener("click", () => {
  enableMic().catch((error) => {
    console.error(error);
    alert("Microphone access is required to drive the overlay.");
  });
});

pauseBtn.addEventListener("click", () => {
  state.running = !state.running;
  pauseBtn.textContent = state.running ? "Pause" : "Resume";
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

window.addEventListener("resize", resize);
resize();
drawBackground(0);
