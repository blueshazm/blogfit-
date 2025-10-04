# MediaLibrary

## Resumo
Componente React MediaLibrary do sistema PURO FIT.

## Lógica
Este componente implementa:
- **refreshData()**: Função responsável por funcionalidade específica
- **handleCreateFolder()**: Função responsável por funcionalidade específica
- **handleDeleteFiles()**: Função responsável por funcionalidade específica
- **handleUpdateFile()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| onSelect? | (file | Propriedade do componente |
| multiple? | boolean | Propriedade do componente |
| selectedFiles? | MediaFile[] | Propriedade do componente |

## Variáveis

- `fileInputRef = useRef<HTMLInputElement>(null)`
- `refreshData = () => {
    setFiles(mediaManager.getFiles())`
- `onDrop = useCallback(async (acceptedFiles: File[]) => {
    try {
      const tags = uploadTags.split(',').map(tag => tag.trim()).filter(Boolean)`
- `handleCreateFolder = () => {
    if (!newFolderName.trim()) return`
- `handleDeleteFiles = () => {
    selectedForOperation.forEach(id => {
      mediaManager.deleteFile(id)`
- `handleUpdateFile = (updates: Partial<MediaFile>) => {
    if (!editingFile) return`
- `filteredFiles = searchQuery 
    ? mediaManager.searchFiles(searchQuery)
    : files.filter(file => file.folder === currentFolder)`
- `currentFolderData = folders.find(f => f.id === currentFolder)`
- `subFolders = folders.filter(f => f.parent === currentFolder)`
- `breadcrumbs = (): MediaFolder[] => {
    const path: MediaFolder[] = []`
- `current = currentFolderData`

## Dependências

```typescript
import React, { useState, useCallback, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Folder, Plus, Tag, Search, Grid, List, Trash2, Edit2, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { mediaManager, MediaFile, MediaFolder } from '@/lib/media/MediaManager'
import { useToast } from '@/hooks/use-toast'
```

## Exemplo de Uso

```tsx
import MediaLibrary from '@/components/MediaLibrary';

function App() {
  return (
    <MediaLibrary
      onSelect?="valor"
      multiple?="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
