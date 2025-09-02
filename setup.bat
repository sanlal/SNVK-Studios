@echo off
echo ====================================
echo   AI Video Generator Setup (Windows)
echo ====================================
echo.

echo [1/4] Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install root dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install client dependencies
    cd ..
    pause
    exit /b 1
)

cd ..
echo.
echo [3/4] Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install server dependencies
    cd ..
    pause
    exit /b 1
)

cd ..
echo.
echo [4/4] Creating necessary directories...
mkdir server\uploads 2>nul
mkdir server\output 2>nul
mkdir server\temp 2>nul

echo.
echo ====================================
echo   Setup Complete! 
echo ====================================
echo.
echo Next steps:
echo 1. Make sure FFmpeg is installed on your system
echo 2. Run "npm run dev" to start both servers
echo 3. Open http://localhost:3000 in your browser
echo.
echo Note: If you don't have FFmpeg installed:
echo - Download from https://ffmpeg.org/download.html
echo - Or install with Chocolatey: choco install ffmpeg
echo.
pause
