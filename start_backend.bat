@echo off
cd backend
:loop
python run.py
echo Backend crashed, restarting in 3 seconds...
timeout /t 3
goto loop