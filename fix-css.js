import fs from 'fs';
const path = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/assets/style/style.css';
let content = fs.readFileSync(path, 'utf8');

// Colors
content = content.replace(/color: #333;/g, 'color: #f1f1f1;');
content = content.replace(/color: #444;/g, 'color: #e0e0e0;');
content = content.replace(/color: #555;/g, 'color: #cccccc;');
content = content.replace(/color: #666;/g, 'color: #bbbbbb;');
content = content.replace(/--text-color: #333;/g, '--text-color: #f1f1f1;');
content = content.replace(/color: #333\b/g, 'color: #f1f1f1');

// Root variables setup
content = content.replace('--secondary-color: #ffffff;', '--secondary-color: rgba(20, 20, 20, 0.7);\n    --btn-text: #ffffff;');

// Fix button text since var(--secondary-color) was used
content = content.replace(/color: var\(--secondary-color\);/g, 'color: var(--btn-text);');
content = content.replace(/background: var\(--secondary-color\);/g, 'background: rgba(20, 20, 20, 0.6);\n    backdrop-filter: blur(10px);\n    border: 1px solid rgba(255,255,255,0.1);');


// Specific fixes for header and footer which might have had var(--secondary-color)
content = content.replace(/header {\s*position: sticky;\s*top: 0;\s*width: 100%;\s*background: rgba\(20, 20, 20, 0\.6\);\n    backdrop-filter: blur\(10px\);\n    border: 1px solid rgba\(255,255,255,0\.1\);/g, 
'header {\n    position: sticky;\n    top: 0;\n    width: 100%;\n    background: rgba(10, 10, 10, 0.8);\n    backdrop-filter: blur(15px);\n    border-bottom: 1px solid rgba(255,255,255,0.1);');


// Backgrounds
content = content.replace(/background: #fff;/g, 'background: rgba(30, 30, 30, 0.6);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255,255,255,0.1);');
content = content.replace(/background: white;/g, 'background: rgba(30, 30, 30, 0.6);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255,255,255,0.1);');
content = content.replace(/background: rgba\(255,\s?255,\s?255,\s?0\.7\);/g, 'background: rgba(30, 30, 30, 0.6);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255,255,255,0.1);');

content = content.replace(/background: #fff0f5;/g, 'background: transparent;');
content = content.replace(/background: linear-gradient\(135deg, #fff0f5, #ffe4ec\);/g, 'background: transparent;');

fs.writeFileSync(path, content);
console.log('Replacements completed in style.css.');

const path2 = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/index.css';
let idxContent = fs.readFileSync(path2, 'utf8');
idxContent = idxContent.replace(/color: #213547;/g, 'color: #f1f1f1;');
idxContent = idxContent.replace(/background-color: #f9f9f9;/g, 'background-color: rgba(255,255,255,0.1);');
fs.writeFileSync(path2, idxContent);
console.log('Replacements completed in index.css.');
