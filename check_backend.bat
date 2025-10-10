@echo off
echo Checking if backend is running...
netstat -an | findstr :5000
if %errorlevel% == 0 (
    echo Backend is running on port 5000
) else (
    echo Backend is NOT running - start it with: python backend/run.py
)