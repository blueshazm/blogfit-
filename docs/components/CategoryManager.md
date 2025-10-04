# CategoryManager

## Resumo
Componente React CategoryManager do sistema PURO FIT.

## Lógica
Este componente implementa:
- **refreshData()**: Função responsável por funcionalidade específica
- **resetForm()**: Função responsável por funcionalidade específica
- **handleCreateCategory()**: Função responsável por funcionalidade específica
- **categoryData()**: Função responsável por funcionalidade específica
- **handleEditCategory()**: Função responsável por funcionalidade específica
- **updates()**: Função responsável por funcionalidade específica
- **handleDeleteCategory()**: Função responsável por funcionalidade específica
- **openEditDialog()**: Função responsável por funcionalidade específica
- **toggleExpanded()**: Função responsável por funcionalidade específica
- **toggleCategoryStatus()**: Função responsável por funcionalidade específica
- **exportCategories()**: Função responsável por funcionalidade específica
- **importCategories()**: Função responsável por funcionalidade específica
- **renderCategoryTree()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| name | string | Propriedade do componente |
| description | string | Propriedade do componente |
| color | string | Propriedade do componente |
| parent | string | Propriedade do componente |
| isActive | boolean | Propriedade do componente |
| icon | string | Propriedade do componente |
| seoTitle | string | Propriedade do componente |
| seoDescription | string | Propriedade do componente |
| keywords | string | Propriedade do componente |
| formData | CategoryFormData | Propriedade do componente |
| setFormData | (data | Propriedade do componente |
| categories | Category[] | Propriedade do componente |
| colorOptions | { value | Propriedade do componente |

## Variáveis

- `colorOptions = [
    { value: '#EF4444', label: 'Vermelho' },
    { value: '#F59E0B', label: 'Amarelo' },
    { value: '#10B981', label: 'Verde' },
    { value: '#3B82F6', label: 'Azul' },
    { value: '#8B5CF6', label: 'Roxo' },
    { value: '#F97316', label: 'Laranja' },
    { value: '#06B6D4', label: 'Ciano' },
    { value: '#84CC16', label: 'Lima' },
  ]`
- `refreshData = () => {
    const allCategories = categoryManager.getCategoriesList()`
- `hierarchy = categoryManager.getCategoriesHierarchy()`
- `resetForm = () => {
    setFormData({
      name: '',
      description: '',
      color: '#3B82F6',
      parent: '',
      isActive: true,
      icon: '',
      seoTitle: '',
      seoDescription: '',
      keywords: '',
    })`
- `handleCreateCategory = () => {
    if (!formData.name.trim()) {
      toast({
        title: "Erro",
        description: "Nome da categoria é obrigatório.",
        variant: "destructive",
      })`
- `categoryData = {
        name: formData.name,
        description: formData.description,
        color: formData.color,
        parent: formData.parent || undefined,
        isActive: formData.isActive,
        icon: formData.icon,
        meta: {
          seoTitle: formData.seoTitle,
          seoDescription: formData.seoDescription,
          keywords: formData.keywords.split(',').map(k => k.trim()).filter(Boolean),
        },
      }`
- `handleEditCategory = () => {
    if (!selectedCategory || !formData.name.trim()) return`
- `updates = {
        name: formData.name,
        description: formData.description,
        color: formData.color,
        parent: formData.parent || undefined,
        isActive: formData.isActive,
        icon: formData.icon,
        meta: {
          seoTitle: formData.seoTitle,
          seoDescription: formData.seoDescription,
          keywords: formData.keywords.split(',').map(k => k.trim()).filter(Boolean),
        },
      }`
- `handleDeleteCategory = (category: Category) => {
    if (window.confirm(`Tem certeza que deseja excluir a categoria "${category.name}"?`)) {
      try {
        categoryManager.deleteCategory(category.id)`
- `openEditDialog = (category: Category) => {
    setSelectedCategory(category)`
- `toggleExpanded = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories)`
- `toggleCategoryStatus = (category: Category) => {
    categoryManager.updateCategory(category.id, { isActive: !category.isActive })`
- `exportCategories = () => {
    const data = categoryManager.exportCategories()`
- `blob = new Blob([data], { type: 'application/json' })`
- `url = URL.createObjectURL(blob)`
- `a = document.createElement('a')`
- `importCategories = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]`
- `reader = new FileReader()`
- `content = e.target?.result as string`
- `filteredCategories = searchQuery 
    ? categoryManager.searchCategories(searchQuery)
    : hierarchyCategories`
- `visibleCategories = showInactive 
    ? filteredCategories 
    : filteredCategories.filter(cat => cat.isActive)`
- `renderCategoryTree = (categories: Category[], level = 0) => {
    return categories.map((category) => (
      <div key={category.id}>
        <div 
          className={`flex items-center gap-2 p-3 border rounded-lg mb-2 ${
            !category.isActive ? 'opacity-50 bg-gray-50' : 'bg-white'
          }`}
          style={{ marginLeft: level * 20 }}
        >
          {category.children && category.children.length > 0 && (
            <button
              onClick={() => toggleExpanded(category.id)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              {expandedCategories.has(category.id) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}
          
          {level === 0 ? (
            <FolderOpen className="w-5 h-5 text-blue-500" />
          ) : (
            <Folder className="w-4 h-4 text-gray-500" />
          )}
          
          <div
            className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: category.color }}
          />
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">{category.name}</h3>
              <Badge variant="secondary" className="text-xs">
                {category.slug}
              </Badge>
              {!category.isActive && (
                <Badge variant="destructive" className="text-xs">
                  Inativa
                </Badge>
              )}
            </div>
            {category.description && (
              <p className="text-sm text-gray-600 mt-1">{category.description}</p>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleCategoryStatus(category)}
              title={category.isActive ? "Desativar" : "Ativar"}
            >
              {category.isActive ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openEditDialog(category)}
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDeleteCategory(category)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {category.children && 
         category.children.length > 0 && 
         expandedCategories.has(category.id) && (
          <div>
            {renderCategoryTree(category.children, level + 1)}
          </div>
        )}
      </div>
    ))`
- `stats = categoryManager.getStats()`

## Dependências

```typescript
import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { categoryManager, Category } from '@/lib/categories/CategoryManager'
import { useToast } from '@/hooks/use-toast'
```

## Exemplo de Uso

```tsx
import CategoryManager from '@/components/CategoryManager';

function App() {
  return (
    <CategoryManager
      name="valor"
      description="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
