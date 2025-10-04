import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Search, 
  Move, 
  Download, 
  Upload,
  Tag,
  Folder,
  FolderOpen,
  Eye,
  EyeOff
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { categoryManager, Category } from '@/lib/categories/CategoryManager';
import { useToast } from '@/hooks/use-toast';

const CategoryManager: React.FC = () => {
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [hierarchyCategories, setHierarchyCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [showInactive, setShowInactive] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#3B82F6',
    parent: '',
    isActive: true,
    icon: '',
    seoTitle: '',
    seoDescription: '',
    keywords: '',
  });

  const colorOptions = [
    { value: '#EF4444', label: 'Vermelho' },
    { value: '#F59E0B', label: 'Amarelo' },
    { value: '#10B981', label: 'Verde' },
    { value: '#3B82F6', label: 'Azul' },
    { value: '#8B5CF6', label: 'Roxo' },
    { value: '#F97316', label: 'Laranja' },
    { value: '#06B6D4', label: 'Ciano' },
    { value: '#84CC16', label: 'Lima' },
  ];

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const allCategories = categoryManager.getCategoriesList();
    const hierarchy = categoryManager.getCategoriesHierarchy();
    
    setCategories(allCategories);
    setHierarchyCategories(hierarchy);
  };

  const resetForm = () => {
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
    });
  };

  const handleCreateCategory = () => {
    if (!formData.name.trim()) {
      toast({
        title: "Erro",
        description: "Nome da categoria é obrigatório.",
        variant: "destructive",
      });
      return;
    }

    try {
      const categoryData = {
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
      };

      categoryManager.createCategory(categoryData);
      refreshData();
      resetForm();
      setShowCreateDialog(false);

      toast({
        title: "Sucesso!",
        description: "Categoria criada com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro ao criar categoria.",
        variant: "destructive",
      });
    }
  };

  const handleEditCategory = () => {
    if (!selectedCategory || !formData.name.trim()) return;

    try {
      const updates = {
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
      };

      categoryManager.updateCategory(selectedCategory.id, updates);
      refreshData();
      setSelectedCategory(null);
      resetForm();
      setShowEditDialog(false);

      toast({
        title: "Sucesso!",
        description: "Categoria atualizada com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro ao atualizar categoria.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCategory = (category: Category) => {
    if (window.confirm(`Tem certeza que deseja excluir a categoria "${category.name}"?`)) {
      try {
        categoryManager.deleteCategory(category.id);
        refreshData();
        
        toast({
          title: "Sucesso!",
          description: "Categoria excluída com sucesso.",
        });
      } catch (error) {
        toast({
          title: "Erro",
          description: error instanceof Error ? error.message : "Erro ao excluir categoria.",
          variant: "destructive",
        });
      }
    }
  };

  const openEditDialog = (category: Category) => {
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      color: category.color,
      parent: category.parent || '',
      isActive: category.isActive,
      icon: category.icon || '',
      seoTitle: category.meta?.seoTitle || '',
      seoDescription: category.meta?.seoDescription || '',
      keywords: category.meta?.keywords?.join(', ') || '',
    });
    setShowEditDialog(true);
  };

  const toggleExpanded = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const toggleCategoryStatus = (category: Category) => {
    categoryManager.updateCategory(category.id, { isActive: !category.isActive });
    refreshData();
    
    toast({
      title: "Status atualizado!",
      description: `Categoria ${category.isActive ? 'desativada' : 'ativada'} com sucesso.`,
    });
  };

  const exportCategories = () => {
    const data = categoryManager.exportCategories();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `categorias-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Exportação concluída!",
      description: "Arquivo de categorias baixado com sucesso.",
    });
  };

  const importCategories = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        if (categoryManager.importCategories(content)) {
          refreshData();
          toast({
            title: "Importação concluída!",
            description: "Categorias importadas com sucesso.",
          });
        } else {
          throw new Error('Formato de arquivo inválido');
        }
      } catch (error) {
        toast({
          title: "Erro na importação",
          description: error instanceof Error ? error.message : "Erro ao importar categorias.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  const filteredCategories = searchQuery 
    ? categoryManager.searchCategories(searchQuery)
    : hierarchyCategories;

  const visibleCategories = showInactive 
    ? filteredCategories 
    : filteredCategories.filter(cat => cat.isActive);

  const renderCategoryTree = (categories: Category[], level = 0) => {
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
    ));
  };

  const stats = categoryManager.getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Categorias</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
            <span>Total: {stats.total}</span>
            <span>Ativas: {stats.active}</span>
            <span>Principais: {stats.root}</span>
            <span>Subcategorias: {stats.subcategories}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={exportCategories}
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          
          <label className="cursor-pointer">
            <Button variant="outline" size="sm" asChild>
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Importar
              </span>
            </Button>
            <input
              type="file"
              accept=".json"
              onChange={importCategories}
              className="hidden"
            />
          </label>
          
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Nova Categoria
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Criar Nova Categoria</DialogTitle>
              </DialogHeader>
              <CategoryForm
                formData={formData}
                setFormData={setFormData}
                categories={categories.filter(cat => !cat.parent)}
                colorOptions={colorOptions}
                onSubmit={handleCreateCategory}
                onCancel={() => {
                  setShowCreateDialog(false);
                  resetForm();
                }}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar categorias..."
            className="pl-10"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Switch
            checked={showInactive}
            onCheckedChange={setShowInactive}
          />
          <Label>Mostrar inativas</Label>
        </div>
      </div>

      {/* Categories Tree */}
      <div className="space-y-2">
        {visibleCategories.length === 0 ? (
          <div className="text-center py-12">
            <Tag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium text-gray-500">Nenhuma categoria encontrada</p>
            <p className="text-sm text-gray-400">
              {searchQuery ? 'Tente uma busca diferente' : 'Crie sua primeira categoria para começar'}
            </p>
          </div>
        ) : (
          renderCategoryTree(visibleCategories)
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Categoria</DialogTitle>
          </DialogHeader>
          <CategoryForm
            formData={formData}
            setFormData={setFormData}
            categories={categories.filter(cat => !cat.parent && cat.id !== selectedCategory?.id)}
            colorOptions={colorOptions}
            onSubmit={handleEditCategory}
            onCancel={() => {
              setShowEditDialog(false);
              setSelectedCategory(null);
              resetForm();
            }}
            isEditing
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

interface CategoryFormData {
  name: string;
  description: string;
  color: string;
  parent: string;
  isActive: boolean;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
}

interface CategoryFormProps {
  formData: CategoryFormData;
  setFormData: (data: CategoryFormData) => void;
  categories: Category[];
  colorOptions: { value: string; label: string }[];
  onSubmit: () => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
  formData,
  setFormData,
  categories,
  colorOptions,
  onSubmit,
  onCancel,
  isEditing = false,
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nome *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Nome da categoria"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="parent">Categoria Pai</Label>
          <Select 
            value={formData.parent} 
            onValueChange={(value) => setFormData({...formData, parent: value})}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione uma categoria pai (opcional)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Nenhuma (categoria principal)</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          placeholder="Descrição da categoria"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="color">Cor</Label>
          <Select 
            value={formData.color} 
            onValueChange={(value) => setFormData({...formData, color: value})}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {colorOptions.map((color) => (
                <SelectItem key={color.value} value={color.value}>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: color.value }} 
                    />
                    {color.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="icon">Ícone (opcional)</Label>
          <Input
            id="icon"
            value={formData.icon}
            onChange={(e) => setFormData({...formData, icon: e.target.value})}
            placeholder="ex: 💪, 🥗, 🧘"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          checked={formData.isActive}
          onCheckedChange={(checked) => setFormData({...formData, isActive: checked})}
        />
        <Label>Categoria ativa</Label>
      </div>

      {/* SEO Settings */}
      <div className="border-t pt-4 space-y-4">
        <h3 className="font-medium">Configurações SEO</h3>
        
        <div className="space-y-2">
          <Label htmlFor="seoTitle">Título SEO</Label>
          <Input
            id="seoTitle"
            value={formData.seoTitle}
            onChange={(e) => setFormData({...formData, seoTitle: e.target.value})}
            placeholder="Título otimizado para SEO"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="seoDescription">Descrição SEO</Label>
          <Textarea
            id="seoDescription"
            value={formData.seoDescription}
            onChange={(e) => setFormData({...formData, seoDescription: e.target.value})}
            placeholder="Descrição otimizada para SEO"
            rows={2}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="keywords">Palavras-chave</Label>
          <Input
            id="keywords"
            value={formData.keywords}
            onChange={(e) => setFormData({...formData, keywords: e.target.value})}
            placeholder="fitness, saúde, treino (separadas por vírgula)"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button onClick={onSubmit}>
          {isEditing ? 'Atualizar' : 'Criar'} Categoria
        </Button>
      </div>
    </div>
  );
};

export default CategoryManager;