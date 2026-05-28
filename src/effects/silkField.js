export function drawSilkField(ctx, frame) {
  const { width, height, time, metrics, intensity, palette } = frame;
  const pulse = metrics.mids * intensity;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = `blur(${10 + pulse * 18}px)`;

  for (let i = 0; i < 5; i += 1) {
    const color = palette.colors[(i + 1) % palette.colors.length];
    const y = height * (0.18 + i * 0.16) + Math.sin(time * 0.0007 + i) * height * 0.06;
    const gradient = ctx.createLinearGradient(0, y - 80, width, y + 80);
    gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradient.addColorStop(0.28, hexToRgba(color, 0.05 + pulse * 0.18));
    gradient.addColorStop(0.62, hexToRgba(palette.colors[(i + 3) % palette.colors.length], 0.04 + metrics.level * 0.12));
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 28 + pulse * 80;
    ctx.beginPath();
    ctx.moveTo(-80, y);
    for (let x = -80; x < width + 120; x += width / 7) {
      const warp = Math.cos(x * 0.004 + time * 0.001 + i) * height * (0.04 + pulse * 0.04);
      ctx.bezierCurveTo(x + width * 0.05, y + warp, x + width * 0.11, y - warp, x + width * 0.18, y + warp * 0.3);
    }
    ctx.stroke();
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
