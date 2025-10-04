import React from 'react';
import { HelpCircle, CheckCircle, BookOpen } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  citation?: string;
  pmid?: string;
}

interface FAQSectionProps {
  title?: string;
  faqs: FAQItem[];
  postTitle: string;
  postUrl: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({ 
  title = "Perguntas Frequentes", 
  faqs, 
  postTitle,
  postUrl 
}) => {
  // Generate Schema.org QAPage markup
  const generateQASchema = () => {
    const questions = faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer + (faq.citation ? ` Fonte: ${faq.citation}` : '')
      }
    }));

    return {
      "@context": "https://schema.org",
      "@type": "QAPage",
      "mainEntity": questions
    };
  };

  return (
    <>
      {/* Schema.org Markup for AI and Google */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(generateQASchema()) 
        }}
      />
      
      <div className="my-12 space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {title}
          </h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="glass comic-border rounded-xl p-6 hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                    <span className="text-white font-black text-sm">{index + 1}</span>
                  </div>
                </div>
                
                <div className="flex-1 space-y-3">
                  <h3 className="text-xl font-black text-foreground leading-tight">
                    {faq.question}
                  </h3>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-muted-foreground font-medium leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </div>
                  
                  {(faq.citation || faq.pmid) && (
                    <div className="flex items-center gap-2 mt-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border-l-4 border-blue-500">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        <strong>Fonte científica:</strong>{' '}
                        {faq.citation}
                        {faq.pmid && (
                          <>
                            {' '}| <a 
                              href={`https://pubmed.ncbi.nlm.nih.gov/${faq.pmid}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline hover:no-underline font-semibold"
                            >
                              PubMed ID: {faq.pmid}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
            <div className="text-sm text-green-700 dark:text-green-300">
              <p className="font-semibold mb-1">💡 Todas as informações são baseadas em evidências científicas</p>
              <p>
                Este conteúdo foi elaborado com base em estudos revisados por pares e diretrizes de organizações científicas reconhecidas. 
                Sempre consulte um profissional de saúde antes de fazer mudanças significativas em sua dieta ou rotina de exercícios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQSection;