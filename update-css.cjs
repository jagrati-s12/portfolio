const fs = require('fs');
const path = './src/index.css';
let css = fs.readFileSync(path, 'utf8');

const newColors = `/* ============================================
   JAGRATI SHARMA — PORTFOLIO STYLES
   Editorial Red Palette (#780000, #C1121F, #FDF0D5)
   ============================================ */

:root {
  /* Core Foundation Variables */
  --color-molten-lava: #780000;
  --color-brick-red: #C1121F;
  --color-papaya-whip: #FDF0D5;

  /* Dominant Background System (Light) */
  --background: var(--color-papaya-whip);
  --background-secondary: #fce8cc; /* Softly darker for contrast */
  --background-alt: var(--color-papaya-whip);

  /* Text & Foreground */
  --foreground: var(--color-molten-lava);
  --foreground-secondary: rgba(120, 0, 0, 0.8);
  --muted: rgba(120, 0, 0, 0.6);

  /* Surfaces & Borders */
  --border: rgba(120, 0, 0, 0.15);
  --card: var(--color-papaya-whip);
  --card-foreground: var(--color-molten-lava);

  /* Accent Identity */
  --accent: var(--color-brick-red);
  --accent-dim: rgba(193, 18, 31, 0.1);
  --accent-secondary: var(--color-molten-lava);
  --accent-brown: var(--color-brick-red);
  --accent-pink: var(--color-papaya-whip);

  /* Component Mappings */
  --btn-primary-bg: var(--color-brick-red);
  --btn-primary-text: var(--color-papaya-whip);
  --btn-primary-hover-bg: var(--color-molten-lava);
  --btn-primary-hover-text: var(--color-papaya-whip);

  --timeline: var(--border);
  --timeline-dot: var(--color-brick-red);
  --icon: var(--color-molten-lava);

  --overlay: rgba(253, 240, 213, 0.95);
  --shadow: rgba(120, 0, 0, 0.08); /* Lava shadow */
  --code-bg: rgba(193, 18, 31, 0.05); /* Brick red very sheer */
  --progress-bar: var(--color-brick-red);

  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  --font-serif: 'Playfair Display', Georgia, serif;

  /* Spacing */
  --section-padding: 120px;
  --container-width: 1200px;
  --container-padding: 2rem;

  /* Transitions */
  --transition-fast: 200ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 500ms ease;
}

[data-theme="dark"] {
  /* Molten Lava Dark Variant */
  --background: var(--color-molten-lava);
  --background-secondary: #630000;
  --background-alt: var(--color-brick-red);

  --foreground: var(--color-papaya-whip);
  --foreground-secondary: rgba(253, 240, 213, 0.85);
  --muted: rgba(253, 240, 213, 0.6);

  --border: rgba(253, 240, 213, 0.15);
  --card: #630000;
  --card-foreground: var(--color-papaya-whip);

  /* Accent Identity */
  --accent: var(--color-brick-red);
  --accent-dim: rgba(193, 18, 31, 0.2);
  --accent-secondary: var(--color-papaya-whip);
  --accent-brown: var(--color-papaya-whip);

  --btn-primary-bg: var(--color-brick-red);
  --btn-primary-text: var(--color-papaya-whip);
  --btn-primary-hover-bg: var(--color-papaya-whip);
  --btn-primary-hover-text: var(--color-molten-lava);

  --timeline: var(--border);
  --timeline-dot: var(--color-brick-red);
  --icon: var(--color-papaya-whip);

  --overlay: rgba(120, 0, 0, 0.95);
  --shadow: rgba(0, 0, 0, 0.25);
  --code-bg: rgba(0, 0, 0, 0.15);
  --progress-bar: var(--color-brick-red);
}
`;

const startIndex = css.indexOf('/* ============================================');
const targetEndString = '*, *::before, *::after {';
const endIndex = css.indexOf(targetEndString);

if (startIndex !== -1 && endIndex !== -1) {
  const newCss = css.substring(0, startIndex) + newColors + '\n' + css.substring(endIndex);
  fs.writeFileSync(path, newCss);
  console.log('Update complete');
} else {
  console.log('Could not find indices');
}
