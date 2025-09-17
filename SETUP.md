# Code Learner - Setup Guide

## Prerequisites

Before running Code Learner, make sure you have the following installed:

1. **Node.js** (version 16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

## Quick Start

### Option 1: Using Command Line

1. Open Command Prompt (cmd) or Terminal
2. Navigate to the project directory:
   ```bash
   cd path/to/dev-dungeon-learn-main
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to: `http://localhost:8080`

### Option 2: Using Batch File (Windows)

1. Double-click `start.bat` in the project folder
2. Wait for installation and server startup
3. Open your browser and go to: `http://localhost:8080`

### Option 3: Using Shell Script (Mac/Linux)

1. Make the script executable:
   ```bash
   chmod +x start.sh
   ```

2. Run the script:
   ```bash
   ./start.sh
   ```

3. Open your browser and go to: `http://localhost:8080`

## PowerShell Execution Policy (Windows)

If you encounter PowerShell execution policy errors, you have two options:

### Option A: Use Command Prompt instead
- Use `cmd` instead of PowerShell
- Run: `npm install` then `npm run dev`

### Option B: Temporarily allow script execution
1. Open PowerShell as Administrator
2. Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
3. Type `Y` to confirm
4. Now you can run npm commands

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run code linting

## Features

✅ **Fully Functional Offline** - No external dependencies required
✅ **Interactive Code Editor** - Write and test code in real-time
✅ **Multi-Language Support** - HTML, CSS, JavaScript, Python, Java, React
✅ **Gamified Learning** - Star ratings and progress tracking
✅ **Responsive Design** - Works on desktop and mobile devices

## Troubleshooting

### Port Already in Use
If port 8080 is busy, the server will automatically use the next available port.

### Installation Issues
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Browser Issues
- Clear browser cache and cookies
- Try a different browser
- Disable browser extensions

## Project Structure

```
dev-dungeon-learn-main/
├── src/
│   ├── components/     # React components
│   ├── data/          # Challenge definitions
│   ├── pages/         # Application pages
│   ├── services/      # Code execution logic
│   └── lib/           # Utility functions
├── public/            # Static assets
├── package.json       # Dependencies and scripts
└── README.md         # Project documentation
```

## Support

If you encounter any issues:
1. Check this setup guide
2. Verify Node.js and npm versions
3. Try the troubleshooting steps above
4. Check the browser console for errors

Happy coding! 🚀