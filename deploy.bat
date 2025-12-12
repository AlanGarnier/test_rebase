@echo off
REM ===========================
REM 🚀 Deploying to API (Windows .bat version)
REM ===========================

echo Deploying to API...

REM Définition des variables
set PROJECT_ID=bonanza-217113
set REGION=europe-west1
set SECRET_NAME=api-dev-alan
set SERVICE_NAME=api-bonanza-alan-v2
set REPOSITORY=api

REM 🔥 Nom de l'image : projet + nom de la branche
set IMAGE_NAME=%REGION%-docker.pkg.dev/%PROJECT_ID%/%REPOSITORY%/image-%SERVICE_NAME%
REM Affichage des variables
echo Image Docker: %IMAGE_NAME%
echo Projet : %PROJECT_ID%

REM 💥 Authentification à Google Cloud
echo Authentification à Google Cloud...
gcloud auth configure-docker %REGION%-docker.pkg.dev

echo ==== TEST DOCKER VERSION ====
docker --version

REM 📦 Construction et push de l'image Docker
echo Construction de l'image Docker : %IMAGE_NAME%
docker build --platform=linux/amd64 -t "%IMAGE_NAME%" .

echo Poussée de l'image vers Artifact Registry...
docker push "%IMAGE_NAME%"

REM 🚀 Déploiement sur Cloud Run
echo "🚀 Déploiement de l'image sur Cloud Run..."
gcloud run deploy "%SERVICE_NAME%" \
  --image "%IMAGE_NAME%" \
  --region "%REGION%" \
  --platform managed \
  --allow-unauthenticated \

pause