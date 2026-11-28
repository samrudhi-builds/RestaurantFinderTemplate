@echo off
setlocal
where npm >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 22 before starting Restaurant Finder.
  exit /b 1
)
pushd "%~dp0frontend" || exit /b 1
if not exist "node_modules\react-scripts\bin\react-scripts.js" (
  call npm ci
  if errorlevel 1 (
    popd
    exit /b 1
  )
)
call npm start
set "status=%errorlevel%"
popd
exit /b %status%
