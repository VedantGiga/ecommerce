@echo off
echo Building for production...
echo.

echo [1/3] Installing dependencies...
npm ci
echo.

echo [2/3] Generating Prisma client...
npm run prisma:generate
echo.

echo [3/3] Building application...
npm run build
echo.

echo Build completed! Files are in the 'dist' directory.
pause