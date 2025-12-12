@echo off
echo ==== TEST DOCKER ====
docker --version

echo ==== BUILD TEST IMAGE ====
docker build -t test-image .

IF %ERRORLEVEL% NEQ 0 (
    echo Erreur pendant le build Docker.
    pause
    exit /b 1
)

echo ==== LISTE DES IMAGES ====
docker images

pause
