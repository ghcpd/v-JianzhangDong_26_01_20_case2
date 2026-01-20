@echo off
setlocal
pushd %~dp0

if not exist node_modules ( 
  echo Installing npm dependencies...
  call npm install
)

echo Starting Vite dev server (http://localhost:5173)...
start "" http://localhost:5173
call npm run dev -- --host

popd
endlocal
