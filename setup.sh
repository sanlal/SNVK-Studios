#!/bin/bash

echo "===================================="
echo "  AI Video Generator Setup (Unix/Mac)"
echo "===================================="
echo

echo "[1/4] Installing root dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install root dependencies"
    exit 1
fi

echo
echo "[2/4] Installing client dependencies..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install client dependencies"
    exit 1
fi

cd ..
echo
echo "[3/4] Installing server dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install server dependencies"
    exit 1
fi

cd ..
echo
echo "[4/4] Creating necessary directories..."
mkdir -p server/uploads
mkdir -p server/output
mkdir -p server/temp

echo
echo "===================================="
echo "  Setup Complete!"
echo "===================================="
echo
echo "Next steps:"
echo "1. Make sure FFmpeg is installed on your system"
echo "2. Run 'npm run dev' to start both servers"
echo "3. Open http://localhost:3000 in your browser"
echo
echo "Note: If you don't have FFmpeg installed:"
echo "macOS: brew install ffmpeg"
echo "Ubuntu: sudo apt install ffmpeg"
echo "CentOS: sudo yum install ffmpeg"
echo
