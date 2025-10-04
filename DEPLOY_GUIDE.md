# 🚀 Guia Completo de Deploy - Blog PuroFit

Este guia fornece instruções detalhadas para fazer deploy do seu blog em diferentes ambientes de hospedagem.

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Git configurado
- Conta em serviço de hospedagem (Vercel, Netlify, etc.)

## 🏗️ Preparação para Deploy

### 1. Build do Projeto

```bash
# Instalar dependências
npm install

# Criar versão de produção
npm run build

# Testar versão de produção localmente
npm run preview
```

### 2. Configurações de Ambiente

Crie um arquivo `.env.production` na raiz do projeto:

```env
# Configurações de produção
VITE_APP_TITLE=Blog PuroFit
VITE_APP_DESCRIPTION=Seu guia completo para uma vida fitness
VITE_API_BASE_URL=https://seudominio.com/api
VITE_STORAGE_PREFIX=purofit_blog_
```

## 🌐 Deploy na Vercel (Recomendado)

### Método 1: Via Interface Web

1. Acesse [vercel.com](https://vercel.com)
2. Conecte sua conta GitHub
3. Importe o repositório
4. Configure as variáveis de ambiente
5. Deploy automático!

### Método 2: Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login na Vercel
vercel login

# Deploy
vercel

# Deploy em produção
vercel --prod
```

### Configuração da Vercel (`vercel.json`)

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "VITE_APP_TITLE": "Blog PuroFit",
    "VITE_APP_DESCRIPTION": "Seu guia completo para uma vida fitness"
  }
}
```

## 🚀 Deploy na Netlify

### Via Interface Web

1. Acesse [netlify.com](https://netlify.com)
2. Conecte repositório GitHub
3. Configure build:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Via CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy em produção
netlify deploy --prod
```

### Configuração da Netlify (`netlify.toml`)

```toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[dev]
  command = "npm run dev"
  port = 3000
  publish = "dist"
```

## 🐳 Deploy com Docker

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Copiar arquivos build
COPY --from=build /app/dist /usr/share/nginx/html

# Configuração do Nginx
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Configuração Nginx (`nginx.conf`)

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    sendfile on;
    keepalive_timeout 65;
    
    # Compressão
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/javascript application/javascript application/json;
    
    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;
        
        # Cache para assets estáticos
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # SPA routing
        location / {
            try_files $uri $uri/ /index.html;
        }
        
        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
    }
}
```

### Comandos Docker

```bash
# Build da imagem
docker build -t purofit-blog .

# Executar container
docker run -p 80:80 purofit-blog

# Com docker-compose
docker-compose up -d
```

### Docker Compose (`docker-compose.yml`)

```yaml
version: '3.8'

services:
  blog:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
    environment:
      - NODE_ENV=production
```

## 🌍 Deploy em VPS/Servidor Próprio

### 1. Preparar Servidor

```bash
# Atualizar sistema (Ubuntu/Debian)
sudo apt update && sudo apt upgrade -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar Nginx
sudo apt install nginx -y

# Instalar PM2 (gerenciador de processos)
sudo npm install -g pm2
```

### 2. Configurar Nginx

```nginx
# /etc/nginx/sites-available/purofit-blog
server {
    listen 80;
    server_name seudominio.com www.seudominio.com;
    root /var/www/purofit-blog/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Ativar site
sudo ln -s /etc/nginx/sites-available/purofit-blog /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 3. Deploy do Código

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/purofit-blog.git /var/www/purofit-blog
cd /var/www/purofit-blog

# Instalar dependências
npm ci

# Build
npm run build

# Configurar permissões
sudo chown -R www-data:www-data /var/www/purofit-blog
```

### 4. SSL com Let's Encrypt

```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obter certificado SSL
sudo certbot --nginx -d seudominio.com -d www.seudominio.com

# Renovação automática
sudo crontab -e
# Adicionar: 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔄 CI/CD com GitHub Actions

### `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build
      run: npm run build
      env:
        VITE_APP_TITLE: ${{ secrets.APP_TITLE }}
        VITE_APP_DESCRIPTION: ${{ secrets.APP_DESCRIPTION }}
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
        vercel-args: '--prod'
```

## 📊 Monitoramento e Analytics

### 1. Google Analytics

Adicione no `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 2. Uptime Monitoring

Configure monitoramento com:
- UptimeRobot
- Pingdom
- StatusCake

## 🔒 Segurança

### Headers de Segurança (Nginx)

```nginx
# Adicionar ao bloco server
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
```

### Firewall (UFW)

```bash
# Configurar firewall
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## 🚀 Otimizações de Performance

### 1. Configuração Vite

```js
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['lucide-react', '@radix-ui/react-dialog'],
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

### 2. Service Worker

```js
// public/sw.js
const CACHE_NAME = 'purofit-blog-v1';
const urlsToCache = [
  '/',
  '/static/css/',
  '/static/js/',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

## 📝 Manutenção

### Backup de Dados

```bash
# Script de backup diário
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/var/backups/purofit-blog"

# Criar backup dos dados
mkdir -p $BACKUP_DIR
cp -r /var/www/purofit-blog/dist $BACKUP_DIR/site_$DATE
tar -czf $BACKUP_DIR/backup_$DATE.tar.gz -C /var/www/purofit-blog dist

# Manter apenas 7 dias de backup
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
```

### Atualizações

```bash
# Script de atualização
#!/bin/bash
cd /var/www/purofit-blog

# Backup antes da atualização
git stash

# Atualizar código
git pull origin main

# Instalar novas dependências
npm ci

# Rebuild
npm run build

# Restartar serviços se necessário
sudo systemctl reload nginx
```

## 🆘 Troubleshooting

### Problemas Comuns

1. **Build falha**: Verificar versão do Node.js
2. **404 em rotas**: Configurar SPA routing no servidor
3. **Assets não carregam**: Verificar configuração de MIME types
4. **Performance lenta**: Ativar compressão gzip

### Logs Úteis

```bash
# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Vercel logs
vercel logs

# Netlify logs
netlify logs
```

## 📞 Suporte

Para suporte adicional:
- 📧 Email: suporte@purofit.com
- 🐛 Issues: GitHub Issues
- 📚 Documentação: README.md

---

✅ **Deploy Concluído!** Seu blog está agora rodando em produção com todas as funcionalidades ativas.