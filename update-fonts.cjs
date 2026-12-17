const fs = require('fs');
const path = './src/index.css';
let css = fs.readFileSync(path, 'utf8');

// Add Caveat font to the import
if (css.includes('family=Inter:wght')) {
  css = css.replace(
    /family=Inter:wght[^"']*/,
    "family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Caveat:wght@400;600&display=swap"
  );
}

// Add CSS variables for the font
if (!css.includes('--font-handwriting:')) {
  css = css.replace(
    /--font-serif:.*?;\n/m,
    "--font-serif: 'Playfair Display', Georgia, serif;\n  --font-handwriting: 'Caveat', 'Comic Sans MS', cursive;\n"
  );
}

// Add the Annotation styles
const annotationStyles = `
/* ============================================
   PULL CORD ANNOTATION
   ============================================ */
.pull-cord-annotation {
  position: absolute;
  right: 48px; /* Position to the left of the cord */
  top: 70px; /* Adjust relative to container */
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: none; /* Don't interfere with clicks */
  transition: opacity var(--transition-base), transform var(--transition-base);
  animation: float-annotation 3s ease-in-out infinite;
}

.pull-cord-text {
  font-family: var(--font-handwriting);
  font-size: 1.5rem;
  color: var(--foreground);
  white-space: pre-line;
  line-height: 1.1;
  text-align: right;
  transform: rotate(-5deg); /* Slight natural rotation */
}

.pull-cord-arrow {
  color: var(--accent);
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  /* Adjust rotation and positioning to point at handle */
  transform: translateY(15px) rotate(15deg);
}

.pull-cord-container:hover .pull-cord-annotation {
  transform: scale(1.05); /* Slight emphasis on hover */
}

/* Hide when active dragging */
.pull-cord-container:active .pull-cord-annotation,
.pull-cord-annotation.hidden {
  opacity: 0;
  animation: none;
}

@keyframes float-annotation {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(1deg); }
}

@media (max-width: 768px) {
  .pull-cord-annotation {
    right: 32px;
    top: 60px;
  }
  .pull-cord-text {
    font-size: 1.2rem;
  }
  .pull-cord-arrow {
    width: 30px;
    height: 30px;
    transform: translateY(10px) rotate(15deg);
  }
}
@media (max-width: 480px) {
  .pull-cord-annotation {
    right: 28px;
    top: 55px;
  }
}
`;

if (!css.includes('.pull-cord-annotation')) {
  css = css + '\n' + annotationStyles;
}

fs.writeFileSync(path, css);
console.log('Fonts and styles updated');
