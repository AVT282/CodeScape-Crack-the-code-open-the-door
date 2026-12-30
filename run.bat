@echo off
setlocal enabledelayedexpansion
echo ============================================
echo   CodeScape - Full-Stack Coding Escape Room
echo ============================================

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js 20+ from https://nodejs.org/
    pause
    exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] npm is not installed or not in PATH.
    pause
    exit /b 1
)

where java >nul 2>nul
if errorlevel 1 (
    echo [WARN] Java 17+ was not detected in PATH.
    echo        The Node.js sandbox server will still run CodeScape locally,
    echo        but Spring Boot backend mode requires Java 17+ and Maven.
)

where mvn >nul 2>nul
if not errorlevel 1 (
    echo [INFO] Maven detected. Building Spring Boot backend...
    pushd backend
    call mvn -q test
    if errorlevel 1 (
        echo [WARN] Backend tests reported issues. Continuing with Node.js full-stack server.
    ) else (
        echo [OK] Spring Boot tests passed!
    )
    popd
)

if not exist node_modules (
    echo [INFO] Installing frontend and server dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo [INFO] Starting CodeScape on http://localhost:3000 ...
start "" http://localhost:3000
call npm run dev
pause
