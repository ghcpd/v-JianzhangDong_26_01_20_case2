@echo off
REM Travel Planner - Startup Script
REM This script installs dependencies (if needed) and starts the development server

echo ========================================
echo   Travel Planner - Trip Organizer
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies.
        echo Please ensure Node.js and npm are installed.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
)

echo Starting development server...
echo The application will open in your default browser.
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Start the development server
call npm run dev

pause
