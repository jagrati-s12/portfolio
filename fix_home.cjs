const fs = require('fs');
const filepath = 'C:/Users/sjagr/Documents/vscode/jagrati-portfolio/src/pages/Home.jsx';
let content = fs.readFileSync(filepath, 'utf8');
content = content.replace(
  'import ScrollCat from "../components/ScrollCat";',
  'import InteractiveCat from "../components/InteractiveCat";'
);
fs.writeFileSync(filepath, content);
