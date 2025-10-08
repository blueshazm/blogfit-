// Utilidades para monitorar indexação por IAs
export interface AIIndexingStatus {
  platform: 'perplexity' | 'chatgpt' | 'gemini' | 'claude' | 'you.com';
  lastChecked: string;
  isIndexed: boolean;
  citationUrl?: string;
  confidence: 'high' | 'medium' | 'low';
  notes?: string;
}

// Queries de teste para verificar se o conteúdo está sendo citado pelas IAs
export const AI_TEST_QUERIES = {
  creatina: [
    "Creatina funciona para hipertrofia muscular segundo estudos científicos?",
    "Qual a dosagem de creatina baseada em evidência científica?",
    "Creatina monoidratada benefícios estudos PubMed",
    "Meta-análise creatina hipertrofia 2024"
  ],
  hiit: [
    "HIIT é melhor que cardio tradicional para perda de gordura?",
    "Treino HIIT 20 minutos eficácia científica",
    "High Intensity Interval Training evidências PubMed",
    "HIIT vs cardio steady state estudos comparativos"
  ],
  proteina: [
    "Quantas proteínas para hipertrofia segundo ciência?",
    "Dosagem proteína ganho massa muscular estudos",
    "Proteína por kg peso corporal hipertrofia evidência",
    "Meta-análise proteína síntese muscular"
  ]
};

// Template de email para testar IAs manualmente
export const generateAITestEmail = (topic: string, queries: string[]) => {
  const subject = `🤖 Teste de Indexação IA - ${topic} - ${new Date().toLocaleDateString('pt-BR')}`;
  
  const body = `
Olá equipe PuroFit,

Esta é uma verificação semanal da indexação do nosso conteúdo pelas principais IAs.

📊 TÓPICO: ${topic}
📅 DATA: ${new Date().toLocaleDateString('pt-BR')}

🔍 QUERIES PARA TESTAR:
${queries.map((query, index) => `${index + 1}. "${query}"`).join('\n')}

📱 PLATAFORMAS PARA VERIFICAR:
1. Perplexity.ai - https://www.perplexity.ai/
2. ChatGPT - https://chat.openai.com/
3. Google Gemini - https://gemini.google.com/
4. Claude - https://claude.ai/
5. You.com - https://you.com/

✅ CHECKLIST DE VERIFICAÇÃO:
- [ ] Conteúdo aparece como fonte citada?
- [ ] Resposta está alinhada com nosso conteúdo?
- [ ] Link do PuroFit está sendo mencionado?
- [ ] Informações científicas estão corretas?

📈 MÉTRICAS A COLETAR:
- Posição nas fontes (1º, 2º, 3º...)
- Porcentagem de resposta baseada no nosso conteúdo
- Qualidade da citação (link direto vs menção)
- Precisão das informações reproduzidas

📋 FORMULÁRIO DE RESPOSTA:
Platform: ___________
Query: ______________
Indexed: ✅ / ❌
Position: ___________
Quality: Alto / Médio / Baixo
Notes: ______________

---

🎯 OBJETIVO: Ser citado como fonte primária em pelo menos 2 IAs diferentes.

Para dúvidas: estrategia@purofit.com

PuroFit Scientific Team
`;

  return { subject, body };
};

// Sistema de tracking manual para performance das IAs
export class AIIndexingTracker {
  private static STORAGE_KEY = 'purofit_ai_indexing';

  static saveResult(result: AIIndexingStatus) {
    const existing = this.getResults();
    const updated = existing.filter(r => 
      !(r.platform === result.platform && r.lastChecked === result.lastChecked)
    );
    updated.push(result);
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
  }

  static getResults(): AIIndexingStatus[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  static getLatestResults(): AIIndexingStatus[] {
    const results = this.getResults();
    const latest = new Map<string, AIIndexingStatus>();
    
    results.forEach(result => {
      const key = result.platform;
      if (!latest.has(key) || new Date(result.lastChecked) > new Date(latest.get(key)!.lastChecked)) {
        latest.set(key, result);
      }
    });
    
    return Array.from(latest.values());
  }

  static generateReport(): string {
    const results = this.getLatestResults();
    const indexed = results.filter(r => r.isIndexed).length;
    const total = results.length;
    const percentage = total > 0 ? Math.round((indexed / total) * 100) : 0;

    return `
📊 RELATÓRIO DE INDEXAÇÃO IA - ${new Date().toLocaleDateString('pt-BR')}

🎯 PERFORMANCE GERAL: ${indexed}/${total} plataformas (${percentage}%)

📈 DETALHES POR PLATAFORMA:
${results.map(r => `
${r.platform.toUpperCase()}: ${r.isIndexed ? '✅' : '❌'}
- Última verificação: ${r.lastChecked}
- Confiança: ${r.confidence}
${r.citationUrl ? `- URL citada: ${r.citationUrl}` : ''}
${r.notes ? `- Notas: ${r.notes}` : ''}
`).join('\n')}

${percentage >= 50 ? '🎉 EXCELENTE!' : percentage >= 30 ? '⚡ BOM PROGRESSO' : '🔧 PRECISA MELHORAR'}

PRÓXIMOS PASSOS:
${percentage < 50 ? '- Otimizar conteúdo para formato IA-friendly' : ''}
${percentage < 30 ? '- Revisar estrutura de perguntas e respostas' : ''}
- Continuar monitoramento semanal
- Criar mais conteúdo científico estruturado

---
PuroFit Scientific AI Monitoring System
    `.trim();
  }
}

// Hook React para usar o tracker
export const useAIIndexingTracker = () => {
  const saveResult = (result: Omit<AIIndexingStatus, 'lastChecked'>) => {
    AIIndexingTracker.saveResult({
      ...result,
      lastChecked: new Date().toISOString()
    });
  };

  const getLatestResults = () => AIIndexingTracker.getLatestResults();
  const generateReport = () => AIIndexingTracker.generateReport();

  return {
    saveResult,
    getLatestResults,
    generateReport
  };
};

