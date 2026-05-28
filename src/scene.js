import { chooseVisualMood, smoothMetrics } from "./audioProfile.js";
import { resolvePalette } from "./palettes.js";
import { drawAurora } from "./effects/aurora.js";
import { updateBeatSweeps, drawBeatSweeps } from "./effects/beatSweep.js";
import { updatePrismDust, drawPrismDust } from "./effects/prismDust.js";
import { drawSilkField } from "./effects/silkField.js";

const emptyMetrics = {
  bass: 0,
  mids: 0,
  highs: 0,
  level: 0,
  bassRatio: 0.33,
  midRatio: 0.33,
  highRatio: 0.33,
};

export function createScene(canvas) {
  const ctx = canvas.getContext("2d");
  const sceneState = {
    width: 0,
    height: 0,
    metrics: { ...emptyMetrics },
    previousMetrics: { ...emptyMetrics },
    mood: "flow",
    moodHold: 0,
    dust: [],
    sweeps: [],
  };

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    sceneState.width = window.innerWidth;
    sceneState.height = window.innerHeight;
    canvas.width = Math.floor(sceneState.width * dpr);
    canvas.height = Math.floor(sceneState.height * dpr);
    canvas.style.width = `${sceneState.width}px`;
    canvas.style.height = `${sceneState.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function render({ time, metrics, intensity, mode }) {
    sceneState.previousMetrics = sceneState.metrics;
    sceneState.metrics = smoothMetrics(sceneState.metrics, metrics || emptyMetrics, 0.18);
    const nextMood = mode === "auto" ? chooseVisualMood(sceneState.metrics) : mode;
    if (nextMood !== sceneState.mood && sceneState.moodHold <= 0) {
      sceneState.mood = nextMood;
      sceneState.moodHold = 36;
    } else {
      sceneState.moodHold -= 1;
    }

    const palette = resolvePalette(sceneState.mood);
    const frame = {
      width: sceneState.width,
      height: sceneState.height,
      time,
      metrics: sceneState.metrics,
      previousMetrics: sceneState.previousMetrics,
      intensity,
      palette,
      moodBlend: sceneState.moodHold / 36,
    };

    clear(ctx, frame);
    drawAurora(ctx, frame);
    if (sceneState.mood === "silk") drawSilkField(ctx, frame);
    updateBeatSweeps(sceneState, frame);
    drawBeatSweeps(ctx, sceneState, frame);
    updatePrismDust(sceneState, frame);
    drawPrismDust(ctx, sceneState, frame);
    drawGlassNoise(ctx, frame);

    return { mood: sceneState.mood, paletteName: palette.name };
  }

  resize();
  return { resize, render };
}

function clear(ctx, frame) {
  const { width, height, metrics, intensity, palette } = frame;
  const glow = metrics.level * intensity;
  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, palette.shadow);
  gradient.addColorStop(0.42, `rgba(6, 12, 18, ${0.08 + glow * 0.16})`);
  gradient.addColorStop(1, `rgba(4, 5, 10, ${0.18 + glow * 0.12})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function drawGlassNoise(ctx, frame) {
  const { width, height, time, metrics, intensity } = frame;
  ctx.save();
  ctx.globalAlpha = 0.08 + metrics.highs * intensity * 0.12;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i += 1) {
    const x = ((time * 0.018) + i * width * 0.11) % (width + 140) - 70;
    ctx.beginPath();
    ctx.moveTo(x, height + 40);
    ctx.lineTo(x + height * 0.42, -40);
    ctx.stroke();
  }
  ctx.restore();
}
