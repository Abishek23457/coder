# The Code Learner - Troubleshooting Guide

## Common Issues and Solutions

### 🚨 "npm run" shows test error
**Problem**: When running `npm run`, you see a test script error.
**Solution**: This is normal. Use these commands instead:
```bash
npm run dev      # Start the application
npm run start    # Same as dev
npm run validate # Check setup
npm run help     # Show available commands
```

### 🚨 PowerShell Execution Policy Error (Windows)
**Problem**: Cannot run npm commands in PowerShell.
**Solutions**:
1. **Use Command Prompt (cmd) instead of PowerShell**
2. Or temporarily allow scripts:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

### 🚨 "npm: command not found"
**Problem**: npm is not recognized.
**Solution**: Install Node.js from https://nodejs.org/ (includes npm)

### 🚨 Port 8080 already in use
**Problem**: Another application is using port 8080.
**Solution**: Vite will automatically use the next available port (8081, 8082, etc.)

### 🚨 Dependencies installation fails
**Problem**: `npm install` fails with errors.
**Solutions**:
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Delete node_modules and reinstall:
   ```bash
   npm run clean
   ```
3. Use the setup script:
   ```bash
   npm run setup
   ```

### 🚨 Browser shows blank page
**Problem**: Application loads but shows nothing.
**Solutions**:
1. Check browser console for errors (F12)
2. Clear browser cache and cookies
3. Try a different browser
4. Restart the development server

### 🚨 Code execution not working
**Problem**: Challenges don't validate code properly.
**Solution**: This is expected for some languages. The app uses:
- **JavaScript**: Full execution
- **HTML/CSS**: Basic validation
- **Python/Java**: Syntax checking
- All languages support learning and progression

### 🚨 Styling looks broken
**Problem**: CSS/styling doesn't load properly.
**Solutions**:
1. Make sure Tailwind CSS is working:
   ```bash
   npm run validate
   ```
2. Restart the development server
3. Clear browser cache

## Quick Fixes

### Reset Everything
```bash
npm run clean    # Clean install
npm run validate # Check setup
npm run dev      # Start fresh
```

### Check System Requirements
```bash
node --version   # Should be 16+
npm --version    # Should be 8+
npm run validate # Check project setup
```

### Alternative Startup Methods
1. **Windows**: Double-click `start.bat`
2. **Mac/Linux**: `./start.sh`
3. **Browser Guide**: Open `quick-start.html`
4. **Manual**: `npm install && npm run dev`

## Getting Help

1. **Check this troubleshooting guide**
2. **Run the validation script**: `npm run validate`
3. **Check browser console** for JavaScript errors
4. **Verify Node.js version** is 16 or higher
5. **Try a clean installation**: `npm run clean`

## System Requirements

- **Node.js**: Version 16 or higher
- **npm**: Version 8 or higher (comes with Node.js)
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)
- **OS**: Windows, macOS, or Linux

## Still Having Issues?

1. Make sure you're in the correct directory (`dev-dungeon-learn-main`)
2. Check that all files were extracted properly
3. Try running `npm run validate` to diagnose issues
4. Use Command Prompt instead of PowerShell on Windows
5. Restart your computer if all else fails

---

**Remember**: The Code Learner works completely offline once set up. No internet connection is required for learning!