@echo off
REM Gatherly - Push to GitHub Script (Windows)
REM This script will push your project to GitHub

echo 🚀 Pushing Gatherly to GitHub...
echo.

REM Step 1: Initialize Git
echo 📦 Step 1: Initializing Git repository...
git init
echo ✅ Git initialized
echo.

REM Step 2: Add remote repository
echo 🔗 Step 2: Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/siddugarlapati/gatherly_application_powered-by-Aiza.git
echo ✅ Remote added
echo.

REM Step 3: Add all files
echo 📁 Step 3: Adding all files...
git add .
echo ✅ Files added
echo.

REM Step 4: Commit changes
echo 💾 Step 4: Committing changes...
git commit -m "feat: Complete Gatherly application with AI, games, whiteboard, and scheduling features"
echo ✅ Changes committed
echo.

REM Step 5: Rename branch to main
echo 🌿 Step 5: Setting branch to main...
git branch -M main
echo ✅ Branch set to main
echo.

REM Step 6: Push to GitHub
echo ⬆️  Step 6: Pushing to GitHub...
git push -u origin main --force
echo ✅ Pushed to GitHub!
echo.

echo 🎉 Success! Your project is now on GitHub!
echo 📍 Visit: https://github.com/siddugarlapati/gatherly_application_powered-by-Aiza
echo.
pause
