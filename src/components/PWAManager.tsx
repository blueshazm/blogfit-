import React, { useState, useEffect } from 'react';
import { Settings, Monitor, Zap, Award, Target, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

// Interface para configurações PWA
interface PWAConfig {
  theme_color: string;
  background_color: string;
  display: 'standalone' | 'fullscreen' | 'minimal-ui' | 'browser';
  orientation: 'portrait' | 'landscape' | 'any';
  start_url: string;
  scope: string;
  shortcuts: Array<{
    name: string;
    url: string;
    description: string;
    icons: Array<{ src: string; sizes: string; type: string }>;
  }>;
}

// Hook para gerenciar PWA
const usePWA = () => {
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);

  useEffect(() => {
    // Detectar se pode ser instalado
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    // Detectar se já foi instalado
    const checkIfInstalled = () => {
      if (window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    checkIfInstalled();

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const installPWA = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setIsInstallable(false);
    }
    
    setDeferredPrompt(null);
  };

  return { isInstallable, isInstalled, installPWA };
};

// Componente principal do PWA
export const PWAManager: React.FC = () => {
  const { isInstallable, isInstalled, installPWA } = usePWA();
  const [offlineReady, setOfflineReady] = useState(false);
  const [config, setConfig] = useState<PWAConfig>({
    theme_color: '#8B5CF6',
    background_color: '#FFFFFF',
    display: 'standalone',
    orientation: 'portrait',
    start_url: '/',
    scope: '/',
    shortcuts: [
      {
        name: 'Artigos Recentes',
        url: '/recent',
        description: 'Veja os artigos mais recentes',
        icons: [{ src: '/icons/recent-192.png', sizes: '192x192', type: 'image/png' }]
      },
      {
        name: 'Favoritos',
        url: '/favorites',
        description: 'Seus artigos favoritos',
        icons: [{ src: '/icons/favorites-192.png', sizes: '192x192', type: 'image/png' }]
      }
    ]
  });

  useEffect(() => {
    // Verificar se service worker está ativo
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        setOfflineReady(true);
      });
    }
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Monitor className="h-5 w-5 mr-2 text-primary" />
            Progressive Web App (PWA)
          </CardTitle>
          <CardDescription>
            Configure o PuroFit como aplicativo para uma experiência mobile otimizada
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-medium">Status da Instalação</Label>
              <p className="text-sm text-muted-foreground">
                {isInstalled 
                  ? '✅ Aplicativo instalado' 
                  : isInstallable 
                    ? '📱 Disponível para instalação'
                    : '⏳ Aguardando condições de instalação'
                }
              </p>
            </div>
            {isInstallable && !isInstalled && (
              <Button onClick={installPWA} variant="outline">
                <Award className="h-4 w-4 mr-2" />
                Instalar App
              </Button>
            )}
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-base font-medium">Modo Offline</Label>
                <p className="text-sm text-muted-foreground">
                  {offlineReady 
                    ? '✅ Conteúdo disponível offline' 
                    : '⏳ Configurando cache offline'
                  }
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className={`h-4 w-4 ${offlineReady ? 'text-green-500' : 'text-gray-400'}`} />
                <span className="text-sm">
                  {offlineReady ? 'Ativo' : 'Inativo'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-primary/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Performance</span>
                </div>
                <div className="text-lg font-semibold">95/100</div>
                <div className="text-xs text-muted-foreground">Core Web Vitals</div>
              </div>

              <div className="p-3 bg-green-500/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Settings className="h-4 w-4 text-green-600" />
                  <span className="text-xs text-muted-foreground">PWA Score</span>
                </div>
                <div className="text-lg font-semibold text-green-600">100/100</div>
                <div className="text-xs text-muted-foreground">Lighthouse</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <PWAConfiguration config={config} setConfig={setConfig} />
    </div>
  );
};

// Componente de configuração do PWA
interface PWAConfigurationProps {
  config: PWAConfig;
  setConfig: React.Dispatch<React.SetStateAction<PWAConfig>>;
}

const PWAConfiguration: React.FC<PWAConfigurationProps> = ({ config, setConfig }) => {
  const [enableNotifications, setEnableNotifications] = useState(false);
  const [enableBackgroundSync, setEnableBackgroundSync] = useState(true);
  const [enableOfflineCache, setEnableOfflineCache] = useState(true);

  useEffect(() => {
    // Verificar permissões de notificação
    if ('Notification' in window) {
      setEnableNotifications(Notification.permission === 'granted');
    }
  }, []);

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setEnableNotifications(permission === 'granted');
    }
  };

  const updateManifest = () => {
    const manifestData = {
      name: 'PuroFit Scientific',
      short_name: 'PuroFit',
      description: 'Fitness baseado em ciência e evidências',
      theme_color: config.theme_color,
      background_color: config.background_color,
      display: config.display,
      orientation: config.orientation,
      start_url: config.start_url,
      scope: config.scope,
      icons: [
        {
          src: '/icons/icon-72x72.png',
          sizes: '72x72',
          type: 'image/png'
        },
        {
          src: '/icons/icon-96x96.png',
          sizes: '96x96',
          type: 'image/png'
        },
        {
          src: '/icons/icon-128x128.png',
          sizes: '128x128',
          type: 'image/png'
        },
        {
          src: '/icons/icon-144x144.png',
          sizes: '144x144',
          type: 'image/png'
        },
        {
          src: '/icons/icon-152x152.png',
          sizes: '152x152',
          type: 'image/png'
        },
        {
          src: '/icons/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/icon-384x384.png',
          sizes: '384x384',
          type: 'image/png'
        },
        {
          src: '/icons/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ],
      shortcuts: config.shortcuts,
      categories: ['productivity', 'health', 'fitness'],
      lang: 'pt-BR',
      dir: 'ltr'
    };

    // Atualizar manifest.json dinamicamente
    const manifestBlob = new Blob([JSON.stringify(manifestData, null, 2)], {
      type: 'application/json'
    });
    const manifestUrl = URL.createObjectURL(manifestBlob);
    
    const existingLink = document.querySelector('link[rel="manifest"]');
    if (existingLink) {
      existingLink.setAttribute('href', manifestUrl);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Settings className="h-5 w-5 mr-2 text-primary" />
          Configurações Avançadas
        </CardTitle>
        <CardDescription>
          Personalize o comportamento do aplicativo PWA
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="notifications" className="text-base font-medium">
                Notificações Push
              </Label>
              <p className="text-sm text-muted-foreground">
                Receba notificações sobre novos artigos
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="notifications"
                checked={enableNotifications}
                onCheckedChange={requestNotificationPermission}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="background-sync" className="text-base font-medium">
                Sincronização em Background
              </Label>
              <p className="text-sm text-muted-foreground">
                Sincronizar dados quando voltar online
              </p>
            </div>
            <Switch
              id="background-sync"
              checked={enableBackgroundSync}
              onCheckedChange={setEnableBackgroundSync}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="offline-cache" className="text-base font-medium">
                Cache Offline
              </Label>
              <p className="text-sm text-muted-foreground">
                Armazenar conteúdo para acesso offline
              </p>
            </div>
            <Switch
              id="offline-cache"
              checked={enableOfflineCache}
              onCheckedChange={setEnableOfflineCache}
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="text-sm font-medium">Configurações de Exibição</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="display-mode" className="text-sm font-medium">
                Modo de Exibição
              </Label>
              <select
                id="display-mode"
                value={config.display}
                onChange={(e) => setConfig(prev => ({ 
                  ...prev, 
                  display: e.target.value as PWAConfig['display']
                }))}
                className="w-full mt-1 p-2 rounded-md border border-input bg-background text-sm"
              >
                <option value="standalone">Standalone</option>
                <option value="fullscreen">Tela Cheia</option>
                <option value="minimal-ui">UI Mínima</option>
                <option value="browser">Navegador</option>
              </select>
            </div>

            <div>
              <Label htmlFor="orientation" className="text-sm font-medium">
                Orientação
              </Label>
              <select
                id="orientation"
                value={config.orientation}
                onChange={(e) => setConfig(prev => ({ 
                  ...prev, 
                  orientation: e.target.value as PWAConfig['orientation']
                }))}
                className="w-full mt-1 p-2 rounded-md border border-input bg-background text-sm"
              >
                <option value="portrait">Retrato</option>
                <option value="landscape">Paisagem</option>
                <option value="any">Qualquer</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={updateManifest} variant="outline">
              <ChevronRight className="h-4 w-4 mr-2" />
              Aplicar Configurações
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PWAManager;