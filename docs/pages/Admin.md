# Admin

## Resumo
Componente React Admin do sistema PURO FIT.

## Lógica
Este componente implementa:
- **ComponentLoader()**: Função responsável por funcionalidade específica
- **Admin()**: Função responsável por funcionalidade específica
- **handleInputChange()**: Função responsável por funcionalidade específica
- **handleCategoryChange()**: Função responsável por funcionalidade específica
- **handleSubmit()**: Função responsável por funcionalidade específica
- **newPost()**: Função responsável por funcionalidade específica
- **handlePreview()**: Função responsável por funcionalidade específica

## Variáveis

- `AdvancedEditor = lazy(() => import("@/components/AdvancedEditor"))`
- `MediaLibrary = lazy(() => import("@/components/MediaLibrary"))`
- `CategoryManager = lazy(() => import("@/components/CategoryManager"))`
- `BackupManager = lazy(() => import("@/components/BackupManager"))`
- `ComponentLoader = () => (
  <div className="flex items-center justify-center p-8">
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-600">Carregando componente...</span>
    </div>
  </div>
)`
- `Admin = () => {
  const navigate = useNavigate()`
- `categories = [
    { value: "Treino", color: "bg-primary" },
    { value: "Nutrição", color: "bg-secondary" },
    { value: "Bem-Estar", color: "bg-accent" },
    { value: "Dicas", color: "bg-green-500" },
  ]`
- `images = [
    { value: "/src/assets/post-nutrition.jpg", label: "Nutrição" },
    { value: "/src/assets/post-yoga.jpg", label: "Yoga/Bem-estar" },
    { value: "/src/assets/post-training.jpg", label: "Treino" },
  ]`
- `handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))`
- `handleCategoryChange = (value: string) => {
    const selectedCategory = categories.find(cat => cat.value === value)`
- `handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()`
- `newPost = {
      ...formData,
      date: new Date().toLocaleDateString('pt-BR', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    }`
- `post = addPost(newPost)`
- `handlePreview = () => {
    // Salva temporariamente no localStorage para preview
    localStorage.setItem('preview-post', JSON.stringify({
      ...formData,
      id: 'preview',
      date: new Date().toLocaleDateString('pt-BR', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    }))`

## Dependências

```typescript
import { useState, lazy, Suspense } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, Save, Eye, Plus, Image, FolderTree, Archive, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { usePosts } from "@/hooks/usePosts"
import Header from "@/components/Header"
import { useToast } from "@/hooks/use-toast"
```

## Exemplo de Uso

```tsx
import Admin from '@/components/Admin';

function App() {
  return (
    <Admin
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
