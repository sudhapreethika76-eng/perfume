import fs from 'fs';
import path from 'path';

// Change in style.css and index.css
const cssFiles = [
    'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/assets/style/style.css',
    'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/index.css'
];

cssFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/#f1f1f1/g, '#ffffff');
    content = content.replace(/#cccccc/g, '#ffffff');
    content = content.replace(/#e0e0e0/g, '#ffffff');
    content = content.replace(/#bbbbbb/g, '#ffffff');
    fs.writeFileSync(file, content);
});

// Change in components
const dir = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/components';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.jsx')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/#f1f1f1/g, '#ffffff');
        fs.writeFileSync(filePath, content);
    }
});
console.log('Finished whitening text colors.');
