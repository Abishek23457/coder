#!/usr/bin/env node

/**
 * The Code Learner - Setup Validation Script
 * This script checks if all dependencies and configurations are correct
 */


import fs from 'fs';
import path from 'path';

console.log('🔍 Validating The Code Learner setup...\n');

const checks = [
  {
    name: 'package.json exists',
    check: () => fs.existsSync('package.json'),
    fix: 'Make sure you are in the correct project directory'
  },
  {
    name: 'Node.js version',
    check: () => {
      const version = process.version;
      const major = parseInt(version.slice(1).split('.')[0]);
      return major >= 16;
    },
    fix: 'Please install Node.js version 16 or higher from https://nodejs.org/'
  },
  {
    name: 'src directory exists',
    check: () => fs.existsSync('src'),
    fix: 'Make sure all project files are extracted properly'
  },
  {
    name: 'Main component files exist',
    check: () => {
      const files = [
        'src/App.tsx',
        'src/main.tsx',
        'src/pages/Index.tsx',
        'src/components/LanguageCard.tsx',
        'src/components/CodingChallenge.tsx',
        'src/data/challenges.ts'
      ];
      return files.every(file => fs.existsSync(file));
    },
    fix: 'Some component files are missing. Re-extract the project files.'
  },
  {
    name: 'UI components exist',
    check: () => {
      const uiFiles = [
        'src/components/ui/button.tsx',
        'src/components/ui/card.tsx',
        'src/components/ui/badge.tsx',
        'src/components/ui/toaster.tsx',
        'src/components/ui/sonner.tsx',
        'src/components/ui/tooltip.tsx'
      ];
      return uiFiles.every(file => fs.existsSync(file));
    },
    fix: 'Some UI components are missing. Check src/components/ui/ directory.'
  },
  {
    name: 'Tailwind config exists',
    check: () => fs.existsSync('tailwind.config.ts'),
    fix: 'Tailwind configuration is missing'
  },
  {
    name: 'Vite config exists',
    check: () => fs.existsSync('vite.config.ts'),
    fix: 'Vite configuration is missing'
  },
  {
    name: 'TypeScript configs exist',
    check: () => fs.existsSync('tsconfig.json') && fs.existsSync('tsconfig.app.json'),
    fix: 'TypeScript configuration files are missing'
  },
  {
    name: 'Package.json is valid',
    check: () => {
      try {
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

        return pkg.name === 'code-learner' && pkg.scripts && pkg.scripts.dev;
      } catch {
        return false;
      }
    },
    fix: 'package.json is corrupted or has wrong configuration'
  },
  {
    name: 'Index.css exists',
    check: () => fs.existsSync('src/index.css'),
    fix: 'Main CSS file is missing'
  }
];

let allPassed = true;

checks.forEach((check, index) => {
  const passed = check.check();
  const status = passed ? '✅' : '❌';
  console.log(`${status} ${check.name}`);
  
  if (!passed) {
    console.log(`   💡 Fix: ${check.fix}`);
    allPassed = false;
  }
});

console.log('\n' + '='.repeat(50));

if (allPassed) {
  console.log('🎉 All checks passed! The Code Learner is ready to run.');
  console.log('\nTo start the application:');
  console.log('  npm install');
  console.log('  npm run dev');
  console.log('\nOr use the quick start scripts:');
  console.log('  Windows: start.bat');
  console.log('  Mac/Linux: ./start.sh');
  
  // Additional helpful information
  console.log('\n📋 Available Commands:');
  console.log('  npm run dev     - Start development server');
  console.log('  npm run build   - Build for production');
  console.log('  npm run help    - Show all available commands');
  console.log('  npm run setup   - Install and validate');
  console.log('  npm run clean   - Clean reinstall');
  
} else {
  console.log('⚠️  Some issues were found. Please fix them before running the application.');
  console.log('\n🔧 Quick fixes to try:');
  console.log('  1. Make sure you are in the correct directory');
  console.log('  2. Re-extract all project files');
  console.log('  3. Run: npm run setup');
  process.exit(1);
}

console.log('\n📚 For detailed setup instructions, see SETUP.md');
console.log('🌐 For a visual guide, open quick-start.html in your browser');