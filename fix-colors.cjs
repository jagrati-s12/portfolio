const fs = require('fs');
const path = './src/index.css';
let css = fs.readFileSync(path, 'utf8');

// Replace any leftover #FFF5E4
css = css.replace(/#FFF5E4/g, 'var(--color-papaya-whip)');
css = css.replace(/#0A2947/g, 'var(--color-molten-lava)');
css = css.replace(/#FF9494/g, 'var(--color-brick-red)');

// Replace Deep Navy Identity comment
css = css.replace(/FOOTER \(Deep Navy Identity\)/g, 'FOOTER (Molten Lava Identity)');

fs.writeFileSync(path, css);
console.log('Colors fixed');
