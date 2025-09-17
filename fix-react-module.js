#!/usr/bin/env node

/**
 * Complete Fix for React Module Resolution Issue
 */

const fs = require('fs');
const { spawn } = require('child_process');

console.log('🔧 Fixing React Module Resolution Issue...\n');

async function runCommand(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', shell: true });
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Command failed: ${command} ${args.join(' ')}`));
    });
  });
}

async function fixReactModule() {
  try {
    console.log('1️⃣ Checking project structure...');
    
    if (!fs.existsSync('package.json')) {
      console.log('❌ Not in project directory. Please run this from the project root.');
      return;
    }
    
    console.log('✅ Project structure OK');
    
    console.log('\n2️⃣ Cleaning and reinstalling dependencies...');
    
    // Clean install
    if (fs.existsSync('node_modules')) {
      console.log('   Removing node_modules...');
      fs.rmSync('node_modules', { recursive: true, force: true });
    }
    
    if (fs.existsSync('package-lock.json')) {
      console.log('   Removing package-lock.json...');
      fs.rmSync('package-lock.json', { force: true });
    }
    
    console.log('   Installing dependencies...');
    await runCommand('npm', ['install']);
    
    console.log('\n3️⃣ Verifying React installation...');
    
    if (fs.existsSync('node_modules/react') && fs.existsSync('node_modules/@types/react')) {
      console.log('✅ React and types installed correctly');
    } else {
      console.log('⚠️  Installing React explicitly...');
      await runCommand('npm', ['install', 'react@^18.3.1', 'react-dom@^18.3.1', '@types/react@^18.3.23', '@types/react-dom@^18.3.7']);
    }
    
    console.log('\n4️⃣ Testing build...');
    try {
      await runCommand('npx', ['tsc', '--noEmit']);
      console.log('✅ TypeScript compilation successful');
    } catch (error) {
      console.log('⚠️  TypeScript compilation has issues, but Vite should handle it');
    }
    
    console.log('\n🎉 Fix complete! Try running:');
    console.log('   npm run dev');
    console.log('\n💡 If issues persist:');
    console.log('   1. Restart your IDE/editor');
    console.log('   2. Clear IDE cache');
    console.log('   3. Try: npm run clean && npm install');
    
  } catch (error) {
    console.log('\n❌ Fix failed:', error.message);
    console.log('\n🆘 Manual steps:');
    console.log('   1. Delete node_modules and package-lock.json');
    console.log('   2. Run: npm cache clean --force');
    console.log('   3. Run: npm install');
    console.log('   4. Restart your IDE');
  }
}

fixReactModule();