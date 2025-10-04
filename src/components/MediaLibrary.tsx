import React, { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Folder, Plus, Tag, Search, Grid, List, Trash2, Edit2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mediaManager, MediaFile, MediaFolder } from '@/lib/media/MediaManager';
import { useToast } from '@/hooks/use-toast';

interface MediaLibraryProps {
  onSelect?: (file: MediaFile) => void;
  multiple?: boolean;
  selectedFiles?: MediaFile[];
}

const MediaLibrary: React.FC<MediaLibraryProps> = ({ 
  onSelect, 
  multiple = false, 
  selectedFiles = [] 
}) => {
  const { toast } = useToast();
  const [files, setFiles] = useState<MediaFile[]>(mediaManager.getFiles());
  const [folders, setFolders] = useState<MediaFolder[]>(mediaManager.getFolderList());
  const [currentFolder, setCurrentFolder] = useState<string>('root');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedForOperation, setSelectedForOperation] = useState<string[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [uploadTags, setUploadTags] = useState('');
  const [editingFile, setEditingFile] = useState<MediaFile | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refreshData = () => {
    setFiles(mediaManager.getFiles());
    setFolders(mediaManager.getFolderList());
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    try {
      const tags = uploadTags.split(',').map(tag => tag.trim()).filter(Boolean);
      
      for (const file of acceptedFiles) {
        await mediaManager.uploadFile(file, currentFolder, tags);
      }
      
      refreshData();
      toast({
        title: "Upload realizado!",
        description: `${acceptedFiles.length} arquivo(s) enviado(s) com sucesso.`,
      });
      
      setUploadTags('');
      setShowUpload(false);
    } catch (error) {
      toast({
        title: "Erro no upload",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      });
    }
  }, [currentFolder, uploadTags, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: true
  });

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    
    try {
      mediaManager.createFolder(newFolderName, currentFolder);
      refreshData();
      setNewFolderName('');
      setShowCreateFolder(false);
      toast({
        title: "Pasta criada!",
        description: `Pasta "${newFolderName}" criada com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro ao criar pasta",
        description: "Não foi possível criar a pasta.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteFiles = () => {
    selectedForOperation.forEach(id => {
      mediaManager.deleteFile(id);
    });
    
    refreshData();
    setSelectedForOperation([]);
    toast({
      title: "Arquivos excluídos!",
      description: `${selectedForOperation.length} arquivo(s) excluído(s).`,
    });
  };

  const handleUpdateFile = (updates: Partial<MediaFile>) => {
    if (!editingFile) return;
    
    mediaManager.updateFile(editingFile.id, updates);
    refreshData();
    setEditingFile(null);
    toast({
      title: "Arquivo atualizado!",
      description: "Informações do arquivo atualizadas com sucesso.",
    });
  };

  const filteredFiles = searchQuery 
    ? mediaManager.searchFiles(searchQuery)
    : files.filter(file => file.folder === currentFolder);

  const currentFolderData = folders.find(f => f.id === currentFolder);
  const subFolders = folders.filter(f => f.parent === currentFolder);
  
  const breadcrumbs = (): MediaFolder[] => {
    const path: MediaFolder[] = [];
    let current = currentFolderData;
    
    while (current) {
      path.unshift(current);
      current = current.parent ? folders.find(f => f.id === current.parent) : undefined;
    }
    
    return path;
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold">Biblioteca de Mídia</h2>
          <Badge variant="secondary">
            {filteredFiles.length} {filteredFiles.length === 1 ? 'arquivo' : 'arquivos'}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
          </Button>
          
          <Dialog open={showCreateFolder} onOpenChange={setShowCreateFolder}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Folder className="w-4 h-4 mr-2" />
                Nova Pasta
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Nova Pasta</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Nome da pasta..."
                />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateFolder(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleCreateFolder}>Criar Pasta</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={showUpload} onOpenChange={setShowUpload}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload de Imagens</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive ? 'border-primary bg-primary/10' : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  <input {...getInputProps()} />
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  {isDragActive ? (
                    <p className="text-primary">Solte os arquivos aqui...</p>
                  ) : (
                    <div>
                      <p className="text-lg font-medium mb-2">Arraste imagens aqui</p>
                      <p className="text-sm text-gray-500">ou clique para selecionar</p>
                      <p className="text-xs text-gray-400 mt-2">
                        Suporta: JPG, PNG, GIF, WebP (máx. 10MB)
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags (separadas por vírgula)</label>
                  <Input
                    value={uploadTags}
                    onChange={(e) => setUploadTags(e.target.value)}
                    placeholder="exemplo: fitness, nutrição, treino"
                  />
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        {breadcrumbs().map((folder, index) => (
          <React.Fragment key={folder.id}>
            {index > 0 && <span>/</span>}
            <button
              onClick={() => setCurrentFolder(folder.id)}
              className="hover:text-primary"
            >
              {folder.name}
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome, tags, descrição..."
            className="pl-10"
          />
        </div>
        
        {selectedForOperation.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDeleteFiles}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Excluir ({selectedForOperation.length})
          </Button>
        )}
      </div>

      {/* Folders */}
      {!searchQuery && subFolders.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          {subFolders.map((folder) => (
            <button
              key={folder.id}
              onClick={() => setCurrentFolder(folder.id)}
              className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Folder className="w-8 h-8 mb-2 text-blue-500" />
              <span className="text-sm font-medium">{folder.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Files Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              className={`group relative border rounded-lg overflow-hidden cursor-pointer transition-all ${
                selectedFiles.some(f => f.id === file.id) ? 'ring-2 ring-primary' : ''
              } ${selectedForOperation.includes(file.id) ? 'ring-2 ring-destructive' : ''}`}
              onClick={() => onSelect && onSelect(file)}
            >
              <div className="aspect-square relative">
                <img
                  src={file.url}
                  alt={file.alt || file.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay com ações */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingFile(file);
                    }}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(file.url, '_blank');
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>

                {/* Checkbox para seleção múltipla */}
                <input
                  type="checkbox"
                  className="absolute top-2 left-2 z-10"
                  checked={selectedForOperation.includes(file.id)}
                  onChange={(e) => {
                    e.stopPropagation();
                    if (e.target.checked) {
                      setSelectedForOperation([...selectedForOperation, file.id]);
                    } else {
                      setSelectedForOperation(selectedForOperation.filter(id => id !== file.id));
                    }
                  }}
                />
              </div>
              
              <div className="p-2">
                <p className="text-xs font-medium truncate">{file.originalName}</p>
                <p className="text-xs text-gray-500">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
                {file.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {file.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {file.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{file.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              className={`flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                selectedFiles.some(f => f.id === file.id) ? 'bg-primary/10' : ''
              }`}
              onClick={() => onSelect && onSelect(file)}
            >
              <input
                type="checkbox"
                checked={selectedForOperation.includes(file.id)}
                onChange={(e) => {
                  e.stopPropagation();
                  if (e.target.checked) {
                    setSelectedForOperation([...selectedForOperation, file.id]);
                  } else {
                    setSelectedForOperation(selectedForOperation.filter(id => id !== file.id));
                  }
                }}
              />
              
              <img
                src={file.url}
                alt={file.alt || file.name}
                className="w-12 h-12 object-cover rounded"
              />
              
              <div className="flex-1">
                <p className="font-medium">{file.originalName}</p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024).toFixed(1)} KB • {file.width}×{file.height}
                </p>
                {file.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {file.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingFile(file);
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredFiles.length === 0 && (
        <div className="text-center py-12">
          <Upload className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium text-gray-500">Nenhuma imagem encontrada</p>
          <p className="text-sm text-gray-400">
            {searchQuery ? 'Tente uma busca diferente' : 'Faça upload de algumas imagens para começar'}
          </p>
        </div>
      )}

      {/* Edit File Dialog */}
      <Dialog open={editingFile !== null} onOpenChange={(open) => !open && setEditingFile(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Arquivo</DialogTitle>
          </DialogHeader>
          {editingFile && (
            <div className="space-y-4">
              <div className="flex gap-4">
                <img
                  src={editingFile.url}
                  alt={editingFile.alt || editingFile.name}
                  className="w-32 h-32 object-cover rounded"
                />
                <div className="flex-1 space-y-4">
                  <div>
                    <label className="text-sm font-medium">Nome alternativo</label>
                    <Input
                      defaultValue={editingFile.alt || ''}
                      onChange={(e) => setEditingFile({...editingFile, alt: e.target.value})}
                      placeholder="Texto alternativo para acessibilidade"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Descrição</label>
                    <Textarea
                      defaultValue={editingFile.description || ''}
                      onChange={(e) => setEditingFile({...editingFile, description: e.target.value})}
                      placeholder="Descrição do arquivo"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Tags</label>
                    <Input
                      defaultValue={editingFile.tags.join(', ')}
                      onChange={(e) => setEditingFile({
                        ...editingFile, 
                        tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                      })}
                      placeholder="Tags separadas por vírgula"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditingFile(null)}>
                  Cancelar
                </Button>
                <Button onClick={() => handleUpdateFile(editingFile)}>
                  Salvar Alterações
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MediaLibrary;