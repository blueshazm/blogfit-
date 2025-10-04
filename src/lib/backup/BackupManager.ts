import { format as formatDate } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: string;
  slug: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
  parent?: string;
}

interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

interface MediaFolder {
  id: string;
  name: string;
  parent?: string;
}

interface MediaData {
  files: MediaFile[];
  folders: MediaFolder[];
}

interface Settings {
  [key: string]: unknown;
}

export interface BackupData {
  posts: Post[];
  categories: Category[];
  media: MediaData;
  settings: Settings;
  version: string;
  timestamp: string;
  metadata: {
    totalPosts: number;
    totalCategories: number;
    totalMedia: number;
    backupSize: number;
    userAgent: string;
  };
}

export interface BackupHistory {
  id: string;
  timestamp: string;
  type: 'automatic' | 'manual';
  size: number;
  description?: string;
  version: string;
}

class BackupManager {
  private readonly BACKUP_HISTORY_KEY = 'blog-backup-history';
  private readonly SETTINGS_KEY = 'blog-backup-settings';
  private readonly VERSION = '1.0.0';
  private backupInterval: NodeJS.Timeout | null = null;

  private getBackupSettings() {
    try {
      const stored = localStorage.getItem(this.SETTINGS_KEY);
      return stored ? JSON.parse(stored) : {
        autoBackup: true,
        interval: 24, // horas
        maxBackups: 10,
        includeMedia: true,
        compression: true,
        lastAutoBackup: null,
      };
    } catch {
      return {
        autoBackup: true,
        interval: 24,
        maxBackups: 10,
        includeMedia: true,
        compression: true,
        lastAutoBackup: null,
      };
    }
  }

