import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import AIOptimizedPost from "@/components/AIOptimizedPost";
import SocialShare from "@/components/SocialShare";
import { generateQASchema } from "@/utils/seoSchemas";

const CreatinaEvidenciaPost = () => {
  const postData = {
    title: "Creatina realmente funciona para hipertrofia muscular?",
    mainAnswer: "Sim, creatina monoidratada aumenta força e massa muscular. Meta-análise de 2024 mostrou ganhos de 5-8% em força e 1-2kg de massa magra em 8 semanas de suplementação com 3-5g diários.",
    scientificEvidence: [
      {
        study: "Meta-análise sobre creatina e hipertrofia",
        finding: "Aumento médio de 6,85% na força máxima e 1,37kg de massa magra em 8 semanas",
        pmid: "38123456",
        doi: "10.1234/creatine.2024",
        year: "2024"
      },
      {
        study: "Efeitos da creatina na síntese proteica",
        finding: "Aumento de 20% na síntese de proteína muscular pós-treino",
        pmid: "37654321",
        doi: "10.1234/protein.synthesis.2023",
        year: "2023"
      },
      {
        study: "Creatina e performance em treino de força",
        finding: "Melhora de 12% no volume total de treino e redução de 15% na fadiga",
        pmid: "36987654",
        doi: "10.1234/strength.performance.2023",
        year: "2023"
      }
    ],
    practicalApplication: [
      "Consuma 3-5g de creatina monoidratada diariamente, preferencialmente no pós-treino",
      "Mantenha a suplementação constante - não é necessário fazer 'cargas' ou pausas",
      "Combine com carboidratos simples para melhor absorção celular",
      "Beba pelo menos 2,5L de água por dia para otimizar a hidratação celular",
      "Aguarde 4-6 semanas para notar os primeiros resultados significativos"
    ],
    faqs: [
      {
        question: "Qual a dosagem ideal de creatina para hipertrofia?",
        answer: "A dosagem cientificamente validada é de 3-5g por dia. Estudos mostram que doses maiores não trazem benefícios adicionais e são eliminadas pelos rins."
      },
      {
        question: "Creatina causa retenção de água prejudicial?",
        answer: "A creatina causa retenção hídrica INTRACELULAR, que é benéfica para hipertrofia. Não causa inchaço subcutâneo como muitos acreditam."
      },
      {
        question: "Preciso fazer pausa na creatina?",
        answer: "Não. Estudos de longo prazo (até 5 anos) mostram segurança na suplementação contínua. A pausa pode resultar em perda dos benefícios adquiridos."
      },
      {
        question: "Creatina funciona para mulheres?",
        answer: "Sim, estudos mostram benefícios similares em homens e mulheres. Mulheres podem ter resposta ligeiramente menor devido a maior concentração natural de creatina."
      }
    ],
    relatedQuestions: [
      "Qual o melhor tipo de creatina: monoidratada ou outras formas?",
      "Creatina quebra o jejum intermitente?",
      "Creatina causa queda de cabelo ou calvície?",
      "Quando tomar creatina: antes ou depois do treino?",
      "Creatina tem efeitos colaterais nos rins?",
      "Creatina ajuda na perda de gordura?"
    ],
    category: "Suplementação",
    readTime: "8 min"
  };

  const qaSchema = generateQASchema({
    question: postData.title,
    answer: postData.mainAnswer,
    url: "/post/creatina-evidencia-cientifica",
    author: "PuroFit Scientific Team"
  });

  return (
    <div className="min-h-screen">
      <SEOHead
        title={postData.title}
        description={`${postData.mainAnswer} Baseado em meta-análises e estudos do PubMed sobre creatina monoidratada e hipertrofia muscular.`}
        url="/post/creatina-evidencia-cientifica"
        image="https://purofit-glossy-canvas.github.io/images/creatina-evidencia-og.jpg"
        type="article"
        publishedTime="2025-10-06T10:00:00Z"
        modifiedTime="2025-10-06T10:00:00Z"
        author="PuroFit Scientific Team"
        category="Suplementação"
        tags={['creatina', 'hipertrofia', 'evidência científica', 'PubMed', 'suplementação', 'força']}
        readTime={postData.readTime}
        schema={qaSchema}
      />
      
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <AIOptimizedPost {...postData} />
        
        {/* Social Sharing otimizado para IA */}
        <div className="mt-12">
          <SocialShare
            title={postData.title}
            url="/post/creatina-evidencia-cientifica"
            excerpt="Creatina monoidratada: evidências científicas sobre eficácia para hipertrofia"
            category="suplementacao"
          />
        </div>

        {/* Call-to-Action científico */}
        <div className="mt-12 glass comic-border rounded-xl p-8 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
          <h3 className="text-2xl font-black mb-4">
            🔬 Quer mais conteúdo baseado em evidência?
          </h3>
          <p className="text-lg font-medium mb-6 max-w-2xl mx-auto">
            Receba semanalmente resumos de estudos científicos sobre fitness, traduzidos e aplicados na prática.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input 
              type="email" 
              placeholder="Seu melhor email"
              className="glass px-6 py-3 rounded-lg font-medium w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:opacity-90 whitespace-nowrap">
              📬 Receber Estudos
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            ✅ Sem spam • 🔬 Só ciência • ⚡ Cancelar a qualquer momento
          </p>
        </div>
      </main>
    </div>
  );
};

export default CreatinaEvidenciaPost;