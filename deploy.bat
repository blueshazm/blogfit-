@echo off
echo 🚀 Deploy PuroFit Scientific para GitHub
echo =======================================

echo.
echo Verificando configuração do Git...
git config user.name >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Configurando Git...
    git config --global user.name "Seu Nome"
    git config --global user.email "seu.email@exemplo.com"
)

echo.
echo 📋 OPÇÕES DE DEPLOY DISPONÍVEIS:
echo.
echo === OPÇÃO 1: CRIAR NOVO REPOSITÓRIO ===
echo 1. Vá para: https://github.com/new
echo 2. Nome: purofit-scientific-blog
echo 3. Descrição: Blog fitness científico completo
echo 4. Execute estes comandos:
echo.
echo    git remote remove origin
echo    git remote add origin https://github.com/SEU_USUARIO/purofit-scientific-blog.git
echo    git push -u origin main
echo.
echo === OPÇÃO 2: DEPLOY VERCEL (RECOMENDADO) ===
echo 1. Vá para: https://vercel.com
echo 2. Login com sua conta GitHub
echo 3. Clique em "New Project"
echo 4. Import do GitHub
echo 5. Selecione este repositório
echo 6. Deploy automático!
echo.
echo === OPÇÃO 3: DEPLOY NETLIFY ===
echo 1. Vá para: https://netlify.com
echo 2. Login com GitHub
echo 3. "New site from Git"
echo 4. Conecte este repositório
echo 5. Deploy automático!
echo.
echo ✅ SEU PROJETO TERÁ:
echo    🎯 CMS completo para gerenciar posts
echo    📱 PWA instalável como app nativo
echo    🔍 SEO otimizado para Google e IAs
echo    📊 Analytics avançado com métricas
echo    ⚡ Performance otimizada ^>90 pontos
echo    🚀 GitHub Actions para monitoramento
echo.
echo 🎉 BLOG FITNESS CIENTÍFICO PRONTO PARA DOMINAR O NICHO!
echo.
pause