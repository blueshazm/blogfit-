import { useState, lazy, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Eye, Plus, Image, FolderTree, Archive, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePosts } from "@/hooks/usePosts";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

// Lazy load heavy CMS components
const AdvancedEditor = lazy(() => import("@/components/AdvancedEditor"));
const MediaLibrary = lazy(() => import("@/components/MediaLibrary"));
const CategoryManager = lazy(() => import("@/components/CategoryManager"));
const BackupManager = lazy(() => import("@/components/BackupManager"));
const NewsletterMetrics = lazy(() => import("@/components/NewsletterSystem").then(module => ({ default: module.NewsletterMetrics })));
const PWAManager = lazy(() => import("@/components/PWAManager"));
const KPIDashboard = lazy(() => import("@/components/KPIDashboard"));
const AIMonitoringDashboard = lazy(() => import("@/components/AIMonitoringDashboard"));
const ContentManagementSystem = lazy(() => import("@/components/ContentManagementSystem"));

// Loading component for Suspense
const ComponentLoader = () => (
  <div className="flex items-center justify-center p-8">
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <span className="text-gray-600">Carregando componente...</span>
    </div>
  </div>
);

const Admin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addPost } = usePosts();
  
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    categoryColor: "bg-primary",
    image: "/src/assets/post-nutrition.jpg",
    readTime: "5 min",
    author: "Equipe PuroFit"
  });

  const categories = [
    { value: "Treino", color: "bg-primary" },
    { value: "Nutrição", color: "bg-secondary" },
    { value: "Bem-Estar", color: "bg-accent" },
    { value: "Dicas", color: "bg-green-500" },
  ];

  const images = [
    { value: "/src/assets/post-nutrition.jpg", label: "Nutrição" },
    { value: "/src/assets/post-yoga.jpg", label: "Yoga/Bem-estar" },
    { value: "/src/assets/post-training.jpg", label: "Treino" },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCategoryChange = (value: string) => {
    const selectedCategory = categories.find(cat => cat.value === value);
    setFormData(prev => ({
      ...prev,
      category: value,
      categoryColor: selectedCategory?.color || "bg-primary"
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.excerpt || !formData.content || !formData.category) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    const newPost = {
      ...formData,
      date: new Date().toLocaleDateString('pt-BR', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    };

    const post = addPost(newPost);
    
    toast({
      title: "Sucesso!",
      description: "Post publicado com sucesso!",
    });

    navigate(`/post/${post.id}`);
  };

  const handlePreview = () => {
    // Salva temporariamente no localStorage para preview
    localStorage.setItem('preview-post', JSON.stringify({
      ...formData,
      id: 'preview',
      date: new Date().toLocaleDateString('pt-BR', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    }));
    
    window.open('/preview', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-bold group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Voltar
          </Link>
          
          <div className="flex gap-2">
            <Button onClick={handlePreview} variant="outline" className="comic-border">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>

        <div className="glass comic-border rounded-xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-6 h-6" />
            <h1 className="text-3xl font-black">Sistema de Gerenciamento de Conteúdo</h1>
          </div>

          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-9">
              <TabsTrigger value="posts" className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Posts
              </TabsTrigger>
              <TabsTrigger value="media" className="flex items-center gap-2">
                <Image className="w-4 h-4" />
                Mídia
              </TabsTrigger>
              <TabsTrigger value="categories" className="flex items-center gap-2">
                <FolderTree className="w-4 h-4" />
                Categorias
              </TabsTrigger>
              <TabsTrigger value="backup" className="flex items-center gap-2">
                <Archive className="w-4 h-4" />
                Backup
              </TabsTrigger>
              <TabsTrigger value="editor" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Editor
              </TabsTrigger>
              <TabsTrigger value="newsletter" className="flex items-center gap-2">
                <span className="text-xs">📧</span>
                Newsletter
              </TabsTrigger>
              <TabsTrigger value="pwa" className="flex items-center gap-2">
                <span className="text-xs">📱</span>
                PWA
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-2">
                <span className="text-xs">📊</span>
                Analytics
              </TabsTrigger>
              <TabsTrigger value="cms" className="flex items-center gap-2">
                <span className="text-xs">🗂️</span>
                CMS
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="mt-6">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Criar Novo Post
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">Título *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        placeholder="Digite o título do post..."
                        className="comic-border"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="author">Autor</Label>
                      <Input
                        id="author"
                        value={formData.author}
                        onChange={(e) => handleInputChange('author', e.target.value)}
                        className="comic-border"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Categoria *</Label>
                      <Select onValueChange={handleCategoryChange}>
                        <SelectTrigger className="comic-border">
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                                {category.value}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="readTime">Tempo de Leitura</Label>
                      <Input
                        id="readTime"
                        value={formData.readTime}
                        onChange={(e) => handleInputChange('readTime', e.target.value)}
                        placeholder="Ex: 5 min"
                        className="comic-border"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="image">Imagem de Capa</Label>
                      <Select onValueChange={(value) => handleInputChange('image', value)}>
                        <SelectTrigger className="comic-border">
                          <SelectValue placeholder="Selecione uma imagem" />
                        </SelectTrigger>
                        <SelectContent>
                          {images.map((image) => (
                            <SelectItem key={image.value} value={image.value}>
                              {image.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Resumo *</Label>
                    <Textarea
                      id="excerpt"
                      value={formData.excerpt}
                      onChange={(e) => handleInputChange('excerpt', e.target.value)}
                      placeholder="Digite um breve resumo do post..."
                      rows={3}
                      className="comic-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Conteúdo *</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => handleInputChange('content', e.target.value)}
                      placeholder="Digite o conteúdo completo do post..."
                      rows={12}
                      className="comic-border"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button type="submit" className="comic-border flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Publicar Post
                    </Button>
                  </div>
                </form>
              </div>
            </TabsContent>

            <TabsContent value="media" className="mt-6">
              <Suspense fallback={<ComponentLoader />}>
                <MediaLibrary />
              </Suspense>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <Suspense fallback={<ComponentLoader />}>
                <CategoryManager />
              </Suspense>
            </TabsContent>

            <TabsContent value="backup" className="mt-6">
              <Suspense fallback={<ComponentLoader />}>
                <BackupManager />
              </Suspense>
            </TabsContent>

            <TabsContent value="editor" className="mt-6">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Editor Avançado WYSIWYG
                </h3>
                <p className="text-muted-foreground">
                  Use o editor avançado para criar conteúdo rico com formatação, imagens e templates pré-configurados.
                </p>
                <Suspense fallback={<ComponentLoader />}>
                  <AdvancedEditor
                    value={formData.content}
                    onChange={(content) => handleInputChange('content', content)}
                    placeholder="Digite o conteúdo do seu post aqui..."
                  />
                </Suspense>
              </div>
            </TabsContent>

            <TabsContent value="newsletter" className="mt-6">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="text-xl">📧</span>
                  Sistema de Newsletter
                </h3>
                <p className="text-muted-foreground">
                  Gerencie suas inscrições de newsletter, métricas de abertura e engajamento dos usuários.
                </p>
                <Suspense fallback={<ComponentLoader />}>
                  <NewsletterMetrics />
                </Suspense>
              </div>
            </TabsContent>

            <TabsContent value="pwa" className="mt-6">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="text-xl">📱</span>
                  Progressive Web App
                </h3>
                <p className="text-muted-foreground">
                  Configure o PuroFit como aplicativo móvel com cache offline e notificações push.
                </p>
                <Suspense fallback={<ComponentLoader />}>
                  <PWAManager />
                </Suspense>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="text-xl">📊</span>
                  Analytics & Dashboards
                </h3>
                <p className="text-muted-foreground mb-6">
                  Monitore o desempenho do seu blog, métricas de SEO e otimização para IA.
                </p>
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold">KPIs & Performance</h4>
                    <Suspense fallback={<ComponentLoader />}>
                      <KPIDashboard />
                    </Suspense>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold">Monitoramento de IA</h4>
                    <Suspense fallback={<ComponentLoader />}>
                      <AIMonitoringDashboard />
                    </Suspense>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="cms" className="mt-6">
              <div className="space-y-6">
                <Suspense fallback={<ComponentLoader />}>
                  <ContentManagementSystem />
                </Suspense>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Admin;