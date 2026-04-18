const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

walkDir(srcDir, function(filePath) {
    if(filePath.endsWith('.js')) {
        let content = fs.readFileSync(filePath, 'utf8');
        // Remove import lines (handling multi-line if needed, but ours are single line)
        content = content.replace(/^import.*$/gm, '');
        // Replace export function
        content = content.replace(/^export function/gm, 'function');
        // Replace export const
        content = content.replace(/^export const/gm, 'const');
        // Replace export class
        content = content.replace(/^export class/gm, 'class');
        
        fs.writeFileSync(filePath, content);
    }
});
