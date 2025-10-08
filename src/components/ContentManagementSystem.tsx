import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, Eye, Calendar, Tag, Search, Filter, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { trackEvent } from '@/utils/analytics';

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  status: 'draft' | 'published' | 'scheduled';
  publishDate: string;
  lastModified: string;
  readTime: string;
  image: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  scientificReferences?: {
    title: string;
    pmid?: string;
    doi?: string;
    url?: string;
  }[];
  aiOptimized: boolean;
  viewCount: number;
  shareCount: number;
}

interface CMSFilters {
  status: 'all' | 'draft' | 'published' | 'scheduled';
  category: string;
  author: string;
  searchQuery: string;
  sortBy: 'date' | 'title' | 'views' | 'shares';
  sortOrder: 'asc' | 'desc';
}

const ContentManagementSystem = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [filters, setFilters] = useState<CMSFilters>({
    status: 'all',
    category: '',
    author: '',
    searchQuery: '',
    sortBy: 'date',
    sortOrder: 'desc'
  });
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock categories and authors
  const categories = [
    'Treino', 'Nutrição', 'Suplementos', 'Bem-Estar', 'Ciência', 'Dicas', 'Reviews'
  ];
  
  const authors = [
    'Dr. PuroFit', 'Equipe Científica', 'Nutricionista PuroFit', 'Personal Trainer'
  ];

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [posts, filters]);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      // Simulate loading from API/localStorage
      const savedPosts = localStorage.getItem('purofit_cms_posts');
      if (savedPosts) {
        setPosts(JSON.parse(savedPosts));
      } else {
        // Generate sample posts
        const samplePosts = generateSamplePosts();
        setPosts(samplePosts);
        localStorage.setItem('purofit_cms_posts', JSON.stringify(samplePosts));
      }
    } catch (error) {
      console.error('Error loading posts:', error);
      toast({
        title: "Erro ao carregar posts",
        description: "Não foi possível carregar os posts.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateSamplePosts = (): Post[] => {
    return [
      {
        id: '1',
        title: 'Creatina: A Ciência Definitiva em 2024',
        slug: 'creatina-ciencia-definitiva-2024',
        excerpt: 'Meta-análise completa sobre os efeitos da creatina na performance e hipertrofia baseada em 150+ estudos.',
        content: 'Conteúdo completo do artigo sobre creatina...',
        category: 'Suplementos',
        tags: ['creatina', 'suplementos', 'ciência', 'hipertrofia', 'performance'],
        author: 'Dr. PuroFit',
        status: 'published',
        publishDate: '2024-01-15',
        lastModified: '2024-01-20',
        readTime: '8 min',
        image: '/assets/post-supplements.jpg',
        seoTitle: 'Creatina 2024: Guia Científico Completo | PuroFit',
        seoDescription: 'Descubra tudo sobre creatina: dosagem, timing, benefícios e efeitos colaterais baseados em 150+ estudos científicos.',
        seoKeywords: ['creatina', 'suplementos', 'hipertrofia', 'performance', 'ciência'],
        scientificReferences: [
          {
            title: 'International Society of Sports Nutrition position stand: creatine supplementation',
            pmid: '28615996',
            doi: '10.1186/s12970-017-0173-z'
          }
        ],
        aiOptimized: true,
        viewCount: 2850,
        shareCount: 142
      },
      {
        id: '2',
        title: 'HIIT vs Cardio Tradicional: Meta-Análise 2024',
        slug: 'hiit-vs-cardio-tradicional-meta-analise-2024',
        excerpt: 'Comparação científica entre HIIT e cardio steady-state para perda de gordura e saúde cardiovascular.',
        content: 'Conteúdo completo sobre HIIT vs Cardio...',
        category: 'Treino',
        tags: ['hiit', 'cardio', 'perda de gordura', 'cardiovascular', 'meta-análise'],
        author: 'Equipe Científica',
        status: 'published',
        publishDate: '2024-01-10',
        lastModified: '2024-01-12',
        readTime: '12 min',
        image: '/assets/post-training.jpg',
        seoTitle: 'HIIT vs Cardio: Qual é Melhor? Meta-Análise 2024',
        seoDescription: 'Meta-análise definitiva comparando HIIT e cardio tradicional para perda de gordura, tempo de treino e benefícios cardiovasculares.',
        seoKeywords: ['hiit', 'cardio', 'perda de gordura', 'treino', 'meta-análise'],
        scientificReferences: [
          {
            title: 'High-intensity interval training versus moderate-intensity continuous training',
            pmid: '31505801',
            doi: '10.1038/s41598-019-49919-z'
          }
        ],
        aiOptimized: true,
        viewCount: 1920,
        shareCount: 89
      },
      {
        id: '3',
        title: 'Protocolo de Treino de Força Baseado em Evidências',
        slug: 'protocolo-treino-forca-evidencias',
        excerpt: 'Protocolo completo de treino de força otimizado para hipertrofia e ganho de força baseado em pesquisas recentes.',
        content: 'Conteúdo sobre protocolo de treino...',
        category: 'Treino',
        tags: ['força', 'hipertrofia', 'protocolo', 'evidências', 'musculação'],
        author: 'Personal Trainer',
        status: 'draft',
        publishDate: '2024-01-25',
        lastModified: '2024-01-22',
        readTime: '15 min',
        image: '/assets/hero-fitness.jpg',
        aiOptimized: false,
        viewCount: 0,
        shareCount: 0
      }
    ];
  };

  const applyFilters = () => {
    let filtered = [...posts];

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(post => post.status === filters.status);
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(post => post.category === filters.category);
    }

    // Author filter
    if (filters.author) {
      filtered = filtered.filter(post => post.author === filters.author);
    }

    // Search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue: string | number | Date, bValue: string | number | Date;
      
      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'views':
          aValue = a.viewCount;
          bValue = b.viewCount;
          break;
        case 'shares':
          aValue = a.shareCount;
          bValue = b.shareCount;
          break;
        default: // date
          aValue = new Date(a.lastModified);
          bValue = new Date(b.lastModified);
      }

      if (filters.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    setFilteredPosts(filtered);
  };

  const handleCreatePost = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: categories[0],
      tags: [],
      author: authors[0],
      status: 'draft',
      publishDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString(),
      readTime: '5 min',
      image: '/assets/placeholder.svg',
      aiOptimized: false,
      viewCount: 0,
      shareCount: 0
    };
    
    setSelectedPost(newPost);
    setIsEditing(true);
  };

  const handleEditPost = (post: Post) => {
    setSelectedPost(post);
    setIsEditing(true);
  };

  const handleSavePost = (postData: Partial<Post>) => {
    if (!selectedPost) return;

    const updatedPost: Post = {
      ...selectedPost,
      ...postData,
      lastModified: new Date().toISOString(),
      slug: postData.title ? generateSlug(postData.title) : selectedPost.slug
    };

    if (selectedPost.id && posts.find(p => p.id === selectedPost.id)) {
      // Update existing post
      const updatedPosts = posts.map(p => p.id === selectedPost.id ? updatedPost : p);
      setPosts(updatedPosts);
      localStorage.setItem('purofit_cms_posts', JSON.stringify(updatedPosts));
      
      trackEvent('post_updated', 'CMS', updatedPost.title);
      toast({
        title: "Post atualizado",
        description: `"${updatedPost.title}" foi atualizado com sucesso.`
      });
    } else {
      // Create new post
      const newPosts = [...posts, updatedPost];
      setPosts(newPosts);
      localStorage.setItem('purofit_cms_posts', JSON.stringify(newPosts));
      
      trackEvent('post_created', 'CMS', updatedPost.title);
      toast({
        title: "Post criado",
        description: `"${updatedPost.title}" foi criado com sucesso.`
      });
    }

    setSelectedPost(null);
    setIsEditing(false);
  };

  const handleDeletePost = (postId: string) => {
    const postToDelete = posts.find(p => p.id === postId);
    if (!postToDelete) return;

    if (confirm(`Tem certeza que deseja excluir "${postToDelete.title}"?`)) {
      const updatedPosts = posts.filter(p => p.id !== postId);
      setPosts(updatedPosts);
      localStorage.setItem('purofit_cms_posts', JSON.stringify(updatedPosts));
      
      trackEvent('post_deleted', 'CMS', postToDelete.title);
      toast({
        title: "Post excluído",
        description: `"${postToDelete.title}" foi excluído com sucesso.`
      });
    }
  };

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const getStatusBadgeVariant = (status: Post['status']) => {
    switch (status) {
      case 'published': return 'default';
      case 'draft': return 'secondary';
      case 'scheduled': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusEmoji = (status: Post['status']) => {
    switch (status) {
      case 'published': return '✅';
      case 'draft': return '📝';
      case 'scheduled': return '⏰';
      default: return '❓';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black">📝 Sistema de Gerenciamento de Conteúdo</h2>
          <p className="text-muted-foreground">
            Gerencie todos os seus posts com editor avançado, SEO automático e workflow de publicação.
          </p>
        </div>
        <Button onClick={handleCreatePost} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Novo Post
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-green-600">✅</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Publicados</p>
                <p className="text-2xl font-bold">{posts.filter(p => p.status === 'published').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <span className="text-yellow-600">📝</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rascunhos</p>
                <p className="text-2xl font-bold">{posts.filter(p => p.status === 'draft').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-blue-600">👁️</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Views</p>
                <p className="text-2xl font-bold">{posts.reduce((sum, p) => sum + p.viewCount, 0).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <span className="text-purple-600">🚀</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">IA Otimizados</p>
                <p className="text-2xl font-bold">{posts.filter(p => p.aiOptimized).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros e Busca
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <Label htmlFor="search">Buscar</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Título, tags..."
                  value={filters.searchQuery}
                  onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label>Status</Label>
              <Select value={filters.status} onValueChange={(value: CMSFilters['status']) => setFilters(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="published">Publicados</SelectItem>
                  <SelectItem value="draft">Rascunhos</SelectItem>
                  <SelectItem value="scheduled">Agendados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Categoria</Label>
              <Select value={filters.category} onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todas</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Autor</Label>
              <Select value={filters.author} onValueChange={(value) => setFilters(prev => ({ ...prev, author: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todos</SelectItem>
                  {authors.map(author => (
                    <SelectItem key={author} value={author}>{author}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Ordenar por</Label>
              <Select value={filters.sortBy} onValueChange={(value: CMSFilters['sortBy']) => setFilters(prev => ({ ...prev, sortBy: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Data</SelectItem>
                  <SelectItem value="title">Título</SelectItem>
                  <SelectItem value="views">Visualizações</SelectItem>
                  <SelectItem value="shares">Compartilhamentos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Ordem</Label>
              <Select value={filters.sortOrder} onValueChange={(value: CMSFilters['sortOrder']) => setFilters(prev => ({ ...prev, sortOrder: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Decrescente</SelectItem>
                  <SelectItem value="asc">Crescente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Posts List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
            <p>Carregando posts...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Nenhum post encontrado com os filtros aplicados.</p>
            </CardContent>
          </Card>
        ) : (
          filteredPosts.map(post => (
            <Card key={post.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={getStatusBadgeVariant(post.status)}>
                        {getStatusEmoji(post.status)} {post.status}
                      </Badge>
                      <Badge variant="outline">{post.category}</Badge>
                      {post.aiOptimized && (
                        <Badge variant="secondary">🤖 IA Otimizado</Badge>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-2 truncate">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.excerpt}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>👤 {post.author}</span>
                      <span>📅 {new Date(post.publishDate).toLocaleDateString('pt-BR')}</span>
                      <span>⏱️ {post.readTime}</span>
                      <span>👁️ {post.viewCount.toLocaleString()}</span>
                      <span>🔗 {post.shareCount}</span>
                    </div>
                    
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            #{tag}
                          </span>
                        ))}
                        {post.tags.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{post.tags.length - 3} mais
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`/post/${post.id}`, '_blank')}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditPost(post)}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeletePost(post.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Post Editor Dialog */}
      {isEditing && selectedPost && (
        <PostEditor
          post={selectedPost}
          categories={categories}
          authors={authors}
          onSave={handleSavePost}
          onCancel={() => {
            setSelectedPost(null);
            setIsEditing(false);
          }}
        />
      )}
    </div>
  );
};

// Post Editor Component
interface PostEditorProps {
  post: Post;
  categories: string[];
  authors: string[];
  onSave: (post: Partial<Post>) => void;
  onCancel: () => void;
}

const PostEditor: React.FC<PostEditorProps> = ({
  post,
  categories,
  authors,
  onSave,
  onCancel
}) => {
  const [formData, setFormData] = useState<Partial<Post>>(post);
  const [activeTab, setActiveTab] = useState('content');

  const handleSave = () => {
    if (!formData.title?.trim()) {
      toast({
        title: "Título obrigatório",
        description: "Por favor, insira um título para o post.",
        variant: "destructive"
      });
      return;
    }

    onSave(formData);
  };

  const handleTagsChange = (tagsString: string) => {
    const tags = tagsString
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
    setFormData(prev => ({ ...prev, tags }));
  };

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {post.id ? 'Editar Post' : 'Novo Post'}
          </DialogTitle>
          <DialogDescription>
            Configure todos os aspectos do seu post: conteúdo, SEO, referências científicas e mais.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="content">Conteúdo</TabsTrigger>
            <TabsTrigger value="seo">SEO</TabsTrigger>
            <TabsTrigger value="references">Referências</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Digite o título do post..."
                />
              </div>
              <div>
                <Label htmlFor="readTime">Tempo de Leitura</Label>
                <Input
                  id="readTime"
                  value={formData.readTime || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, readTime: e.target.value }))}
                  placeholder="Ex: 8 min"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="excerpt">Resumo</Label>
              <Textarea
                id="excerpt"
                value={formData.excerpt || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                placeholder="Breve descrição do post..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="content">Conteúdo</Label>
              <Textarea
                id="content"
                value={formData.content || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Conteúdo completo do post..."
                rows={10}
              />
            </div>

            <div>
              <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
              <Input
                id="tags"
                value={formData.tags?.join(', ') || ''}
                onChange={(e) => handleTagsChange(e.target.value)}
                placeholder="creatina, suplementos, ciência..."
              />
            </div>
          </TabsContent>

          <TabsContent value="seo" className="space-y-4">
            <div>
              <Label htmlFor="seoTitle">Título SEO</Label>
              <Input
                id="seoTitle"
                value={formData.seoTitle || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, seoTitle: e.target.value }))}
                placeholder="Título otimizado para SEO (até 60 caracteres)"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {(formData.seoTitle || '').length}/60 caracteres
              </p>
            </div>

            <div>
              <Label htmlFor="seoDescription">Descrição SEO</Label>
              <Textarea
                id="seoDescription"
                value={formData.seoDescription || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, seoDescription: e.target.value }))}
                placeholder="Descrição otimizada para mecanismos de busca (até 160 caracteres)"
                rows={3}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {(formData.seoDescription || '').length}/160 caracteres
              </p>
            </div>

            <div>
              <Label htmlFor="seoKeywords">Palavras-chave SEO</Label>
              <Input
                id="seoKeywords"
                value={formData.seoKeywords?.join(', ') || ''}
                onChange={(e) => {
                  const keywords = e.target.value.split(',').map(k => k.trim()).filter(k => k);
                  setFormData(prev => ({ ...prev, seoKeywords: keywords }));
                }}
                placeholder="palavra1, palavra2, palavra3..."
              />
            </div>
          </TabsContent>

          <TabsContent value="references" className="space-y-4">
            <div>
              <Label>Referências Científicas</Label>
              <p className="text-sm text-muted-foreground mb-3">
                Adicione referências científicas para aumentar a credibilidade do post.
              </p>
              
              {/* Simplified reference input - in production, this would be more sophisticated */}
              <Textarea
                placeholder="Cole aqui as referências científicas em formato JSON ou texto estruturado..."
                rows={8}
                className="font-mono text-sm"
              />
              
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="aiOptimized"
                  checked={formData.aiOptimized || false}
                  onChange={(e) => setFormData(prev => ({ ...prev, aiOptimized: e.target.checked }))}
                />
                <Label htmlFor="aiOptimized">
                  🤖 Otimizado para IA (ChatGPT, Perplexity, etc.)
                </Label>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Categoria</Label>
                <Select
                  value={formData.category || ''}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="author">Autor</Label>
                <Select
                  value={formData.author || ''}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, author: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um autor" />
                  </SelectTrigger>
                  <SelectContent>
                    {authors.map(author => (
                      <SelectItem key={author} value={author}>{author}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status || 'draft'}
                  onValueChange={(value: Post['status']) => setFormData(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">📝 Rascunho</SelectItem>
                    <SelectItem value="published">✅ Publicado</SelectItem>
                    <SelectItem value="scheduled">⏰ Agendado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="publishDate">Data de Publicação</Label>
                <Input
                  type="date"
                  id="publishDate"
                  value={formData.publishDate || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="image">Imagem de Capa</Label>
                <Input
                  id="image"
                  value={formData.image || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="URL da imagem ou caminho local"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            Salvar Post
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContentManagementSystem;