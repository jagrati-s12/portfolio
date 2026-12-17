const fs = require('fs');
const path = require('path');
const p = path.join("C:/Users/sjagr/Documents/vscode/jagrati-portfolio/src/components/Journey.jsx");

let src = fs.readFileSync(p, 'utf8');
if (!src.includes('InteractiveImage')) {
  src = src.replace('import { timeline } from "../data/timeline";', 'import { timeline } from "../data/timeline";\nimport InteractiveImage from "./InteractiveImage";');
}

// Replace the manual framer motion div that was used as an interactive image
src = src.replace(/<motion\.div\s+key={`img-\${activeItem\.year}`}.*?<\/motion\.div>/s, `
<InteractiveImage 
  image={activeItem.image}
  intensity="medium"
  className="journey-interactive-image-container"
>
  <div className="journey-image">
    {activeItem.image ? null : \`[IMAGE: \${activeItem.title}]\`}
  </div>
</InteractiveImage>
`);

fs.writeFileSync(p, src);
