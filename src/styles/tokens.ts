export const tokens = {
  colors: {
    graphite: "#0B0E14",
    graphiteElevated: "#121722",
    graphitePanel: "#171D2B",
    ink: "#07090E",
    paper: "#F5F1E8",
    paperMuted: "#E7E0D0",
    cyan: "#00E5FF",
    orange: "#FF6B1A",
    lime: "#C6FF3D",
    magenta: "#FF2E88",
    slate: "#94A3B8",
    borderDark: "#242D42",
    borderPaper: "#1A1D24",
  },
  typography: {
    display: "var(--font-bangers), 'Bangers', Impact, sans-serif",
    balloon: "var(--font-patrick-hand), 'Patrick Hand', cursive, sans-serif",
    body: "var(--font-inter), 'Inter', system-ui, sans-serif",
    mono: "var(--font-jetbrains-mono), 'JetBrains Mono', monospace",
  },
  spacing: {
    sectionY: "clamp(4rem, 7vw, 7rem)",
    containerMax: "1280px",
    panelGutter: "1.25rem",
    borderWidth: "3px",
  },
  shadows: {
    comicHard: "6px 6px 0px #07090E",
    comicCyan: "6px 6px 0px #00E5FF",
    comicOrange: "6px 6px 0px #FF6B1A",
    comicMagenta: "6px 6px 0px #FF2E88",
  },
} as const;

export type DesignTokens = typeof tokens;
