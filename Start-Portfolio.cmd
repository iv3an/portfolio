@echo off
setlocal
cd /d "%~dp0"
if exist "%ProgramFiles%\nodejs\npm.cmd" set "PATH=%ProgramFiles%\nodejs;%PATH%"
if not exist "package.json" (
  echo Extract the entire ZIP before running this file.
  pause
  exit /b 1
)
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org/en/download and try again.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
  echo Installing this portfolio's dependencies. The first run needs internet access.
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Once the server is ready, open http://127.0.0.1:3228
echo Keep this window open while viewing. Press Ctrl+C to stop.
call npm.cmd run dev -- --webpack --hostname 127.0.0.1 --port 3228
if errorlevel 1 pause
