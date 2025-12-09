@echo off
REM Start MediConnect Application on Windows

echo ========================================
echo   MediConnect - Startup Script
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo ✓ Node.js found

REM Start Backend
echo.
echo 📦 Starting Backend Server...
echo (Keep this window open while using the app)
echo.
cd /d "%~dp0backend"
npm run dev

pause
