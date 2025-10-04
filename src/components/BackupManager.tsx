import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Upload, 
  RefreshCw, 
  Settings, 
  Clock, 
  Database, 
  Shield, 
  Trash2,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Calendar,
  HardDrive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { backupManager, BackupHistory } from '@/lib/backup/BackupManager';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const BackupManager: React.FC = () => {
  const { toast } = useToast();
  const [history, setHistory] = useState<BackupHistory[]>([]);
  const [stats, setStats] = useState<{
    totalBackups: number;
    automaticBackups: number;
    manualBackups: number;
    totalSize: number;
    totalSizeMB: string;
    lastBackup: { date: string; type: string; size: number } | null;
    nextAutoBackup: string | null;
    autoBackupEnabled: boolean;
    interval: number;
  }>({
    totalBackups: 0,
    automaticBackups: 0,
    manualBackups: 0,
    totalSize: 0,
    totalSizeMB: '0',
    lastBackup: null,
    nextAutoBackup: null,
    autoBackupEnabled: false,
    interval: 24
  });
  const [settings, setSettings] = useState<{
    autoBackup: boolean;
    interval: number;
    maxBackups: number;
    includeMedia: boolean;
    compression: boolean;
    lastAutoBackup: string | null;
  }>({
    autoBackup: true,
    interval: 24,
    maxBackups: 10,
    includeMedia: true,
    compression: true,
    lastAutoBackup: null
  });
  const [showSettings, setShowSettings] = useState(false);
  const [showRestore, setShowRestore] = useState(false);
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreData, setRestoreData] = useState('');

  useEffect(() => {
    refreshData();
    // Iniciar backup automático se estiver habilitado
    const currentSettings = backupManager.getSettings();
    if (currentSettings.autoBackup) {
      backupManager.startAutoBackup();
    }
  }, []);

  const refreshData = () => {
    setHistory(backupManager.getBackupHistoryList());
    setStats(backupManager.getStats());
    setSettings(backupManager.getSettings());
  };

  const handleCreateBackup = async (description?: string) => {
    setIsCreatingBackup(true);
    try {
      const backupId = await backupManager.createBackup('manual', description);
      refreshData();
      
      toast({
        title: "Backup criado!",
        description: "Backup manual criado com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro ao criar backup",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      });
    } finally {
      setIsCreatingBackup(false);
    }
  };

  const handleDownloadBackup = async (backupId?: string, format: 'json' | 'zip' = 'json') => {
    try {
      await backupManager.downloadBackup(backupId, format);
      
      toast({
        title: "Download iniciado!",
        description: `Backup ${format.toUpperCase()} será baixado em breve.`,
      });
    } catch (error) {
      toast({
        title: "Erro no download",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      });
    }
  };

  const handleRestoreBackup = async () => {
    if (!restoreData.trim()) {
      toast({
        title: "Erro",
        description: "Cole os dados do backup para restaurar.",
        variant: "destructive",
      });
      return;
    }

    setIsRestoring(true);
    try {
      await backupManager.restoreBackup(restoreData);
      refreshData();
      setShowRestore(false);
      setRestoreData('');
      
      toast({
        title: "Restauração concluída!",
        description: "Backup restaurado com sucesso. Recarregue a página para ver as alterações.",
      });
      
      // Recarregar a página após 2 segundos
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      toast({
        title: "Erro na restauração",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      });
    } finally {
      setIsRestoring(false);
    }
  };

  const handleDeleteBackup = (backupId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este backup?')) {
      if (backupManager.deleteBackup(backupId)) {
        refreshData();
        toast({
          title: "Backup excluído!",
          description: "Backup removido com sucesso.",
        });
      } else {
        toast({
          title: "Erro",
          description: "Não foi possível excluir o backup.",
          variant: "destructive",
        });
      }
    }
  };

  const handleUpdateSettings = (newSettings: {
    autoBackup: boolean;
    interval: number;
    maxBackups: number;
    includeMedia: boolean;
    compression: boolean;
  }) => {
    backupManager.updateSettings(newSettings);
    setSettings({ ...settings, ...newSettings });
    refreshData();
    
    toast({
      title: "Configurações salvas!",
      description: "Configurações de backup atualizadas.",
    });
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        setRestoreData(content);
        setShowRestore(true);
      } catch (error) {
        toast({
          title: "Erro ao ler arquivo",
          description: "Não foi possível ler o arquivo de backup.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const getStatusColor = (type: string) => {
    return type === 'automatic' ? 'bg-green-500' : 'bg-blue-500';
  };

  const getStatusIcon = (type: string) => {
    return type === 'automatic' ? <Clock className="w-4 h-4" /> : <Database className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sistema de Backup</h1>
          <p className="text-gray-600 mt-1">
            Gerencie backups automáticos e manuais do seu blog
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Configurações
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Configurações de Backup</DialogTitle>
              </DialogHeader>
              <BackupSettings
                settings={settings}
                onSave={handleUpdateSettings}
                onCancel={() => setShowSettings(false)}
              />
            </DialogContent>
          </Dialog>

          <Dialog open={showRestore} onOpenChange={setShowRestore}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Restaurar
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Restaurar Backup</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Atenção:</strong> A restauração irá substituir todos os dados atuais. 
                    Um backup automático será criado antes da restauração.
                  </AlertDescription>
                </Alert>
                
                <div className="space-y-2">
                  <Label>Dados do Backup (JSON)</Label>
                  <Textarea
                    value={restoreData}
                    onChange={(e) => setRestoreData(e.target.value)}
                    placeholder="Cole aqui o conteúdo do arquivo de backup..."
                    rows={10}
                    className="font-mono text-sm"
                  />
                </div>
                
                <div className="flex justify-between">
                  <label className="cursor-pointer">
                    <Button variant="outline" asChild>
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        Carregar Arquivo
                      </span>
                    </Button>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowRestore(false)}
                      disabled={isRestoring}
                    >
                      Cancelar
                    </Button>
                    <Button 
                      onClick={handleRestoreBackup}
                      disabled={isRestoring || !restoreData.trim()}
                    >
                      {isRestoring && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                      Restaurar
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button 
            size="sm" 
            onClick={() => handleCreateBackup()}
            disabled={isCreatingBackup}
          >
            {isCreatingBackup ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Download className="w-4 h-4 mr-2" />
            )}
            Criar Backup
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Backups</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBackups || 0}</div>
            <p className="text-xs text-muted-foreground">
              {stats.automaticBackups || 0} automáticos • {stats.manualBackups || 0} manuais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Espaço Usado</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSizeMB || 0} MB</div>
            <p className="text-xs text-muted-foreground">
              Dados de backup armazenados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Último Backup</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.lastBackup ? (
                format(new Date(stats.lastBackup.date), 'dd/MM', { locale: ptBR })
              ) : 'Nenhum'}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.lastBackup ? 
                `${stats.lastBackup.type} • ${(stats.lastBackup.size / 1024).toFixed(1)} KB` : 
                'Crie seu primeiro backup'
              }
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Backup Automático</CardTitle>
            {stats.autoBackupEnabled ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.autoBackupEnabled ? 'Ativo' : 'Inativo'}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.autoBackupEnabled ? 
                `A cada ${stats.interval}h` : 
                'Configure para ativar'
              }
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-500" />
          <span className="font-medium">Ações Rápidas:</span>
        </div>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleDownloadBackup(undefined, 'json')}
        >
          <Download className="w-4 h-4 mr-2" />
          Backup Atual (JSON)
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleDownloadBackup(undefined, 'zip')}
        >
          <Download className="w-4 h-4 mr-2" />
          Backup Atual (ZIP)
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => {
            const deleted = backupManager.cleanupOldBackups();
            if (deleted > 0) {
              refreshData();
              toast({
                title: "Limpeza concluída!",
                description: `${deleted} backup(s) antigo(s) removido(s).`,
              });
            } else {
              toast({
                title: "Nenhuma limpeza necessária",
                description: "Todos os backups estão dentro do limite configurado.",
              });
            }
          }}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Limpar Antigos
        </Button>
      </div>

      {/* Backup History */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Backups</CardTitle>
          <CardDescription>
            Lista de todos os backups criados, ordenados por data
          </CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-8">
              <Database className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-500 mb-2">Nenhum backup encontrado</p>
              <p className="text-sm text-gray-400 mb-4">
                Crie seu primeiro backup para garantir a segurança dos seus dados
              </p>
              <Button onClick={() => handleCreateBackup()}>
                <Download className="w-4 h-4 mr-2" />
                Criar Primeiro Backup
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {history.map((backup) => (
                <div
                  key={backup.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full text-white ${getStatusColor(backup.type)}`}>
                      {getStatusIcon(backup.type)}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">
                          {format(new Date(backup.timestamp), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                        </h3>
                        <Badge variant="secondary">
                          {backup.type === 'automatic' ? 'Automático' : 'Manual'}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        {backup.description || 'Sem descrição'} • {(backup.size / 1024).toFixed(1)} KB
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadBackup(backup.id, 'json')}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteBackup(backup.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

interface BackupSettingsProps {
  settings: {
    autoBackup: boolean;
    interval: number;
    maxBackups: number;
    includeMedia: boolean;
    compression: boolean;
  };
  onSave: (settings: {
    autoBackup: boolean;
    interval: number;
    maxBackups: number;
    includeMedia: boolean;
    compression: boolean;
  }) => void;
  onCancel: () => void;
}

const BackupSettings: React.FC<BackupSettingsProps> = ({ settings, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    autoBackup: settings.autoBackup ?? false,
    interval: settings.interval ?? 24,
    maxBackups: settings.maxBackups ?? 10,
    includeMedia: settings.includeMedia ?? true,
    compression: settings.compression ?? true,
  });

  const handleSave = () => {
    onSave(formData);
    onCancel();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="autoBackup">Backup Automático</Label>
            <p className="text-sm text-gray-600">
              Criar backups automaticamente em intervalos regulares
            </p>
          </div>
          <Switch
            id="autoBackup"
            checked={formData.autoBackup}
            onCheckedChange={(checked) => setFormData({...formData, autoBackup: checked})}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="interval">Intervalo (horas)</Label>
          <Select 
            value={formData.interval.toString()} 
            onValueChange={(value) => setFormData({...formData, interval: parseInt(value)})}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 hora</SelectItem>
              <SelectItem value="6">6 horas</SelectItem>
              <SelectItem value="12">12 horas</SelectItem>
              <SelectItem value="24">24 horas (diário)</SelectItem>
              <SelectItem value="168">168 horas (semanal)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxBackups">Máximo de Backups</Label>
          <Input
            id="maxBackups"
            type="number"
            min="1"
            max="50"
            value={formData.maxBackups}
            onChange={(e) => setFormData({...formData, maxBackups: parseInt(e.target.value) || 10})}
          />
          <p className="text-sm text-gray-600">
            Backups mais antigos serão removidos automaticamente
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="includeMedia">Incluir Arquivos de Mídia</Label>
            <p className="text-sm text-gray-600">
              Incluir imagens e outros arquivos de mídia no backup
            </p>
          </div>
          <Switch
            id="includeMedia"
            checked={formData.includeMedia}
            onCheckedChange={(checked) => setFormData({...formData, includeMedia: checked})}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="compression">Compressão</Label>
            <p className="text-sm text-gray-600">
              Comprimir backups para economizar espaço (formato ZIP)
            </p>
          </div>
          <Switch
            id="compression"
            checked={formData.compression}
            onCheckedChange={(checked) => setFormData({...formData, compression: checked})}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button onClick={handleSave}>
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
};

export default BackupManager;