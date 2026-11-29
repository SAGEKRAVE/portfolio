@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Use Node.js 20.19+, 22.13+, or 24+. Install a supported Node.js LTS, then run this file again.
  pause
  exit /b 1
)
node scripts\dev-runner.mjs
if errorlevel 1 pause
