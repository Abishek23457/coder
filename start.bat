@echo off
title The Code Learner - Quick Start
color 0A
echo.
echo  ========================================
echo   🚀 The Code Learner - Quick Start
echo  ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  ❌ Node.js is not installed!
    echo  Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo  ✅ Node.js found: 
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo  📦 Installing dependencies...
    echo  This may take a few minutes...
    npm install
    if %errorlevel% neq 0 (
        echo  ❌ Failed to install dependencies
        echo  💡 Try opening Command Prompt as Administrator
        echo  💡 Or run: npm cache clean --force
        pause
        exit /b 1
    )
    echo  ✅ Dependencies installed successfully!
) else (
    echo  ✅ Dependencies already installed
)

echo.
echo  🎯 Starting development server...
echo  📱 The application will open at: http://localhost:8080
echo  🔄 Press Ctrl+C to stop the server
echo.

REM Try to open browser after a delay
timeout /t 3 /nobreak >nul
start "" "http://localhost:8080"

REM Start the development server
npm run dev

echo.
echo  👋 Thanks for using The Code Learner!
pause