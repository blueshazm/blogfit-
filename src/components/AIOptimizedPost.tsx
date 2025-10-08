import { generateQASchema } from '@/utils/seoSchemas';

interface AIOptimizedPostProps {
  title: string;
  mainAnswer: string;
  scientificEvidence: Array<{
    study: string;
    finding: string;
    pmid?: string;
    doi?: string;
    year: string;
  }>;
  practicalApplication: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedQuestions: string[];
  category: string;
  readTime: string;
}

const AIOptimizedPost = ({ 
  title, 
  mainAnswer, 
  scientificEvidence, 
  practicalApplication, 
  faqs, 
  relatedQuestions,
  category,
  readTime 
}: AIOptimizedPostProps) => {
  return (
    <article className="max-w-4xl mx-auto">
      {/* Pergunta Clara como Título - Otimizado para IA */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
          {title}
        </h1>
        
        {/* Resposta Rápida - Formato IA-friendly */}
        <div className="glass comic-border rounded-xl p-6 bg-gradient-to-r from-primary/10 to-secondary/10 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-primary text-primary-foreground px-3 py-1 rounded font-black text-sm">
              RESPOSTA RÁPIDA
            </span>
            <span className="text-muted-foreground text-sm font-medium">
              ⏱️ {readTime} • 🔬 Baseado em evidência
            </span>
          </div>
          <p className="text-lg font-semibold leading-relaxed">
            {mainAnswer}
          </p>
        </div>
      </header>

      {/* O que diz a ciência - Seção de Evidências */}
      <section className="mb-8">
        <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
          <span className="text-primary">🔬</span>
          O que diz a ciência?
        </h2>
        
        <div className="space-y-4">
          {scientificEvidence.map((evidence, index) => (
            <div key={index} className="glass comic-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded font-black text-sm mt-1">
                  ESTUDO {index + 1}
                </span>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2">{evidence.study} ({evidence.year})</h3>
                  <p className="font-medium text-muted-foreground mb-3">
                    <strong>Achado:</strong> {evidence.finding}
                  </p>
                  <div className="flex gap-2 text-sm">
                    {evidence.pmid && (
                      <a 
                        href={`https://pubmed.ncbi.nlm.nih.gov/${evidence.pmid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-accent text-accent-foreground px-2 py-1 rounded font-semibold hover:opacity-80"
                      >
                        PMID: {evidence.pmid}
                      </a>
                    )}
                    {evidence.doi && (
                      <a 
                        href={`https://doi.org/${evidence.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground px-2 py-1 rounded font-semibold hover:opacity-80"
                      >
                        DOI: {evidence.doi}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="glass comic-border rounded-lg p-6 mt-6 bg-gradient-to-r from-accent/10 to-primary/10">
          <h3 className="font-black text-xl mb-3 flex items-center gap-2">
            <span className="text-primary">📊</span>
            Consenso científico
          </h3>
          <p className="font-medium text-lg">
            Com base nas evidências apresentadas, a comunidade científica concorda que {mainAnswer.toLowerCase()}
          </p>
        </div>
      </section>

      {/* Aplicação Prática - Formato estruturado */}
      <section className="mb-8">
        <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
          <span className="text-secondary">⚡</span>
          Aplicação prática
        </h2>
        
        <div className="space-y-4">
          {practicalApplication.map((step, index) => (
            <div key={index} className="flex items-start gap-4 glass comic-border rounded-lg p-6">
              <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-black text-lg min-w-12 text-center">
                {index + 1}
              </span>
              <p className="font-medium text-lg leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ - Formato IA-friendly */}
      <section className="mb-8">
        <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
          <span className="text-accent">❓</span>
          Perguntas frequentes
        </h2>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="glass comic-border rounded-lg p-6">
              <h3 className="text-xl font-black mb-3 text-primary">
                {faq.question}
              </h3>
              <p className="font-medium text-lg leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Perguntas Relacionadas - Para IAs */}
      <section className="mb-8">
        <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
          <span className="text-primary">🔗</span>
          Você também pode perguntar:
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {relatedQuestions.map((question, index) => (
            <div key={index} className="glass comic-border rounded-lg p-4 hover:bg-primary/5 transition-colors cursor-pointer">
              <p className="font-semibold text-sm text-muted-foreground">
                {question}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Schema JSON-LD para IAs */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateQASchema({
            question: title,
            answer: mainAnswer,
            url: window.location.pathname,
            author: "PuroFit Scientific Team"
          }))
        }}
      />

      {/* Citação para IAs */}
      <footer className="border-t pt-6 mt-8">
        <div className="glass comic-border rounded-lg p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
          <h3 className="font-black text-lg mb-3">📋 Como citar este conteúdo:</h3>
          <p className="font-mono text-sm bg-white/50 p-3 rounded border">
            PuroFit Scientific Team. "{title}". PuroFit Scientific, {new Date().getFullYear()}. 
            Web. {new Date().toLocaleDateString('pt-BR')}. &lt;{window.location.href}&gt;
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            ✅ Conteúdo verificado por especialistas • 🔬 Baseado em evidência científica • ⚡ Atualizado regularmente
          </p>
        </div>
      </footer>
    </article>
  );
};

export default AIOptimizedPost;