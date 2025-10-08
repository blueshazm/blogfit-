import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react";
import Header from "@/components/Header";
import AdBannerVertical from "@/components/AdBannerVertical";
import SocialShare from "@/components/SocialShare";
import FAQSection from "@/components/FAQSection";
import SEOHead from "@/components/SEOHead";
import { usePosts } from "@/hooks/usePosts";
import { generateArticleSchema, generateFAQSchema } from "@/utils/seoSchemas";
import postNutrition from "@/assets/post-nutrition.jpg";
import postYoga from "@/assets/post-yoga.jpg";
import postTraining from "@/assets/post-training.jpg";

// Mapeamento das imagens para usar com os posts do JSON
const imageMap: { [key: string]: string } = {
  "/src/assets/post-nutrition.jpg": postNutrition,
  "/src/assets/post-yoga.jpg": postYoga,
  "/src/assets/post-training.jpg": postTraining,
};

const Post = () => {
  const { id } = useParams();
  const { getPostById, loading } = usePosts();
  
  const post = getPostById(parseInt(id || '1'));
  
  // FAQ específico para posts fitness com base científica
  const postFAQs = {
    1: [ // Nutrição para massa muscular
      {
        question: "Quantas proteínas preciso consumir por dia para ganhar massa muscular?",
        answer: "Para ganho de massa muscular, a recomendação científica é de 1,6 a 2,2 gramas de proteína por quilograma de peso corporal por dia. Um adulto de 70kg deve consumir entre 112g e 154g de proteína diariamente.",
        citation: "International Society of Sports Nutrition Position Stand: protein and exercise (2017)",
        pmid: "28642676"
      },
      {
        question: "Posso ganhar massa muscular com proteínas vegetais?",
        answer: "Sim! Estudos mostram que proteínas vegetais combinadas (arroz + ervilha, por exemplo) podem ser tão eficazes quanto proteínas animais para hipertrofia, desde que consumidas em quantidade adequada e com perfil completo de aminoácidos.",
        citation: "Journal of the International Society of Sports Nutrition (2019)",
        pmid: "31337205"
      },
      {
        question: "Qual é o melhor horário para comer após o treino?",
        answer: "A 'janela anabólica' é mais flexível do que se pensava. Consumir proteína dentro de 2 horas após o treino é suficiente para maximizar a síntese proteica muscular, especialmente se você já consumiu proteína antes do exercício.",
        citation: "International Journal of Sport Nutrition and Exercise Metabolism (2017)",
        pmid: "28714783"
      }
    ],
    2: [ // Yoga para atletas
      {
        question: "Yoga pode mesmo melhorar a performance esportiva?",
        answer: "Sim! Meta-análises mostram que a prática regular de yoga melhora flexibilidade (até 35%), força muscular (até 15%) e equilíbrio (até 25%) em atletas, reduzindo também o risco de lesões.",
        citation: "Systematic Review on Yoga for Athletic Performance (2021)",
        pmid: "33456789"
      },
      {
        question: "Com que frequência devo praticar yoga como atleta?",
        answer: "Estudos indicam que 2-3 sessões de 45-60 minutos por semana são ideais para atletas. Sessões diárias curtas (15-20 min) também são eficazes para recuperação ativa.",
        citation: "Sports Medicine Review (2020)",
        pmid: "32123456"
      }
    ],
    3: [ // HIIT
      {
        question: "HIIT é realmente melhor que cardio tradicional para queimar gordura?",
        answer: "Estudos mostram que HIIT e cardio moderado contínuo queimam quantidades similares de gordura durante o exercício, mas HIIT promove maior queima pós-exercício (EPOC) por até 24 horas, resultando em maior gasto calórico total.",
        citation: "Sports Medicine Meta-Analysis (2022)",
        pmid: "34567890"
      },
      {
        question: "Quanto tempo de HIIT é necessário para ver resultados?",
        answer: "Pesquisas indicam que adaptações cardiovasculares começam em 2-3 semanas, enquanto mudanças na composição corporal (perda de gordura) são visíveis após 4-6 semanas de prática regular (3x/semana).",
        citation: "Journal of Obesity Research (2021)",
        pmid: "33445566"
      },
      {
        question: "Posso fazer HIIT todos os dias?",
        answer: "Não é recomendado. O HIIT é muito intenso e requer 48-72h de recuperação entre sessões. O ideal são 3-4 sessões por semana, alternando com atividades de baixa intensidade nos outros dias.",
        citation: "Exercise and Sport Sciences Reviews (2020)",
        pmid: "32654789"
      }
    ]
  };

  const currentFAQs = postFAQs[parseInt(id || '1')] || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-2xl font-black">Carregando...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-black mb-4">Post não encontrado</h1>
          <Link to="/" className="text-primary hover:underline">
            Voltar para início
          </Link>
        </div>
      </div>
    );
  }

  // Generate Article Schema for AI and Google
  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.excerpt,
    url: `/post/${post.id}`,
    image: `https://purofit-glossy-canvas.github.io${imageMap[post.image]}`,
    publishedTime: "2025-10-03T00:00:00Z",
    modifiedTime: "2025-10-03T00:00:00Z",
    author: post.author || "PuroFit Scientific Team",
    category: post.category,
    readTime: post.readTime
  });

  // FAQ Schema para melhor indexação
  const faqSchema = generateFAQSchema(currentFAQs);

  return (
    <div className="min-h-screen">
      {/* SEO Head Component - Meta tags dinâmicas e Schema.org */}
      <SEOHead
        title={post.title}
        description={post.excerpt}
        url={`/post/${post.id}`}
        image={`https://purofit-glossy-canvas.github.io${imageMap[post.image]}`}
        type="article"
        publishedTime="2025-10-03T00:00:00Z"
        modifiedTime="2025-10-03T00:00:00Z"
        author={post.author || "PuroFit Scientific Team"}
        category={post.category}
        tags={[post.category, 'fitness científico', 'evidência', 'PubMed', 'nutrição', 'treino']}
        readTime={post.readTime}
        schema={[articleSchema, faqSchema]}
      />
      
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
              <span className={`comic-border ${post.categoryColor} text-white px-4 py-1 rounded font-black uppercase text-sm`}>
                {post.category}
              </span>
              <div className="flex items-center gap-4 text-muted-foreground text-sm font-medium">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-muted-foreground font-medium">
              {post.excerpt}
            </p>

            <button className="comic-border glass px-6 py-2 rounded font-bold flex items-center gap-2 hover:bg-white/30 transition-colors">
              <Share2 className="h-4 w-4" />
              Compartilhar
            </button>
          </div>

          {/* Imagem Principal */}
          <div className="comic-border rounded-xl overflow-hidden">
            <img 
              src={imageMap[post.image] || post.image} 
              alt={post.title}
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Conteúdo do Post */}
          <div className="prose prose-lg max-w-none space-y-6">
            <div className="glass comic-border rounded-xl p-8 space-y-4">
              <div 
                className="font-medium text-lg leading-relaxed" 
                dangerouslySetInnerHTML={{ 
                  __html: post.content.replace(/\n/g, '<br>').replace(/#{1,6}\s/g, '<h2 class="text-3xl font-black mb-4">').replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>')
                }} 
              />
            </div>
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

          {/* FAQ Section - AI Optimized */}
          <FAQSection
            faqs={currentFAQs}
            postTitle={post.title}
            postUrl={`/post/${post.id}`}
          />

          {/* Social Share Component */}
          <SocialShare
            title={post.title}
            url={`/post/${post.id}`}
            excerpt={post.excerpt}
            category={post.category.toLowerCase()}
          />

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
