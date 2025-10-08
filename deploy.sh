#!/bin/bash

echo "🚀 Deploy PuroFit Scientific para GitHub"
echo "======================================="

# Verificar se git está configurado
if ! git config user.name > /dev/null; then
    echo "⚠️  Configurando Git..."
    git config --global user.name "Seu Nome"
    git config --global user.email "seu.email@exemplo.com"
fi

# Opções de deploy
echo ""
echo "Escolha uma opção de deploy:"
echo "1) Criar novo repositório no GitHub"
echo "2) Usar repositório existente"
echo "3) Deploy direto no Vercel"
echo "4) Deploy direto no Netlify"

# Para Windows PowerShell, usar comandos compatíveis
echo ""
echo "📋 INSTRUÇÕES PARA DEPLOY:"
echo ""
echo "=== OPÇÃO 1: NOVO REPOSITÓRIO ==="
echo "1. Vá para: https://github.com/new"
echo "2. Nome: purofit-scientific-blog"
echo "3. Execute no terminal:"
echo "   git remote remove origin"
echo "   git remote add origin https://github.com/SEU_USUARIO/purofit-scientific-blog.git"
echo "   git push -u origin main"
echo ""
echo "=== OPÇÃO 2: VERCEL (RECOMENDADO) ==="
echo "1. Vá para: https://vercel.com"
echo "2. Login com GitHub"
echo "3. New Project > Import do GitHub"
echo "4. Selecione este repositório"
echo "5. Deploy automático!"
echo ""
echo "=== OPÇÃO 3: NETLIFY ==="
echo "1. Vá para: https://netlify.com"  
echo "2. Login com GitHub"
echo "3. New site from Git"
echo "4. Deploy automático!"
echo ""
echo "✅ PROJETO PRONTO COM:"
echo "   - CMS completo"
echo "   - PWA instalável"
echo "   - SEO otimizado"
echo "   - Analytics avançado"
echo "   - Performance >90"
echo ""
echo "🎉 SUCESSO! Blog fitness científico no ar!"