// Single source for the landing page design tokens. They are exposed to CSS
// as custom properties (see applyTokens) and imported directly where SVG
// attributes or framer-motion need raw values.
export const colors = {
  bg: "#ffffff",
  bg2: "#f7f7f5",
  ink: "#0b0b0c",
  ink2: "#55555d",
  ink3: "#8a8a92",
  line: "#ebebea",
  coral: "#ff4f4a",
  coralTint: "#fff2ef",
  green: "#12b76a",
  greenTint: "#e8f8f0",
  greenBright: "#32d583",
  amber: "#f5a524",
  // dark surfaces (platform section and footer)
  darkSurface: "#151517",
  darkSurface2: "#1b1b1e",
  darkLine: "#222226",
  darkLine2: "#26262a",
  darkMuted: "#a1a1a8",
  darkDim: "#6b6b72",
};

export const ease = [0.22, 1, 0.36, 1];

export const font = '"Satoshi", system-ui, -apple-system, "Segoe UI", sans-serif';

const toKebab = (name) => name.replace(/[A-Z0-9]+/g, (m) => `-${m.toLowerCase()}`);

export function applyTokens(root = document.documentElement) {
  Object.entries(colors).forEach(([name, value]) => {
    root.style.setProperty(`--${toKebab(name)}`, value);
  });
  root.style.setProperty("--ease", `cubic-bezier(${ease.join(", ")})`);
  root.style.setProperty("--font", font);
}
