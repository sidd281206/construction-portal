const fs = require('fs');
const path = require('path');

const replacements = {
    'from("Project")': 'from("project")',
    'from("Employee")': 'from("employee")',
    'from("Attendance")': 'from("attendance")',
    'from("Expenses")': 'from("expenses")',
    'from("Material")': 'from("material")',
    'from("Material_Usage")': 'from("material_usage")'
};

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (!fullPath.includes('node_modules') && !fullPath.includes('.next')) {
                walkDir(fullPath);
            }
        } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let changed = false;
            for (const [key, value] of Object.entries(replacements)) {
                if (content.includes(key)) {
                    content = content.replace(new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), value);
                    changed = true;
                }
            }
            if (changed) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

walkDir(path.join(__dirname, 'src'));
console.log('Done - reverted to lowercase table names.');
