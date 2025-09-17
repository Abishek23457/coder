#!/usr/bin/env node

/**
 * Favicon Generator for Code Learner
 * Creates different favicon options
 */

const fs = require('fs');

console.log('🎨 Generating Favicon Options for Code Learner...\n');

// Option 1: Code Brackets SVG
const codeBracketsSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea"/>
      <stop offset="100%" style="stop-color:#764ba2"/>
    </linearGradient>
  </defs>
  <circle cx="16" cy="16" r="15" fill="url(#bg)" stroke="#4c1d95" stroke-width="2"/>
  <path d="M8 10 L5 13 L5 19 L8 22" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M24 10 L27 13 L27 19 L24 22" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M19 9 L13 23" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;

// Option 2: Simple Letter "C" for Code
const letterCSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea"/>
      <stop offset="100%" style="stop-color:#764ba2"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="6" fill="url(#bg2)"/>
  <text x="16" y="22" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle" fill="white">C</text>
</svg>`;

// Option 3: Brain/Learning Icon
const brainSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea"/>
      <stop offset="100%" style="stop-color:#764ba2"/>
    </linearGradient>
  </defs>
  <circle cx="16" cy="16" r="15" fill="url(#bg3)"/>
  <text x="16" y="22" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="white">🧠</text>
</svg>`;

// Option 4: Rocket (for learning journey)
const rocketSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea"/>
      <stop offset="100%" style="stop-color:#764ba2"/>
    </linearGradient>
  </defs>
  <circle cx="16" cy="16" r="15" fill="url(#bg4)"/>
  <text x="16" y="22" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" fill="white">🚀</text>
</svg>`;

// Save all options
const options = [
  { name: 'favicon-code.svg', content: codeBracketsSVG, desc: 'Code brackets with slash' },
  { name: 'favicon-letter.svg', content: letterCSVG, desc: 'Letter "C" for Code' },
  { name: 'favicon-brain.svg', content: brainSVG, desc: 'Brain emoji for learning' },
  { name: 'favicon-rocket.svg', content: rocketSVG, desc: 'Rocket emoji for journey' }
];

console.log('Creating favicon options:\n');

options.forEach((option, index) => {
  const filePath = `public/${option.name}`;
  fs.writeFileSync(filePath, option.content);
  console.log(`${index + 1}. ✅ ${option.name} - ${option.desc}`);
});

// Update the main favicon.svg with the code brackets version
fs.writeFileSync('public/favicon.svg', codeBracketsSVG);

console.log('\n🎯 Main favicon updated: public/favicon.svg');
console.log('\n📋 To use a different option:');
console.log('   1. Choose your preferred design from the options above');
console.log('   2. Copy the desired file to favicon.svg');
console.log('   3. Example: cp public/favicon-rocket.svg public/favicon.svg');

console.log('\n🌐 The favicon will appear in:');
console.log('   • Browser tabs');
console.log('   • Bookmarks');
console.log('   • Desktop shortcuts');
console.log('   • Social media previews');

console.log('\n✨ Favicon generation complete!');