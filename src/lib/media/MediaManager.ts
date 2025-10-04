import imageCompression from 'browser-image-compression';
import { v4 as uuidv4 } from 'uuid';

export interface MediaFile {
  id: string;
  name: string;
  originalName: string;
  url: string;
  type: string;
  size: number;
  width?: number;
  height?: number;
  tags: string[];
  folder: string;
  uploadedAt: string;
  alt?: string;
  description?: string;
}

export interface MediaFolder {
  id: string;
  name: string;
  parent?: string;
  createdAt: string;
}

class MediaManager {
  private readonly STORAGE_KEY = 'blog-media';
  private readonly FOLDERS_KEY = 'blog-media-folders';
  private readonly MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  private readonly ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

  private getMediaFiles(): MediaFile[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private getFolders(): MediaFolder[] {
    try {
      const stored = localStorage.getItem(this.FOLDERS_KEY);
      return stored ? JSON.parse(stored) : [
        { id: 'root', name: 'Raiz', createdAt: new Date().toISOString() },
        { id: 'posts', name: 'Posts', parent: 'root', createdAt: new Date().toISOString() },
        { id: 'thumbnails', name: 'Miniaturas', parent: 'root', createdAt: new Date().toISOString() },
      ];
    } catch {
      return [];
    }
  }

  private saveMediaFiles(files: MediaFile[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(files));
  }

  private saveFolders(folders: MediaFolder[]): void {
    localStorage.setItem(this.FOLDERS_KEY, JSON.stringify(folders));
  }

  async uploadFile(
    file: File, 
    folder: string = 'root', 
    tags: string[] = [],
    alt?: string,
    description?: string
  ): Promise<MediaFile> {
    // Validação do arquivo
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      throw new Error(`Tipo de arquivo não suportado. Use: ${this.ALLOWED_TYPES.join(', ')}`);
    }

    if (file.size > this.MAX_FILE_SIZE) {
      throw new Error(`Arquivo muito grande. Máximo: ${this.MAX_FILE_SIZE / 1024 / 1024}MB`);
    }

    try {
      // Otimização da imagem
      const options = {
        maxSizeMB: 2,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        fileType: file.type === 'image/png' ? 'image/png' : 'image/jpeg'
      };

      const compressedFile = await imageCompression(file, options);
      
      // Obter dimensões da imagem
      const dimensions = await this.getImageDimensions(compressedFile);
      
      // Criar URL da imagem
      const url = URL.createObjectURL(compressedFile);
      
      // Criar registro do arquivo
      const mediaFile: MediaFile = {
        id: uuidv4(),
        name: `${Date.now()}_${file.name}`,
        originalName: file.name,
        url,
        type: compressedFile.type,
        size: compressedFile.size,
        width: dimensions.width,
        height: dimensions.height,
        tags,
        folder,
        uploadedAt: new Date().toISOString(),
        alt,
        description
      };

      // Salvar no localStorage
      const files = this.getMediaFiles();
      files.unshift(mediaFile);
      this.saveMediaFiles(files);

      return mediaFile;
    } catch (error) {
      throw new Error(`Erro ao processar imagem: ${error}`);
    }
  }

  private getImageDimensions(file: File): Promise<{width: number, height: number}> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.src = URL.createObjectURL(file);
    });
  }

  async uploadMultipleFiles(
    files: File[], 
    folder: string = 'root', 
    tags: string[] = []
  ): Promise<MediaFile[]> {
    const uploadPromises = files.map(file => 
      this.uploadFile(file, folder, tags)
    );
    
    try {
      return await Promise.all(uploadPromises);
    } catch (error) {
      throw new Error(`Erro no upload múltiplo: ${error}`);
    }
  }

  getFiles(folder?: string, tags?: string[]): MediaFile[] {
    let files = this.getMediaFiles();

    if (folder) {
      files = files.filter(file => file.folder === folder);
    }

    if (tags && tags.length > 0) {
      files = files.filter(file => 
        tags.some(tag => file.tags.includes(tag))
      );
    }

    return files;
  }

  deleteFile(id: string): void {
    const files = this.getMediaFiles();
    const file = files.find(f => f.id === id);
    
    if (file) {
      // Revogar URL do objeto
      URL.revokeObjectURL(file.url);
      
      // Remover do array
      const updatedFiles = files.filter(f => f.id !== id);
      this.saveMediaFiles(updatedFiles);
    }
  }

  updateFile(id: string, updates: Partial<MediaFile>): MediaFile | null {
    const files = this.getMediaFiles();
    const fileIndex = files.findIndex(f => f.id === id);
    
    if (fileIndex === -1) return null;
    
    files[fileIndex] = { ...files[fileIndex], ...updates };
    this.saveMediaFiles(files);
    
    return files[fileIndex];
  }

  // Gerenciamento de pastas
  createFolder(name: string, parent: string = 'root'): MediaFolder {
    const folder: MediaFolder = {
      id: uuidv4(),
      name,
      parent,
      createdAt: new Date().toISOString()
    };

    const folders = this.getFolders();
    folders.push(folder);
    this.saveFolders(folders);

    return folder;
  }

  getFolderList(): MediaFolder[] {
    return this.getFolders();
  }

  deleteFolder(id: string): void {
    if (id === 'root') return; // Não pode deletar pasta raiz

    const folders = this.getFolders();
    const files = this.getMediaFiles();

    // Mover arquivos da pasta para a raiz
    const updatedFiles = files.map(file => 
      file.folder === id ? { ...file, folder: 'root' } : file
    );

    // Remover pasta
    const updatedFolders = folders.filter(f => f.id !== id && f.parent !== id);

    this.saveMediaFiles(updatedFiles);
    this.saveFolders(updatedFolders);
  }

  // Busca avançada
  searchFiles(query: string): MediaFile[] {
    const files = this.getMediaFiles();
    const lowerQuery = query.toLowerCase();

    return files.filter(file => 
      file.name.toLowerCase().includes(lowerQuery) ||
      file.originalName.toLowerCase().includes(lowerQuery) ||
      file.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      file.alt?.toLowerCase().includes(lowerQuery) ||
      file.description?.toLowerCase().includes(lowerQuery)
    );
  }

  // Estatísticas
  getStats() {
    const files = this.getMediaFiles();
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    
    return {
      totalFiles: files.length,
      totalSize,
      totalSizeMB: (totalSize / 1024 / 1024).toFixed(2),
      byType: files.reduce((acc, file) => {
        acc[file.type] = (acc[file.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    };
  }

  // Limpeza de URLs órfãs
  cleanup(): void {
    const files = this.getMediaFiles();
    files.forEach(file => {
      if (file.url.startsWith('blob:')) {
        URL.revokeObjectURL(file.url);
      }
    });
  }
}

export const mediaManager = new MediaManager();