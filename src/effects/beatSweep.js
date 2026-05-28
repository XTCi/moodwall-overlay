export function updateBeatSweeps(sceneState, frame) {
  const { metrics, previousMetrics, width, height, palette, time } = frame;
  const bassJump = metrics.bass - previousMetrics.bass;
  if (bassJump > 0.13 && metrics.bass > 0.35) {
    sceneState.sweeps.push({
      x: -width * 0.25,
      y: Math.random() * height * 0.8,
      angle: -0.32 + Math.random() * 0.72,
      speed: width * (0.004 + metrics.bass * 0.012),
      life: 1,
      width: 90 + Math.random() * 180,
      color: palette.colors[Math.floor(time + sceneState.sweeps.length) % palette.colors.length],
    });
  }

  sceneState.sweeps = sceneState.sweeps.filter((sweep) => sweep.life > 0 && sweep.x < width * 1.35);
  for (const sweep of sceneState.sweeps) {
    sweep.x += sweep.speed;
    sweep.y += Math.sin(sweep.x * 0.01) * 1.2;
    sweep.life -= 0.018;
  }
}

export function drawBeatSweeps(ctx, sceneState, frame) {
  const { height, metrics, intensity } = frame;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const sweep of sceneState.sweeps) {
    ctx.save();
    ctx.translate(sweep.x, sweep.y);
    ctx.rotate(sweep.angle);
    const gradient = ctx.createLinearGradient(-sweep.width, 0, sweep.width, 0);
    gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradient.addColorStop(0.42, hexToRgba(sweep.color, sweep.life * (0.08 + metrics.bass * intensity * 0.62)));
    gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.38)");
    gradient.addColorStop(0.58, hexToRgba(sweep.color, sweep.life * (0.08 + metrics.bass * intensity * 0.56)));
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.filter = `blur(${12 + metrics.bass * 18}px)`;
    ctx.fillRect(-sweep.width, -height, sweep.width * 2, height * 2);
    ctx.restore();
  }
  ctx.restore();
}

function hexToRgba(hex, alpha) {
  const value = hex.replace("#", "");
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
