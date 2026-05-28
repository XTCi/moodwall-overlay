export function analyzeFrequencyBands(frequencyData) {
  const size = frequencyData.length || 1;
  const bassEnd = Math.max(4, Math.floor(size * 0.11));
  const midEnd = Math.max(bassEnd + 1, Math.floor(size * 0.55));

  const bass = average(frequencyData, 0, bassEnd);
  const mids = average(frequencyData, bassEnd, midEnd);
  const highs = average(frequencyData, midEnd, size);
  const level = (bass * 0.38) + (mids * 0.34) + (highs * 0.28);
  const energy = bass + mids + highs || 1;

  return {
    bass,
    mids,
    highs,
    level,
    bassRatio: bass / energy,
    midRatio: mids / energy,
    highRatio: highs / energy,
  };
}

export function chooseVisualMood(bands) {
  if (bands.bass > 0.58 && bands.bassRatio > 0.45) return "pulse";
  if (bands.highs > 0.58 && bands.highRatio > 0.42) return "spark";
  if (bands.mids > 0.55 && bands.midRatio > 0.42) return "silk";
  return "flow";
}

export function smoothMetrics(previous, next, amount = 0.16) {
  return {
    bass: lerp(previous.bass, next.bass, amount),
    mids: lerp(previous.mids, next.mids, amount),
    highs: lerp(previous.highs, next.highs, amount),
    level: lerp(previous.level, next.level, amount),
    bassRatio: lerp(previous.bassRatio, next.bassRatio, amount),
    midRatio: lerp(previous.midRatio, next.midRatio, amount),
    highRatio: lerp(previous.highRatio, next.highRatio, amount),
  };
}

function average(values, start, end) {
  let sum = 0;
  const safeEnd = Math.max(start + 1, end);
  for (let i = start; i < safeEnd; i += 1) {
    sum += (values[i] || 0) / 255;
  }
  return sum / (safeEnd - start);
}

function lerp(from, to, amount) {
  return from + (to - from) * amount;
}
