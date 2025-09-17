const fs = require('fs');

// Read the challenges file
let content = fs.readFileSync('src/data/challenges.ts', 'utf8');

// Fix the specific CSS solution syntax error
// The issue is that the CSS solution is not properly closed
content = content.replace(/\}\n  \]\n  hints:/, "}\n  ],\n  hints:");

// Write the fixed content back to the file
fs.writeFileSync('src/data/challenges.ts', content);

console.log('Fixed the challenges.ts file');