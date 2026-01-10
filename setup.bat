@echo off
echo ========================================
echo E-COMMERCE APPLICATION SETUP
echo ========================================
echo.

echo [1/5] Cleaning up old files...
if exist node_modules rmdir /s /q node_modules
if exist dist rmdir /s /q dist
echo Done.
echo.

echo [2/5] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Done.
echo.

echo [3/5] Generating Prisma client...
npm run prisma:generate
if %errorlevel% neq 0 (
    echo ERROR: Failed to generate Prisma client
    pause
    exit /b 1
)
echo Done.
echo.

echo [4/5] Setting up database...
npm run prisma:push
if %errorlevel% neq 0 (
    echo ERROR: Failed to setup database
    pause
    exit /b 1
)
echo Done.
echo.

echo [5/5] Starting application...
echo Frontend will be available at: http://localhost:5173
echo Backend will be available at: http://localhost:3001
echo.
echo Admin credentials:
echo Email: admin@mergvel.com
echo Password: admin123
echo.
echo Press Ctrl+C to stop the application
echo.
npm run dev