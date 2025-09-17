#!/usr/bin/env node

/**
 * The Code Learner - Build Test Script
 * This script tests if the project can build successfully
 */

const { spawn } = require('child_process');
const fs = require('fs');

console.log('🧪 Testing The Code Learner build...\n');

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
  console.log('❌ package.json not found');
  console.log('   Make sure you are in the correct project directory');
  process.exit(1);
}

// Function to run a command
function runCommand(command, args = []) {
  return new Promise((resolve, reject) => {
    console.log(`🔄 Running: ${command} ${args.join(' ')}`);
    
    const child = spawn(command, args, {
      stdio: 'pipe',
      shell: true
    });
    
    let output = '';
    let errorOutput = '';
    
    child.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        console.log('✅ Success');
        resolve({ output, errorOutput });
      } else {
        console.log('❌ Failed');
        if (errorOutput) {
          console.log('Error output:', errorOutput);
        }
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });
  });
}

async function testBuild() {
  try {
    console.log('📦 Installing dependencies...');
    await runCommand('npm', ['install']);
    
    console.log('\n🔧 Running auto-fix...');
    try {
      await runCommand('node', ['fix-project.js']);
    } catch (error) {
      console.log('⚠️  Auto-fix had issues, continuing...');
    }
    
    console.log('\n🏗️  Testing TypeScript compilation...');
    await runCommand('npx', ['tsc', '--noEmit']);
    
    console.log('\n🏗️  Testing Vite build...');
    await runCommand('npm', ['run', 'build']);
    
    console.log('\n🎉 All tests passed! The project builds successfully.');
    console.log('\n✅ Ready to run:');
    console.log('   npm run dev');
    
  } catch (error) {
    console.log('\n❌ Build test failed:', error.message);
    console.log('\n🔧 Try these fixes:');
    console.log('   1. npm run fix');
    console.log('   2. npm run clean');
    console.log('   3. Check TROUBLESHOOTING.md');
    process.exit(1);
  }
}

testBuild();