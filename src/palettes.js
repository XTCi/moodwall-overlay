export const palettes = {
  flow: {
    name: "极光漂移",
    colors: ["#57f5c6", "#5cc8ff", "#ff7ab6", "#ffd166"],
    shadow: "rgba(5, 8, 18, 0.32)",
  },
  pulse: {
    name: "霓虹切片",
    colors: ["#ff4d8d", "#ffd166", "#5cc8ff", "#73ffb9"],
    shadow: "rgba(10, 4, 12, 0.36)",
  },
  spark: {
    name: "棱镜星尘",
    colors: ["#ffffff", "#57f5c6", "#ff9fd2", "#ffe68a"],
    shadow: "rgba(3, 7, 12, 0.28)",
  },
  silk: {
    name: "流沙丝绸",
    colors: ["#ffc857", "#ff7ab6", "#a3ffde", "#8f7cff"],
    shadow: "rgba(18, 10, 3, 0.26)",
  },
};

export function resolvePalette(mood) {
  return palettes[mood] || palettes.flow;
}
