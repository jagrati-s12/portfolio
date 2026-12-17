const fs = require('fs');
const filepath = 'C:/Users/sjagr/Documents/vscode/jagrati-portfolio/src/components/Journey.jsx';
let content = fs.readFileSync(filepath, 'utf8');

// The faulty string: scrollYProgress.on("change"((latest) => {
content = content.replace('scrollYProgress.on("change"((latest)', 'scrollYProgress.on("change", (latest)');

fs.writeFileSync(filepath, content);
