#!/usr/bin/env node

/**
 * Quick Fix for React Module Resolution Issue
 */

const fs = require('fs');
const { spawn } = require('child_process');

console.log('🔧 Quick Fix: Resolving React module issue...\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('❌ node_modules not found - installing dependencies...');
  
  // Install dependencies
  const install = spawn('npm', ['install'], { 
    stdio: 'inherit', 
    shell: true 
  });
  
  install.on('close', (code) => {
    if (code === 0) {
      console.log('\n✅ Dependencies installed successfully!');
      console.log('\n🚀 Try running: npm run dev');
    } else {
      console.log('\n❌ Installation failed. Try manually:');
      console.log('   1. Delete node_modules and package-lock.json');
      console.log('   2. Run: npm install');
      console.log('   3. If still failing, run: npm cache clean --force');
    }
  });
  
} else {
  console.log('✅ node_modules exists');
  
  // Check if React is installed
  if (fs.existsSync('node_modules/react')) {
    console.log('✅ React is installed');
    
    // Check if @types/react is installed
    if (fs.existsSync('node_modules/@types/react')) {
      console.log('✅ @types/react is installed');
      console.log('\n🔍 The issue might be with TypeScript configuration or IDE cache.');
      console.log('\n💡 Try these solutions:');
      console.log('   1. Restart your IDE/editor');
      console.log('   2. Run: npm run dev (Vite should handle module resolution)');
      console.log('   3. If using VS Code, reload window: Ctrl+Shift+P -> "Developer: Reload Window"');
    } else {
      console.log('❌ @types/react not found - installing...');
      const installTypes = spawn('npm', ['install', '@types/react', '@types/react-dom'], { 
        stdio: 'inherit', 
        shell: true 
      });
      
      installTypes.on('close', (code) => {
        if (code === 0) {
          console.log('\n✅ React types installed!');
        }
      });
    }
  } else {
    console.log('❌ React not found - reinstalling...');
    const reinstall = spawn('npm', ['install', 'react', 'react-dom'], { 
      stdio: 'inherit', 
      shell: true 
    });
    
    reinstall.on('close', (code) => {
      if (code === 0) {
        console.log('\n✅ React reinstalled!');
      }
    });
  }
}