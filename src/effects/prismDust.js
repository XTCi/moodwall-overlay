export function updatePrismDust(sceneState, frame) {
  const { width, height, metrics, intensity, palette } = frame;
  const target = Math.floor(70 + metrics.highs * intensity * 210 + metrics.level * 80);
  while (sceneState.dust.length < target) {
    sceneState.dust.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.8 + Math.random() * 3.8,
      life: 0.3 + Math.random() * 0.7,
      color: palette.colors[Math.floor(Math.random() * palette.colors.length)],
      phase: Math.random() * Math.PI * 2,
    });
  }
  if (sceneState.dust.length > target) {
    sceneState.dust.splice(0, sceneState.dust.length - target);
  }

  for (const dot of sceneState.dust) {
    const speed = 0.35 + metrics.highs * 3.4 + metrics.level * 1.2;
    dot.x += speed * (0.7 + Math.sin(dot.phase) * 0.35);
    dot.y -= speed * (0.26 + Math.cos(dot.phase) * 0.24);
    dot.phase += 0.012 + metrics.mids * 0.035;
    dot.life = 0.34 + Math.sin(dot.phase) * 0.18 + metrics.highs * 0.48;
    if (dot.x > width + 30 || dot.y < -30) {
      dot.x = -20;
      dot.y = Math.random() * height;
    }
  }
}

export function drawPrismDust(ctx, sceneState, frame) {
  const { metrics, intensity } = frame;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const dot of sceneState.dust) {
    const alpha = Math.max(0.04, Math.min(0.85, dot.life * (0.28 + metrics.highs * intensity)));
    ctx.fillStyle = hexToRgba(dot.color, alpha);
    ctx.beginPath();
    ctx.ellipse(dot.x, dot.y, dot.size * (1 + metrics.highs), dot.size * 0.45, -0.45, 0, Math.PI * 2);
    ctx.fill();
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
