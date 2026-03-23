import fs from 'fs';
import path from 'path';

const dir = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/components';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.jsx')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Remove pink background from navbar and make it glassy
        content = content.replace(/style=\{\{ backgroundColor: 'pink' \}\}/g, "style={{ backgroundColor: 'rgba(20, 20, 20, 0.4)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}");
        
        // Change inline black text to light
        content = content.replace(/style=\{\{ color: 'black' \}\}/g, "style={{ color: '#f1f1f1' }}");
        content = content.replace(/color: 'black'/g, "color: '#f1f1f1'");
        
        // Change text-muted to text-light for better contrast
        content = content.replace(/text-muted/g, 'text-light');
        content = content.replace(/text-dark/g, 'text-light');
        
        // Remove bg-opacity-75 from hero if it clashes
        content = content.replace(/bg-opacity-75/g, '');
        
        fs.writeFileSync(filePath, content);
        console.log(`Processed ${file}`);
    }
});
