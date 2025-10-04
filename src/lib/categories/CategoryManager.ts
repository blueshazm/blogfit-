import { v4 as uuidv4 } from 'uuid';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color: string;
  icon?: string;
  parent?: string;
  children?: Category[];
  postCount?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  meta?: {
    seoTitle?: string;
    seoDescription?: string;
    keywords?: string[];
  };
}

export interface CategoryFilter {
  search?: string;
  parent?: string;
  isActive?: boolean;
  hasChildren?: boolean;
}

class CategoryManager {
  private readonly STORAGE_KEY = 'blog-categories';

  private getCategories(): Category[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : this.getDefaultCategories();
    } catch {
      return this.getDefaultCategories();
    }
  }

  private saveCategories(categories: Category[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(categories));
  }

  private getDefaultCategories(): Category[] {
    const defaultCategories = [
      {
        id: 'fitness',
        name: 'Fitness',
        slug: 'fitness',
        description: 'Tudo sobre exercícios e condicionamento físico',
        color: '#EF4444',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'nutrition',
        name: 'Nutrição',
        slug: 'nutricao',
        description: 'Alimentação saudável e dicas nutricionais',
        color: '#10B981',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'wellness',
        name: 'Bem-Estar',
        slug: 'bem-estar',
        description: 'Saúde mental e qualidade de vida',
        color: '#8B5CF6',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      // Subcategorias de Fitness
      {
        id: 'strength-training',
        name: 'Musculação',
        slug: 'musculacao',
        description: 'Treinos de força e hipertrofia',
        color: '#DC2626',
        parent: 'fitness',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'cardio',
        name: 'Cardio',
        slug: 'cardio',
        description: 'Exercícios cardiovasculares',
        color: '#F59E0B',
        parent: 'fitness',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'functional',
        name: 'Funcional',
        slug: 'funcional',
        description: 'Treinamento funcional e mobilidade',
        color: '#06B6D4',
        parent: 'fitness',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      // Subcategorias de Nutrição
      {
        id: 'recipes',
        name: 'Receitas',
        slug: 'receitas',
        description: 'Receitas saudáveis e nutritivas',
        color: '#059669',
        parent: 'nutrition',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'supplements',
        name: 'Suplementos',
        slug: 'suplementos',
        description: 'Guias sobre suplementação',
        color: '#0D9488',
        parent: 'nutrition',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      // Subcategorias de Bem-Estar
      {
        id: 'mental-health',
        name: 'Saúde Mental',
        slug: 'saude-mental',
        description: 'Cuidados com a mente e emoções',
        color: '#7C3AED',
        parent: 'wellness',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'sleep',
        name: 'Sono',
        slug: 'sono',
        description: 'Qualidade do sono e recuperação',
        color: '#5B21B6',
        parent: 'wellness',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    this.saveCategories(defaultCategories);
    return defaultCategories;
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9\s-]/g, '') // Remove caracteres especiais
      .replace(/\s+/g, '-') // Substitui espaços por hífens
      .replace(/-+/g, '-') // Remove múltiplos hífens
      .trim();
  }

  createCategory(categoryData: Omit<Category, 'id' | 'slug' | 'createdAt' | 'updatedAt'>): Category {
    const category: Category = {
      ...categoryData,
      id: uuidv4(),
      slug: this.generateSlug(categoryData.name),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const categories = this.getCategories();
    
    // Verificar se já existe uma categoria com o mesmo slug
    if (categories.some(cat => cat.slug === category.slug)) {
      category.slug = `${category.slug}-${Date.now()}`;
    }

    categories.push(category);
    this.saveCategories(categories);

    return category;
  }

  updateCategory(id: string, updates: Partial<Category>): Category | null {
    const categories = this.getCategories();
    const categoryIndex = categories.findIndex(cat => cat.id === id);

    if (categoryIndex === -1) return null;

    // Se o nome mudou, atualizar o slug
    if (updates.name && updates.name !== categories[categoryIndex].name) {
      updates.slug = this.generateSlug(updates.name);
      
      // Verificar se já existe uma categoria com o mesmo slug
      if (categories.some((cat, index) => cat.slug === updates.slug && index !== categoryIndex)) {
        updates.slug = `${updates.slug}-${Date.now()}`;
      }
    }

    categories[categoryIndex] = {
      ...categories[categoryIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.saveCategories(categories);
    return categories[categoryIndex];
  }

  deleteCategory(id: string): boolean {
    const categories = this.getCategories();
    const category = categories.find(cat => cat.id === id);

    if (!category) return false;

    // Verificar se tem subcategorias
    const hasChildren = categories.some(cat => cat.parent === id);
    if (hasChildren) {
      throw new Error('Não é possível excluir uma categoria que possui subcategorias. Exclua as subcategorias primeiro.');
    }

    // Remover a categoria
    const updatedCategories = categories.filter(cat => cat.id !== id);
    this.saveCategories(updatedCategories);

    return true;
  }

  getCategory(id: string): Category | null {
    const categories = this.getCategories();
    return categories.find(cat => cat.id === id) || null;
  }

  getCategoryBySlug(slug: string): Category | null {
    const categories = this.getCategories();
    return categories.find(cat => cat.slug === slug) || null;
  }

  getCategoriesList(filter?: CategoryFilter): Category[] {
    let categories = this.getCategories();

    if (filter?.search) {
      const search = filter.search.toLowerCase();
      categories = categories.filter(cat =>
        cat.name.toLowerCase().includes(search) ||
        cat.description?.toLowerCase().includes(search) ||
        cat.slug.toLowerCase().includes(search)
      );
    }

    if (filter?.parent !== undefined) {
      categories = categories.filter(cat => cat.parent === filter.parent);
    }

    if (filter?.isActive !== undefined) {
      categories = categories.filter(cat => cat.isActive === filter.isActive);
    }

    if (filter?.hasChildren !== undefined) {
      const allCategories = this.getCategories();
      categories = categories.filter(cat => {
        const hasChildren = allCategories.some(child => child.parent === cat.id);
        return hasChildren === filter.hasChildren;
      });
    }

    return categories;
  }

  getCategoriesHierarchy(): Category[] {
    const categories = this.getCategories();
    const rootCategories = categories.filter(cat => !cat.parent);

    const buildHierarchy = (parentId?: string): Category[] => {
      return categories
        .filter(cat => cat.parent === parentId)
        .map(cat => ({
          ...cat,
          children: buildHierarchy(cat.id),
        }));
    };

    return rootCategories.map(cat => ({
      ...cat,
      children: buildHierarchy(cat.id),
    }));
  }

  getRootCategories(): Category[] {
    return this.getCategoriesList({ parent: undefined });
  }

  getSubcategories(parentId: string): Category[] {
    return this.getCategoriesList({ parent: parentId });
  }

  getCategoryPath(categoryId: string): Category[] {
    const categories = this.getCategories();
    const path: Category[] = [];
    let currentCategory = categories.find(cat => cat.id === categoryId);

    while (currentCategory) {
      path.unshift(currentCategory);
      currentCategory = currentCategory.parent 
        ? categories.find(cat => cat.id === currentCategory!.parent)
        : undefined;
    }

    return path;
  }

  moveCategory(categoryId: string, newParentId?: string): boolean {
    const categories = this.getCategories();
    const category = categories.find(cat => cat.id === categoryId);

    if (!category) return false;

    // Verificar se não está tentando mover para si mesmo ou para um descendente
    if (newParentId) {
      const parentPath = this.getCategoryPath(newParentId);
      if (parentPath.some(cat => cat.id === categoryId)) {
        throw new Error('Não é possível mover uma categoria para dentro de si mesma ou de suas subcategorias.');
      }
    }

    return this.updateCategory(categoryId, { parent: newParentId }) !== null;
  }

  reorderCategories(categoryIds: string[], parentId?: string): boolean {
    // Esta função seria usada para reordenar categorias se implementássemos ordem personalizada
    // Por enquanto, retornamos true como placeholder
    return true;
  }

  getStats() {
    const categories = this.getCategories();
    const activeCategories = categories.filter(cat => cat.isActive);
    const rootCategories = categories.filter(cat => !cat.parent);
    const subcategories = categories.filter(cat => cat.parent);

    return {
      total: categories.length,
      active: activeCategories.length,
      inactive: categories.length - activeCategories.length,
      root: rootCategories.length,
      subcategories: subcategories.length,
      byParent: subcategories.reduce((acc, cat) => {
        if (!cat.parent) return acc;
        acc[cat.parent] = (acc[cat.parent] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    };
  }

  searchCategories(query: string): Category[] {
    return this.getCategoriesList({ search: query });
  }

  exportCategories(): string {
    return JSON.stringify(this.getCategories(), null, 2);
  }

  importCategories(categoriesJson: string): boolean {
    try {
      const categories = JSON.parse(categoriesJson);
      
      // Validar estrutura básica
      if (!Array.isArray(categories)) {
        throw new Error('O arquivo deve conter um array de categorias');
      }

      // Validar cada categoria
      categories.forEach((cat: unknown, index: number) => {
        const category = cat as { id?: string; name?: string; slug?: string };
        if (!category.id || !category.name || !category.slug) {
          throw new Error(`Categoria no índice ${index} está incompleta`);
        }
      });

      this.saveCategories(categories);
      return true;
    } catch (error) {
      console.error('Erro ao importar categorias:', error);
      return false;
    }
  }
}

export const categoryManager = new CategoryManager();