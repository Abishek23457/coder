#!/usr/bin/env node

/**
 * Theme Switcher for The Code Learner
 * Switches between different color themes
 */

const fs = require('fs');
const path = require('path');

const themes = {
  ocean: {
    name: '🌊 Ocean Blue',
    description: 'Calming ocean blues with teal accents',
    background: '210 100% 97%',
    primary: '200 100% 50%',
    primaryGlow: '190 100% 60%',
    gradientHero: 'linear-gradient(135deg, hsl(200 100% 50%), hsl(180 100% 50%))',
    gradientCard: 'linear-gradient(145deg, hsl(210 100% 98%), hsl(200 50% 95%))'
  },
  forest: {
    name: '🌲 Forest Green',
    description: 'Natural greens with earthy tones',
    background: '120 60% 97%',
    primary: '140 70% 45%',
    primaryGlow: '120 80% 55%',
    gradientHero: 'linear-gradient(135deg, hsl(140 70% 45%), hsl(100 60% 50%))',
    gradientCard: 'linear-gradient(145deg, hsl(120 60% 98%), hsl(140 40% 95%))'
  },
  sunset: {
    name: '🌅 Sunset Orange',
    description: 'Warm oranges and reds like a sunset',
    background: '30 100% 97%',
    primary: '25 100% 55%',
    primaryGlow: '15 100% 65%',
    gradientHero: 'linear-gradient(135deg, hsl(25 100% 55%), hsl(350 100% 60%))',
    gradientCard: 'linear-gradient(145deg, hsl(30 100% 98%), hsl(25 60% 95%))'
  },
  space: {
    name: '🌌 Deep Space',
    description: 'Dark cosmic theme with purple accents',
    background: '240 15% 8%',
    primary: '270 100% 70%',
    primaryGlow: '280 100% 80%',
    gradientHero: 'linear-gradient(135deg, hsl(270 100% 70%), hsl(300 100% 60%))',
    gradientCard: 'linear-gradient(145deg, hsl(240 15% 10%), hsl(250 20% 12%))',
    isDark: true
  },
  mint: {
    name: '🌿 Mint Fresh',
    description: 'Fresh mint greens with cool blues',
    background: '160 60% 97%',
    primary: '170 70% 45%',
    primaryGlow: '180 80% 55%',
    gradientHero: 'linear-gradient(135deg, hsl(170 70% 45%), hsl(200 70% 50%))',
    gradientCard: 'linear-gradient(145deg, hsl(160 60% 98%), hsl(170 40% 95%))'
  },
  coral: {
    name: '🪸 Coral Reef',
    description: 'Vibrant coral pinks with ocean blues',
    background: '350 60% 97%',
    primary: '340 80% 55%',
    primaryGlow: '320 90% 65%',
    gradientHero: 'linear-gradient(135deg, hsl(340 80% 55%), hsl(200 80% 60%))',
    gradientCard: 'linear-gradient(145deg, hsl(350 60% 98%), hsl(340 40% 95%))'
  }
};

const themeName = process.argv[2];

if (!themeName) {
  console.log('🎨 Available Themes for The Code Learner:\n');
  
  Object.entries(themes).forEach(([key, theme]) => {
    console.log(`${theme.name}`);
    console.log(`   Command: npm run theme ${key}`);
    console.log(`   ${theme.description}\n`);
  });
  
  console.log('Usage: npm run theme <theme-name>');
  console.log('Example: npm run theme ocean');
  process.exit(0);
}

if (!themes[themeName]) {
  console.log(`❌ Theme "${themeName}" not found.`);
  console.log('\n🎨 Available themes:', Object.keys(themes).join(', '));
  process.exit(1);
}

const theme = themes[themeName];

console.log(`🎨 Switching to ${theme.name}...`);
console.log(`📝 ${theme.description}\n`);

// Read current CSS file
const cssPath = 'src/index.css';
let cssContent = fs.readFileSync(cssPath, 'utf8');

// Update the CSS variables
const updates = [
  { pattern: /--background: [^;]+;/, replacement: `--background: ${theme.background};` },
  { pattern: /--primary: [^;]+;/, replacement: `--primary: ${theme.primary};` },
  { pattern: /--primary-glow: [^;]+;/, replacement: `--primary-glow: ${theme.primaryGlow};` },
  { pattern: /--ring: [^;]+;/, replacement: `--ring: ${theme.primary};` },
  { pattern: /--gradient-hero: [^;]+;/, replacement: `--gradient-hero: ${theme.gradientHero};` },
  { pattern: /--gradient-card: [^;]+;/, replacement: `--gradient-card: ${theme.gradientCard};` }
];

// Apply dark theme adjustments if needed
if (theme.isDark) {
  updates.push(
    { pattern: /--foreground: [^;]+;/, replacement: '--foreground: 210 20% 98%;' },
    { pattern: /--card: [^;]+;/, replacement: '--card: 240 15% 10%;' },
    { pattern: /--card-foreground: [^;]+;/, replacement: '--card-foreground: 210 20% 98%;' },
    { pattern: /--secondary: [^;]+;/, replacement: '--secondary: 240 15% 15%;' },
    { pattern: /--secondary-foreground: [^;]+;/, replacement: '--secondary-foreground: 210 20% 98%;' },
    { pattern: /--muted: [^;]+;/, replacement: '--muted: 240 15% 15%;' },
    { pattern: /--border: [^;]+;/, replacement: '--border: 240 15% 20%;' },
    { pattern: /--input: [^;]+;/, replacement: '--input: 240 15% 20%;' }
  );
}

updates.forEach(update => {
  cssContent = cssContent.replace(update.pattern, update.replacement);
});

// Write updated CSS
fs.writeFileSync(cssPath, cssContent);

console.log('✅ Theme applied successfully!');
console.log('\n🚀 Changes made:');
console.log(`   • Background: Updated to ${theme.name} colors`);
console.log(`   • Primary color: ${theme.primary}`);
console.log(`   • Gradient: Updated hero and card gradients`);

console.log('\n🌐 To see the changes:');
console.log('   1. Save any open files');
console.log('   2. Refresh your browser');
console.log('   3. Or restart: npm run dev');

console.log(`\n🎉 Enjoy your new ${theme.name} theme!`);