  private saveBackupSettings(settings: Settings) {
    localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings));
  }

  private getBackupHistory(): BackupHistory[] {
    try {
      const stored = localStorage.getItem(this.BACKUP_HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveBackupHistory(history: BackupHistory[]) {
    localStorage.setItem(this.BACKUP_HISTORY_KEY, JSON.stringify(history));
  }

  private generateBackupData(): BackupData {
    // Coletar dados de todas as fontes
    const posts = JSON.parse(localStorage.getItem('blog-posts') || '[]');
    const categories = JSON.parse(localStorage.getItem('blog-categories') || '[]');
    const media = JSON.parse(localStorage.getItem('blog-media') || '[]');
    const mediaFolders = JSON.parse(localStorage.getItem('blog-media-folders') || '[]');
    
    const settings = {
      backup: this.getBackupSettings(),
      general: JSON.parse(localStorage.getItem('blog-settings') || '{}'),
    };

    const backupData: BackupData = {
      posts,
      categories,
      media: {
        files: media,
        folders: mediaFolders,
      },
      settings,
      version: this.VERSION,
      timestamp: new Date().toISOString(),
      metadata: {
        totalPosts: posts.length,
        totalCategories: categories.length,
        totalMedia: media.length,
        backupSize: 0, // Será calculado após serialização
        userAgent: navigator.userAgent,
      },
    };

    // Calcular tamanho do backup
    const jsonString = JSON.stringify(backupData);
    backupData.metadata.backupSize = new Blob([jsonString]).size;

    return backupData;
  }

  async createBackup(type: 'automatic' | 'manual' = 'manual', description?: string): Promise<string> {
    try {
      const backupData = this.generateBackupData();
      const settings = this.getBackupSettings();
      
      // Criar histórico do backup
      const backupHistory: BackupHistory = {
        id: `backup_${Date.now()}`,
        timestamp: backupData.timestamp,
        type,
        size: backupData.metadata.backupSize,
        description,
        version: this.VERSION,
      };

      // Salvar no histórico
      const history = this.getBackupHistory();
      history.unshift(backupHistory);
      
      // Manter apenas os últimos N backups
      if (history.length > settings.maxBackups) {
        history.splice(settings.maxBackups);
      }
      
      this.saveBackupHistory(history);

      // Salvar backup no localStorage (para recuperação rápida)
      localStorage.setItem(`backup_${backupHistory.id}`, JSON.stringify(backupData));

      // Atualizar configurações
      if (type === 'automatic') {
        const updatedSettings = { ...settings, lastAutoBackup: new Date().toISOString() };
        this.saveBackupSettings(updatedSettings);
      }

      return backupHistory.id;
    } catch (error) {
      throw new Error(`Erro ao criar backup: ${error}`);
    }
  }

  async downloadBackup(backupId?: string, format: 'json' | 'zip' = 'json'): Promise<void> {
    try {
      let backupData: BackupData;
      
      if (backupId) {
        const stored = localStorage.getItem(`backup_${backupId}`);
        if (!stored) throw new Error('Backup não encontrado');
        backupData = JSON.parse(stored);
      } else {
        backupData = this.generateBackupData();
      }

      const timestamp = formatDate(new Date(backupData.timestamp), 'yyyy-MM-dd_HH-mm-ss');
      
      if (format === 'json') {
        // Download como JSON
        const jsonString = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        saveAs(blob, `backup_blog_${timestamp}.json`);
      } else {
        // Download como ZIP
        const zip = new JSZip();
        
        // Adicionar arquivos principais
        zip.file('backup.json', JSON.stringify(backupData, null, 2));
        zip.file('posts.json', JSON.stringify(backupData.posts, null, 2));
        zip.file('categories.json', JSON.stringify(backupData.categories, null, 2));
        zip.file('media.json', JSON.stringify(backupData.media, null, 2));
        zip.file('settings.json', JSON.stringify(backupData.settings, null, 2));
        
        // Adicionar readme
        const readme = `
# Backup do Blog - ${formatDate(new Date(backupData.timestamp), 'dd/MM/yyyy HH:mm')}

## Informações do Backup
- Versão: ${backupData.version}
- Data: ${backupData.timestamp}
- Posts: ${backupData.metadata.totalPosts}
- Categorias: ${backupData.metadata.totalCategories}
- Arquivos de mídia: ${backupData.metadata.totalMedia}
- Tamanho: ${(backupData.metadata.backupSize / 1024).toFixed(2)} KB

## Como Restaurar
1. Acesse a página de administração do blog
2. Vá para Configurações > Backup
3. Clique em "Importar Backup"
4. Selecione o arquivo backup.json
5. Confirme a restauração

## Estrutura dos Arquivos
- backup.json: Backup completo (use este para restauração)
- posts.json: Apenas os posts
- categories.json: Apenas as categorias
- media.json: Apenas os arquivos de mídia
- settings.json: Apenas as configurações
`;
        
        zip.file('README.md', readme);
        
        // Gerar e baixar ZIP
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, `backup_blog_${timestamp}.zip`);
      }
    } catch (error) {
      throw new Error(`Erro ao baixar backup: ${error}`);
    }
  }

  async restoreBackup(backupData: string | BackupData): Promise<void> {
    try {
      let data: BackupData;
      
      if (typeof backupData === 'string') {
        data = JSON.parse(backupData);
      } else {
        data = backupData;
      }

      // Validar estrutura do backup
      if (!data.version || !data.timestamp || !data.posts || !data.categories) {
        throw new Error('Formato de backup inválido');
      }

      // Criar backup atual antes da restauração
      await this.createBackup('manual', 'Backup automático antes da restauração');

      // Restaurar dados
      localStorage.setItem('blog-posts', JSON.stringify(data.posts));
      localStorage.setItem('blog-categories', JSON.stringify(data.categories));
      
      if (data.media && data.media.files) {
        localStorage.setItem('blog-media', JSON.stringify(data.media.files));
      }
      
      if (data.media && data.media.folders) {
        localStorage.setItem('blog-media-folders', JSON.stringify(data.media.folders));
      }
      
      if (data.settings) {
        if (data.settings.general) {
          localStorage.setItem('blog-settings', JSON.stringify(data.settings.general));
        }
        if (data.settings.backup) {
          if (data.settings.backup) {
            this.saveBackupSettings(data.settings.backup as Settings);
          }
        }
      }

      // Registrar restauração no histórico
      const restoreHistory: BackupHistory = {
        id: `restore_${Date.now()}`,
        timestamp: new Date().toISOString(),
        type: 'manual',
        size: 0,
        description: `Restauração do backup de ${formatDate(new Date(data.timestamp), 'dd/MM/yyyy HH:mm')}`,
        version: data.version,
      };

      const history = this.getBackupHistory();
      history.unshift(restoreHistory);
      this.saveBackupHistory(history);

    } catch (error) {
      throw new Error(`Erro ao restaurar backup: ${error}`);
    }
  }

  startAutoBackup(): void {
    const settings = this.getBackupSettings();
    
    if (!settings.autoBackup) return;

    // Limpar intervalo existente
    if (this.backupInterval) {
      clearInterval(this.backupInterval);
    }

    // Configurar novo intervalo
    const intervalMs = settings.interval * 60 * 60 * 1000; // Converter horas para ms
    
    this.backupInterval = setInterval(async () => {
      try {
        await this.createBackup('automatic', 'Backup automático agendado');
        console.log('Backup automático criado com sucesso');
      } catch (error) {
        console.error('Erro no backup automático:', error);
      }
    }, intervalMs);

    // Verificar se precisa fazer backup inicial
    const lastBackup = settings.lastAutoBackup;
    if (!lastBackup || Date.now() - new Date(lastBackup).getTime() > intervalMs) {
      // Fazer backup inicial após 1 minuto
      setTimeout(async () => {
        try {
          await this.createBackup('automatic', 'Backup automático inicial');
        } catch (error) {
          console.error('Erro no backup automático inicial:', error);
        }
      }, 60000);
    }
  }

  stopAutoBackup(): void {
    if (this.backupInterval) {
      clearInterval(this.backupInterval);
      this.backupInterval = null;
    }
  }

  getBackupHistoryList(): BackupHistory[] {
    return this.getBackupHistory();
  }

  deleteBackup(backupId: string): boolean {
    try {
      // Remover do localStorage
      localStorage.removeItem(`backup_${backupId}`);
      
      // Remover do histórico
      const history = this.getBackupHistory();
      const updatedHistory = history.filter(backup => backup.id !== backupId);
      this.saveBackupHistory(updatedHistory);
      
      return true;
    } catch {
      return false;
    }
  }

  updateSettings(newSettings: Partial<Settings>): void {
    const currentSettings = this.getBackupSettings();
    const updatedSettings = { ...currentSettings, ...newSettings };
    this.saveBackupSettings(updatedSettings);

    // Reiniciar backup automático se as configurações mudaram
    if (updatedSettings.autoBackup) {
      this.startAutoBackup();
    } else {
      this.stopAutoBackup();
    }
  }

  getSettings() {
    return this.getBackupSettings();
  }

  getStats() {
    const history = this.getBackupHistory();
    const settings = this.getBackupSettings();
    
    const totalBackups = history.length;
    const automaticBackups = history.filter(b => b.type === 'automatic').length;
    const manualBackups = history.filter(b => b.type === 'manual').length;
    const totalSize = history.reduce((sum, backup) => sum + backup.size, 0);
    
    const lastBackup = history[0];
    const nextAutoBackup = settings.lastAutoBackup 
      ? new Date(new Date(settings.lastAutoBackup).getTime() + (settings.interval * 60 * 60 * 1000))
      : null;

    return {
      totalBackups,
      automaticBackups,
      manualBackups,
      totalSize,
      totalSizeMB: (totalSize / 1024 / 1024).toFixed(2),
      lastBackup: lastBackup ? {
        date: lastBackup.timestamp,
        type: lastBackup.type,
        size: lastBackup.size,
      } : null,
      nextAutoBackup: nextAutoBackup ? nextAutoBackup.toISOString() : null,
      autoBackupEnabled: settings.autoBackup,
      interval: settings.interval,
    };
  }

  // Limpeza de backups antigos
  cleanupOldBackups(): number {
    const settings = this.getBackupSettings();
    const history = this.getBackupHistory();
    
    if (history.length <= settings.maxBackups) return 0;
    
    const toDelete = history.slice(settings.maxBackups);
    let deletedCount = 0;
    
    toDelete.forEach(backup => {
      if (this.deleteBackup(backup.id)) {
        deletedCount++;
      }
    });
    
    return deletedCount;
  }

  // Exportar configurações
  exportSettings(): string {
    const settings = this.getBackupSettings();
    const history = this.getBackupHistory();
    
    return JSON.stringify({
      settings,
      history,
      exportedAt: new Date().toISOString(),
    }, null, 2);
  }

  // Importar configurações
  importSettings(settingsJson: string): boolean {
    try {
      const data = JSON.parse(settingsJson);
      
      if (data.settings) {
        this.saveBackupSettings(data.settings);
      }
      
      if (data.history) {
        this.saveBackupHistory(data.history);
      }
      
      return true;
    } catch {
      return false;
    }
  }
}

export const backupManager = new BackupManager();