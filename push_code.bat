@echo off
git init
git add .
git commit -m "Initial commit from AI assistant"
git remote add origin https://github.com/Shivampatel0197/ET_GEN_AI.git
git remote set-url origin https://github.com/Shivampatel0197/ET_GEN_AI.git
git branch -M main
git push origin main --force
