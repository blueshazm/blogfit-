import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PostCard from "@/components/PostCard";
import AdBanner from "@/components/AdBanner";
import { usePosts } from "@/hooks/usePosts";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import postNutrition from "@/assets/post-nutrition.jpg";
import postYoga from "@/assets/post-yoga.jpg";
import postTraining from "@/assets/post-training.jpg";

// Mapeamento das imagens para usar com os posts do JSON
const imageMap: { [key: string]: string } = {
  "/src/assets/post-nutrition.jpg": postNutrition,
  "/src/assets/post-yoga.jpg": postYoga,
  "/src/assets/post-training.jpg": postTraining,
};

const Index = () => {
  const { posts, loading } = usePosts();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-2xl font-black">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      <Hero />
      
      <main className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ÚLTIMOS POSTS
            </h2>
            <div className="h-2 w-24 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </div>
          <Link to="/admin">
            <Button className="comic-border glass">
              <PlusCircle className="w-4 h-4 mr-2" />
              Novo Post
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post, index) => (
            <div key={post.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-slide-up">
              <PostCard {...post} image={imageMap[post.image] || post.image} />
            </div>
          ))}
        </div>
        
        <AdBanner />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {posts.slice(3).map((post, index) => (
            <div key={post.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-slide-up">
              <PostCard {...post} image={imageMap[post.image] || post.image} />
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="comic-border glass px-8 py-4 rounded font-black uppercase tracking-wide text-lg hover:bg-white/50">
            Carregar Mais Posts
          </button>
        </div>
      </main>
      
      <footer className="glass border-t mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-black mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PURO FIT
              </h3>
              <p className="text-muted-foreground font-medium">
                Seu guia completo para uma vida fitness saudável e equilibrada.
              </p>
            </div>
            
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wide">Categorias</h4>
              <ul className="space-y-2 text-muted-foreground font-medium">
                <li className="hover:text-primary cursor-pointer transition-colors">Treino</li>
                <li className="hover:text-secondary cursor-pointer transition-colors">Nutrição</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Bem-Estar</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Dicas</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wide">Links</h4>
              <ul className="space-y-2 text-muted-foreground font-medium">
                <li className="hover:text-primary cursor-pointer transition-colors">Sobre</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contato</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Anuncie</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Política de Privacidade</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black mb-4 uppercase tracking-wide">Newsletter</h4>
              <p className="text-muted-foreground mb-4 font-medium">
                Receba as melhores dicas fitness direto no seu email
              </p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Seu email"
                  className="glass px-4 py-2 rounded font-medium flex-1 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded font-bold hover:opacity-90">
                  →
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-8 text-center text-muted-foreground font-medium">
            <p>© 2025 Puro Fit. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
