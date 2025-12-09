@echo off
REM Start MediConnect Frontend on Windows

echo ========================================
echo   MediConnect Frontend - Startup Script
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
echo.
echo ⚠️  Make sure Backend is running first!
echo (Run START_BACKEND.bat in another window)
echo.
echo 🌐 Starting Frontend...
echo (Access at http://localhost:5175)
echo.

cd /d "%~dp0frontend"
npm run dev

pause
