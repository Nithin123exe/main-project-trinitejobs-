@echo off
echo Stopping any existing Flask servers...
taskkill /f /im python.exe 2>nul
timeout /t 2 /nobreak >nul

echo Starting Flask server...
cd backend
python run.py
pause