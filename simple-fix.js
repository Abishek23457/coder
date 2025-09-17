#!/usr/bin/env node

/**
 * SIMPLE FIX - Just install dependencies
 */

const { spawn } = require('child_process');
const fs = require('fs');

console.log('🔧 SIMPLE FIX: Installing dependencies...\n');

if (!fs.existsSync('package.json')) {
  console.log('❌ Run this from the dev-dungeon-learn-main directory');
  process.exit(1);
}

console.log('📦 Installing all dependencies...');
console.log('This will fix all the "Cannot find module" errors.\n');

const install = spawn('npm', ['install'], {
  stdio: 'inherit',
  shell: true
});

install.on('close', (code) => {
  if (code === 0) {
    console.log('\n✅ SUCCESS! Dependencies installed.');
    console.log('\n🚀 Now run: npm run dev');
    console.log('🌐 Then open: http://localhost:8080');
    console.log('\n🎉 All errors should be gone!');
  } else {
    console.log('\n❌ Installation failed.');
    console.log('💡 Try: npm cache clean --force');
    console.log('💡 Then: npm install');
  }
});