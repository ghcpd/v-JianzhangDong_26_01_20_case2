@echo off
REM =============================================================================
REM TRAVEL PLANNER - START SCRIPT
REM =============================================================================
REM
REM This script starts the Travel Planner application on Windows.
REM It will:
REM   1. Check if Node.js is installed
REM   2. Install dependencies if node_modules doesn't exist
REM   3. Start the development server
REM   4. Automatically open the browser
REM
REM Usage: Double-click this file or run from command prompt
REM =============================================================================

echo.
echo ========================================
echo   Travel Planner - Starting Application
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Recommended version: 18.x or later
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is available
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    if %errorlevel% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
)

echo [INFO] Starting development server...
echo.
echo ========================================
echo   The application will open in your
echo   default browser at:
echo   http://localhost:3000
echo ========================================
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Start the development server
npm start
