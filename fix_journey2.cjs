const fs = require('fs');
const filepath = 'C:/Users/sjagr/Documents/vscode/jagrati-portfolio/src/components/Journey.jsx';
let content = fs.readFileSync(filepath, 'utf8');
content = content.replace(
  'scrollYProgress.onChange',
  'scrollYProgress.on("change"'
).replace(
  'return scrollYProgress.on("change", (latest)',
  'return scrollYProgress.on("change", (latest)'
);
fs.writeFileSync(filepath, content);
