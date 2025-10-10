@echo off
echo Stopping any existing Python processes...
taskkill /f /im python.exe 2>nul
timeout /t 2

echo Starting Flask server with CORS fixes...
cd backend
start "Flask Server" python run.py

echo Server is starting...
timeout /t 5

echo Testing connection...
start "" "http://127.0.0.1:5000/api/test"

echo Done! Server should be running on http://127.0.0.1:5000
pause