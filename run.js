#!/usr/bin/env node

/**
 * Code Learner - Universal Run Script
 * This script handles all startup scenarios and ensures the project runs correctly
 */

const { spawn, exec } = require('child_process');
const fs = require('fs');

console.log('🚀 Code Learner - Universal Startup Script\n');

// Check if Node.js version is compatible
function checkNodeVersion() {
  const version = process.version;
  const major = parseInt(version.slice(1).split('.')[0]);
  if (major < 16) {
    console.log('❌ Node.js version 16 or higher is required');
    console.log(`   Current version: ${version}`);
    console.log('   Download from: https://nodejs.org/');
    process.exit(1);
  }
  console.log(`✅ Node.js version: ${version}`);
}

// Check if we're in the right directory
function checkDirectory() {
  if (!fs.existsSync('package.json')) {
    console.log('❌ package.json not found');
    console.log('   Make sure you are in the correct project directory');
    process.exit(1);
  }
  
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  if (pkg.name !== 'the-code-learner') {
    console.log('❌ Wrong project directory');
    console.log('   This script should be run from Code Learner project directory');
    process.exit(1);
  }
  
  console.log('✅ Project directory confirmed');
}

// Run a command and return a promise
function runCommand(command, args = [], options = {}) {
  return new Promise((resolve, reject) => {
    console.log(`\n🔄 Running: ${command} ${args.join(' ')}`);
    
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: true,
      ...options
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });
    
    child.on('error', (error) => {
      reject(error);
    });
  });
}

// Main startup sequence
async function startup() {
  try {
    console.log('📋 Pre-flight checks...');
    checkNodeVersion();
    checkDirectory();
    
    console.log('\n🔧 Auto-fixing any issues...');
    try {
      await runCommand('node', ['fix-project.js']);
    } catch (error) {
      console.log('⚠️  Auto-fix had some issues, but continuing...');
    }
    
    console.log('\n📦 Installing dependencies...');
    try {
      await runCommand('npm', ['install']);
      console.log('✅ Dependencies installed successfully');
    } catch (error) {
      console.log('❌ Failed to install dependencies');
      console.log('💡 Try running: npm cache clean --force');
      throw error;
    }
    
    console.log('\n🔍 Validating setup...');
    try {
      await runCommand('node', ['validate-setup.js']);
    } catch (error) {
      console.log('⚠️  Validation found some issues, but attempting to start anyway...');
    }
    
    console.log('\n🎯 Starting development server...');
    console.log('📱 The application will be available at: http://localhost:8080');
    console.log('🔄 Press Ctrl+C to stop the server\n');
    
    // Try to open browser after a delay
    setTimeout(() => {
      const openCommand = process.platform === 'win32' ? 'start' : 
                         process.platform === 'darwin' ? 'open' : 'xdg-open';
      exec(`${openCommand} http://localhost:8080`, (error) => {
        if (error) {
          console.log('💡 Manually open: http://localhost:8080');
        }
      });
    }, 3000);
    
    await runCommand('npm', ['run', 'dev']);
    
  } catch (error) {
    console.log('\n❌ Startup failed:', error.message);
    console.log('\n🆘 Troubleshooting steps:');
    console.log('  1. Make sure Node.js 16+ is installed');
    console.log('  2. Run: npm run clean');
    console.log('  3. Run: npm run fix');
    console.log('  4. Check TROUBLESHOOTING.md');
    console.log('  5. Use Command Prompt instead of PowerShell (Windows)');
    process.exit(1);
  }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log('\n\n👋 Thanks for using Code Learner!');
  console.log('🎓 Happy coding!');
  process.exit(0);
});

// Start the application
startup();