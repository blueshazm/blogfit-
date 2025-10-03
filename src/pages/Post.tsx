import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react";
import Header from "@/components/Header";
import AdBannerVertical from "@/components/AdBannerVertical";
import postNutrition from "@/assets/post-nutrition.jpg";

const Post = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen">
      <Header />
      
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-bold mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Voltar
        </Link>

        <div className="space-y-8">
          {/* Header do Post */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="comic-border bg-secondary text-secondary-foreground px-4 py-1 rounded font-black uppercase text-sm">
                Nutrição
              </span>
              <div className="flex items-center gap-4 text-muted-foreground text-sm font-medium">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  3 Out 2025
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  5 min
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black leading-tight">
              10 Receitas Saudáveis Para Ganhar Massa
            </h1>

            <p className="text-xl text-muted-foreground font-medium">
              Descubra receitas deliciosas e nutritivas que vão turbinar seus resultados na academia com ingredientes simples e acessíveis.
            </p>

            <button className="comic-border glass px-6 py-2 rounded font-bold flex items-center gap-2 hover:bg-white/30 transition-colors">
              <Share2 className="h-4 w-4" />
              Compartilhar
            </button>
          </div>

          {/* Imagem Principal */}
          <div className="comic-border rounded-xl overflow-hidden">
            <img 
              src={postNutrition} 
              alt="Receitas Saudáveis"
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Conteúdo do Post */}
          <div className="prose prose-lg max-w-none space-y-6">
            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">Introdução</h2>
              <p className="font-medium text-lg leading-relaxed">
                Ganhar massa muscular vai muito além do treino pesado. A nutrição representa cerca de 70% dos seus resultados! 
                Preparamos uma lista completa com receitas práticas e deliciosas que vão acelerar sua hipertrofia.
              </p>
              <p className="font-medium text-lg leading-relaxed">
                Todas as receitas são ricas em proteínas, carboidratos complexos e gorduras saudáveis - a combinação perfeita 
                para quem quer maximizar os ganhos.
              </p>
            </div>

            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">1. Panqueca de Banana e Aveia</h2>
              <p className="font-medium text-lg leading-relaxed">
                <strong className="text-primary">Ingredientes:</strong> 2 ovos, 1 banana, 3 colheres de aveia, 1 scoop de whey protein
              </p>
              <p className="font-medium text-lg leading-relaxed">
                Uma opção perfeita para o café da manhã pré-treino. Rica em carboidratos de qualidade e proteínas 
                que vão te dar energia e ajudar na recuperação muscular.
              </p>
            </div>

            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">2. Bowl de Frango com Batata Doce</h2>
              <p className="font-medium text-lg leading-relaxed">
                <strong className="text-primary">Ingredientes:</strong> 200g de frango desfiado, 150g de batata doce, brócolis, azeite
              </p>
              <p className="font-medium text-lg leading-relaxed">
                O clássico que nunca falha! Perfeito para o almoço ou jantar, essa combinação fornece todos os 
                macronutrientes necessários para construir músculos.
              </p>
            </div>

            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">3. Smoothie Proteico Verde</h2>
              <p className="font-medium text-lg leading-relaxed">
                <strong className="text-primary">Ingredientes:</strong> Espinafre, banana, whey protein, pasta de amendoim, leite
              </p>
              <p className="font-medium text-lg leading-relaxed">
                Ideal para o pós-treino! Além de super nutritivo, é refrescante e delicioso. Os vegetais fornecem 
                vitaminas essenciais que auxiliam na recuperação.
              </p>
            </div>
          </div>

          {/* Anúncio no Meio do Conteúdo */}
          <AdBannerVertical />

          {/* Mais Conteúdo */}
          <div className="prose prose-lg max-w-none space-y-6">
            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">4. Omelete Turbinado</h2>
              <p className="font-medium text-lg leading-relaxed">
                <strong className="text-primary">Ingredientes:</strong> 4 claras, 2 gemas, queijo cottage, tomate, cebola
              </p>
              <p className="font-medium text-lg leading-relaxed">
                Rico em proteínas de alto valor biológico, esse omelete é versátil e pode ser adaptado com seus 
                ingredientes favoritos. Perfeito para qualquer hora do dia!
              </p>
            </div>

            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">5. Wrap de Atum</h2>
              <p className="font-medium text-lg leading-relaxed">
                <strong className="text-primary">Ingredientes:</strong> Tortilha integral, atum, abacate, alface, tomate
              </p>
              <p className="font-medium text-lg leading-relaxed">
                Prático, saboroso e extremamente nutritivo. O atum fornece proteínas magras enquanto o abacate 
                garante as gorduras boas essenciais para a absorção de vitaminas.
              </p>
            </div>

            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <h2 className="text-3xl font-black">Dicas Extras</h2>
              <ul className="space-y-3 font-medium text-lg">
                <li className="flex items-start gap-3">
                  <span className="comic-border bg-primary text-primary-foreground px-3 py-1 rounded font-black text-sm mt-1">01</span>
                  <span>Prepare suas refeições com antecedência para não sair da dieta</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="comic-border bg-secondary text-secondary-foreground px-3 py-1 rounded font-black text-sm mt-1">02</span>
                  <span>Varie os temperos para não enjoar das receitas</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="comic-border bg-accent text-accent-foreground px-3 py-1 rounded font-black text-sm mt-1">03</span>
                  <span>Consuma proteína em todas as refeições</span>
                </li>
              </ul>
            </div>

            <div className="glass comic-border rounded-xl p-8 bg-gradient-to-r from-primary/10 to-secondary/10">
              <h2 className="text-3xl font-black mb-4">Conclusão</h2>
              <p className="font-medium text-lg leading-relaxed">
                Lembre-se: consistência é a chave! Não adianta comer bem apenas um dia e depois voltar aos maus hábitos. 
                Incorpore essas receitas na sua rotina e veja seus resultados decolarem! 💪
              </p>
            </div>
          </div>

          {/* Navegação Entre Posts */}
          <div className="flex gap-4 pt-8 border-t">
            <Link to="/" className="glass comic-border rounded-xl p-6 flex-1 hover:bg-white/30 transition-all group">
              <p className="text-sm text-muted-foreground font-bold mb-2">← Post Anterior</p>
              <h3 className="font-black text-lg group-hover:text-primary transition-colors">
                Yoga Para Atletas: Melhore Sua Performance
              </h3>
            </Link>
            <Link to="/" className="glass comic-border rounded-xl p-6 flex-1 hover:bg-white/30 transition-all group">
              <p className="text-sm text-muted-foreground font-bold mb-2 text-right">Próximo Post →</p>
              <h3 className="font-black text-lg text-right group-hover:text-primary transition-colors">
                Treino HIIT: Queime Gordura Em 20 Minutos
              </h3>
            </Link>
          </div>
        </div>
      </article>

      <footer className="glass border-t mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center text-muted-foreground font-medium">
            <p>© 2025 Puro Fit. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Post;
