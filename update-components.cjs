const fs = require('fs');
const path = './src/index.css';
let css = fs.readFileSync(path, 'utf8');

// Update Footer to use new CSS variables instead of hardcoded Deep Navy colors
css = css.replace(
  /\.footer \{\s*padding: 3rem 0;\s*background: #0A2947;\s*border-top: 1px solid var\(--border\);\s*color: #FFF5E4;\s*\}/,
  `.footer {
  padding: 3rem 0;
  background: var(--color-molten-lava);
  border-top: 1px solid var(--border);
  color: var(--color-papaya-whip);
}`
);

css = css.replace(
  /\.footer-name \{\s*font-weight: 600;\s*font-size: 0\.95rem;\s*color: #FFF5E4;\s*\}/,
  `.footer-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--color-papaya-whip);
}`
);

css = css.replace(
  /\.footer-tagline \{\s*font-size: 0\.75rem;\s*color: #D3D4C0;\s*\}/,
  `.footer-tagline {
  font-size: 0.75rem;
  color: rgba(253, 240, 213, 0.7); /* Papaya Whip dimmed */
}`
);

css = css.replace(
  /\.footer-built \{\s*font-family: var\(--font-mono\);\s*font-size: 0\.7rem;\s*color: #7288AE;\s*margin-top: 0\.5rem;\s*\}/,
  `.footer-built {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: rgba(253, 240, 213, 0.5); /* Papaya Whip more dimmed */
  margin-top: 0.5rem;
}`
);

css = css.replace(
  /\.footer-icon \{\s*color: #FFF5E4;\s*transition: color var\(--transition-fast\);\s*\}/,
  `.footer-icon {
  color: var(--color-papaya-whip);
  transition: color var(--transition-fast);
}`
);

css = css.replace(
  /\.footer-icon:hover \{\s*color: #FF9494;\s*\}/,
  `.footer-icon:hover {
  color: var(--color-brick-red);
}`
);

fs.writeFileSync(path, css);
console.log('Component updates complete');
