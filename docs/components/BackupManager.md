# BackupManager

## Resumo
Componente React BackupManager do sistema PURO FIT.

## Lógica
Este componente implementa:
- **refreshData()**: Função responsável por funcionalidade específica
- **handleDeleteBackup()**: Função responsável por funcionalidade específica
- **handleUpdateSettings()**: Função responsável por funcionalidade específica
- **handleImportFile()**: Função responsável por funcionalidade específica
- **getStatusColor()**: Função responsável por funcionalidade específica
- **getStatusIcon()**: Função responsável por funcionalidade específica
- **handleSave()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| settings | {
    autoBackup | Propriedade do componente |
| interval | number | Propriedade do componente |
| maxBackups | number | Propriedade do componente |
| includeMedia | boolean | Propriedade do componente |
| compression | boolean | Propriedade do componente |

## Variáveis

- `currentSettings = backupManager.getSettings()`
- `refreshData = () => {
    setHistory(backupManager.getBackupHistoryList())`
- `handleCreateBackup = async (description?: string) => {
    setIsCreatingBackup(true)`
- `backupId = await backupManager.createBackup('manual', description)`
- `handleDownloadBackup = async (backupId?: string, format: 'json' | 'zip' = 'json') => {
    try {
      await backupManager.downloadBackup(backupId, format)`
- `handleRestoreBackup = async () => {
    if (!restoreData.trim()) {
      toast({
        title: "Erro",
        description: "Cole os dados do backup para restaurar.",
        variant: "destructive",
      })`
- `handleDeleteBackup = (backupId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este backup?')) {
      if (backupManager.deleteBackup(backupId)) {
        refreshData()`
- `handleUpdateSettings = (newSettings: {
    autoBackup: boolean`
- `handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]`
- `reader = new FileReader()`
- `content = e.target?.result as string`
- `getStatusColor = (type: string) => {
    return type === 'automatic' ? 'bg-green-500' : 'bg-blue-500'`
- `getStatusIcon = (type: string) => {
    return type === 'automatic' ? <Clock className="w-4 h-4" /> : <Database className="w-4 h-4" />`
- `deleted = backupManager.cleanupOldBackups()`
- `handleSave = () => {
    onSave(formData)`

## Dependências

```typescript
import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { backupManager, BackupHistory } from '@/lib/backup/BackupManager'
import { useToast } from '@/hooks/use-toast'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
```

## Exemplo de Uso

```tsx
import BackupManager from '@/components/BackupManager';

function App() {
  return (
    <BackupManager
      settings="valor"
      interval="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
