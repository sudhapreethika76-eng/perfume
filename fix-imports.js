import fs from 'fs';
import path from 'path';

const dir = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/components';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.jsx')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Find the custom css import and the bootstrap import
        const customCssImport = "import '../assets/style/style.css';";
        const bootstrapCssImport = "import 'bootstrap/dist/css/bootstrap.min.css';";
        
        if (content.includes(customCssImport) && content.includes(bootstrapCssImport)) {
            // Remove the bootstrap import
            content = content.replace(bootstrapCssImport, '');
            // Place it before custom css
            content = content.replace(customCssImport, bootstrapCssImport + '\n' + customCssImport);
            fs.writeFileSync(filePath, content);
            console.log(`Fixed import order in ${file}`);
        }
    }
});

// Also add a global override in style.css just to be safe
const stylePath = 'c:/Users/sudha/OneDrive/Desktop/perfume/shop/src/assets/style/style.css';
let styleContent = fs.readFileSync(stylePath, 'utf8');
if (!styleContent.includes('color: #f1f1f1 !important;')) {
    styleContent = styleContent.replace(/body \{/g, 'body {\n  color: #f1f1f1 !important;\n');
    fs.writeFileSync(stylePath, styleContent);
    console.log('Added !important rule to body text color in style.css');
}
