export function drawAurora(ctx, frame) {
  const { width, height, time, metrics, intensity, palette, moodBlend } = frame;
  const pulse = metrics.level * intensity;
  ctx.save();
  ctx.globalCompositeOperation = "screen";

  for (let i = 0; i < 7; i += 1) {
    const colorA = palette.colors[i % palette.colors.length];
    const colorB = palette.colors[(i + 2) % palette.colors.length];
    const drift = time * (0.00008 + i * 0.000018);
    const offset = Math.sin(drift * 4 + i) * width * 0.18;
    const y = height * (0.1 + i * 0.13) + Math.cos(drift * 3.5 + i * 0.8) * height * 0.09;
    const thickness = height * (0.08 + metrics.mids * 0.09 + pulse * 0.08);

    const gradient = ctx.createLinearGradient(-width * 0.1, y, width * 1.1, y + height * 0.2);
    gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradient.addColorStop(0.24, hexToRgba(colorA, 0.06 + pulse * 0.22 + moodBlend * 0.08));
    gradient.addColorStop(0.58, hexToRgba(colorB, 0.05 + metrics.highs * 0.18));
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(-width * 0.2, y + offset * 0.12);
    for (let x = -width * 0.2; x <= width * 1.2; x += width / 8) {
      const wave = Math.sin(x * 0.006 + drift * 18 + i) * thickness;
      ctx.quadraticCurveTo(x + width * 0.07, y + wave, x + width * 0.13, y + wave * 0.45);
    }
    ctx.lineTo(width * 1.2, y + thickness * 1.3);
    ctx.lineTo(-width * 0.2, y + thickness * 1.1);
    ctx.closePath();
    ctx.filter = `blur(${18 + pulse * 24}px)`;
    ctx.fill();
    ctx.filter = "none";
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
