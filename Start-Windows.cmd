@echo off
setlocal
cd /d "%~dp0"
node -e "process.exit(Number(process.versions.node.split('.')[0])>=24 ? 0 : 1)"
if errorlevel 1 (
 echo Install Node.js 24 LTS first, then reopen this file.
 pause
 exit /b 1
)
if not exist "node_modules\.bin\next.cmd" (
 call npm ci --no-fund --no-audit
 if errorlevel 1 (
  pause
  exit /b 1
 )
)
set N8N_LISTEN_ADDRESS=127.0.0.1
set N8N_DIAGNOSTICS_ENABLED=false
set npm_config_legacy_peer_deps=true
start "VIBE CODER n8n" cmd /k "npx --yes n8n@2.50.15 start"
echo Open http://localhost:5678 and import n8n/Ready.json once. Publish it.
echo Open http://localhost:3000/student/enquiry when ready.
call npm run dev
pause
