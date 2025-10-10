@echo off
echo Stopping Flask server...
taskkill /f /im python.exe 2>nul
timeout /t 2

echo Starting Flask server...
cd backend
start "Flask Server" python run.py

echo Waiting for server to start...
timeout /t 5

echo Opening test in browser...
start "" "http://127.0.0.1:5000/api/test"

echo Done! Check if you see JSON data in the browser.
pause