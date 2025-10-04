# AdvancedEditor

## Resumo
Componente React AdvancedEditor do sistema PURO FIT.

## Lógica
Este componente implementa:
- **handleEditorChange()**: Função responsável por funcionalidade específica
- **insertImage()**: Função responsável por funcionalidade específica
- **insertTable()**: Função responsável por funcionalidade específica
- **insertList()**: Função responsável por funcionalidade específica
- **editorConfig()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| value | string | Propriedade do componente |
| onChange | (value | Propriedade do componente |
| placeholder? | string | Propriedade do componente |
| height? | number | Propriedade do componente |
| onSave? | () => void | Propriedade do componente |

## Variáveis

- `editorRef = useRef<{ 
    execCommand: (command: string) => void`
- `handleEditorChange = (content: string) => {
    setHtmlContent(content)`
- `insertImage = (file: MediaFile) => {
    if (editorRef.current) {
      const imageHtml = `<img src="${file.url}" alt="${file.alt || file.originalName}" style="max-width: 100%`
- `insertTable = () => {
    if (editorRef.current) {
      const tableHtml = `
        <table style="border-collapse: collapse`
- `insertList = (type: 'ul' | 'ol') => {
    if (editorRef.current) {
      const listHtml = type === 'ul' 
        ? '<ul><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul>'
        : '<ol><li>Item 1</li><li>Item 2</li><li>Item 3</li></ol>'`
- `editorConfig = {
    apiKey: import.meta.env.VITE_TINYMCE_API_KEY || '8qvlone3y5v7d00krgy292batvlguuxpatlzst010ou9a5cl',
    height: isFullscreen ? '90vh' : height,
    menubar: true,
    plugins: [
      'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
      'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
      'insertdatetime', 'media', 'table', 'help', 'wordcount', 'emoticons',
      'template', 'codesample', 'hr', 'pagebreak', 'nonbreaking', 'toc',
      'imagetools', 'textpattern', 'noneditable', 'quickbars', 'accordion'
    ],
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | ' +
             'link image media table mergetags | addcomment showcomments | ' +
             'spellcheckdialog a11ycheck typography | align lineheight | ' +
             'checklist numlist bullist indent outdent | emoticons charmap | ' +
             'removeformat | fullscreen preview | accordion',
    content_style: `
      body { 
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`
- `blob = blobInfo.blob()`
- `reader = new FileReader()`

## Dependências

```typescript
import React, { useState, useRef, useEffect } from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import MediaLibrary from './MediaLibrary'
import { MediaFile } from '@/lib/media/MediaManager'
```

## Exemplo de Uso

```tsx
import AdvancedEditor from '@/components/AdvancedEditor';

function App() {
  return (
    <AdvancedEditor
      value="valor"
      onChange="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
