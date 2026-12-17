const fs = require('fs');
const path = './src/components/PullCord.jsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replace(/if \(e\.key === "Enter" \|\| " "\) \{/, 'if (e.key === "Enter" || e.key === " ") {');

fs.writeFileSync(path, code);
console.log('Key fixed');
