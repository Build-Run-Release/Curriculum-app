const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../lib/curriculum.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Replace all unescaped `${` with `\${`
// This uses a negative lookbehind to ensure we don't double-escape
content = content.replace(/(?<!\\)\$\{/g, '\\${');

// Replace all unescaped backticks inside Markdown code blocks.
// Wait, we shouldn't do a blind replace of backticks. 
// Let's just do the ${ first.

fs.writeFileSync(filePath, content);
console.log('Fixed interpolations.');
