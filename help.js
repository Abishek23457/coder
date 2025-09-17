#!/usr/bin/env node

/**
 * Code Learner - Help Command
 * Shows available commands and quick start guide
 */

console.log('\n🚀 Code Learner - Available Commands\n');

const commands = [
  {
    command: 'npm run dev',
    description: 'Start the development server (main command)',
    note: 'Opens at http://localhost:8080'
  },
  {
    command: 'npm run start',
    description: 'Same as npm run dev',
    note: 'Alternative start command'
  },
  {
    command: 'npm run validate',
    description: 'Check if setup is correct',
    note: 'Runs diagnostic checks'
  },
  {
    command: 'npm run setup',
    description: 'Install dependencies and validate',
    note: 'One-command setup'
  },
  {
    command: 'npm run build',
    description: 'Build for production',
    note: 'Creates optimized build'
  },
  {
    command: 'npm run preview',
    description: 'Preview production build',
    note: 'Test production version'
  },
  {
    command: 'npm run clean',
    description: 'Clean install dependencies',
    note: 'Fix installation issues'
  },
  {
    command: 'npm run fix',
    description: 'Auto-fix common project issues',
    note: 'Repairs broken configurations'
  },
  {
    command: 'npm run help',
    description: 'Show this help message',
    note: 'You are here!'
  }
];

commands.forEach(({ command, description, note }) => {
  console.log(`📌 ${command}`);
  console.log(`   ${description}`);
  if (note) {
    console.log(`   💡 ${note}`);
  }
  console.log('');
});

console.log('🎯 Quick Start Options:');
console.log('   • Windows: Double-click start.bat');
console.log('   • Mac/Linux: ./start.sh');
console.log('   • Browser: Open quick-start.html');
console.log('   • Manual: npm run dev');

console.log('\n📚 Documentation:');
console.log('   • README.md - Main documentation');
console.log('   • SETUP.md - Detailed setup guide');
console.log('   • TROUBLESHOOTING.md - Fix common issues');

console.log('\n❓ Having issues?');
console.log('   1. Run: npm run validate');
console.log('   2. Check: TROUBLESHOOTING.md');
console.log('   3. Use Command Prompt (not PowerShell) on Windows');

console.log('\n🎓 Ready to learn? Run: npm run dev\n');