const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../lib/curriculum.ts');
let lines = fs.readFileSync(filePath, 'utf8').split('\n');

// Truncate the file at line 9760
// So keep lines 0 to 9759 (inclusive, length 9760)
let newText = lines.slice(0, 9760).join('\n');

fs.writeFileSync(filePath, newText);
console.log('Truncated curriculum.ts successfully.');
