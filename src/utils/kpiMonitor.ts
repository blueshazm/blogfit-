// Sistema de monitoramento de KPIs do Plano Estratégico
export interface KPIMetrics {
  // Tráfego
  monthlyVisitors: number;
  avgTimeOnPage: number; // em segundos
  bounceRate: number; // em porcentagem
  pagesPerSession: number;
  
  // Engajamento
  commentsPerPost: number;
  socialShares: number;
  newsletterSignupRate: number; // em porcentagem
  returnVisitorRate: number; // em porcentagem
  socialTrafficRate: number; // em porcentagem
  
  // SEO
  topKeywordsRanking: number; // quantidade de palavras-chave no top 10
  monthlyBacklinks: number;
  domainAuthority: number;
  organicTrafficGrowth: number; // em porcentagem mensal
  
  // Conversão
  affiliateClickRate: number; // em porcentagem
  affiliateConversionRate: number; // em porcentagem
  premiumSignupRate: number; // em porcentagem
  monthlyLeads: number;
  
  // Monetização
  monthlyRevenue: number;
  affiliateROI: number;
  avgOrderValue: number;
  
  // AI/Social específico
  aiCitationCount: number; // citações em IAs por mês
  socialReferralTraffic: number; // em porcentagem
}

export interface KPITarget {
  metric: keyof KPIMetrics;
  target: number;
  deadline: string; // formato: "2025-01-31"
  priority: 'high' | 'medium' | 'low';
  category: 'traffic' | 'engagement' | 'seo' | 'conversion' | 'revenue';
}

// Metas do Plano Estratégico - Ano 1
export const STRATEGIC_TARGETS: KPITarget[] = [
  // Tráfego (12 meses)
  { metric: 'monthlyVisitors', target: 50000, deadline: '2025-10-06', priority: 'high', category: 'traffic' },
  { metric: 'avgTimeOnPage', target: 180, deadline: '2025-10-06', priority: 'medium', category: 'engagement' },
  { metric: 'bounceRate', target: 40, deadline: '2025-10-06', priority: 'medium', category: 'traffic' },
  { metric: 'pagesPerSession', target: 2.5, deadline: '2025-10-06', priority: 'medium', category: 'engagement' },
  
  // Engajamento
  { metric: 'commentsPerPost', target: 10, deadline: '2025-01-06', priority: 'high', category: 'engagement' },
  { metric: 'socialShares', target: 50, deadline: '2025-01-06', priority: 'high', category: 'engagement' },
  { metric: 'newsletterSignupRate', target: 5, deadline: '2025-01-06', priority: 'high', category: 'conversion' },
  { metric: 'returnVisitorRate', target: 35, deadline: '2025-04-06', priority: 'medium', category: 'engagement' },
  { metric: 'socialTrafficRate', target: 25, deadline: '2025-01-06', priority: 'high', category: 'traffic' },
  
  // SEO
  { metric: 'topKeywordsRanking', target: 50, deadline: '2025-10-06', priority: 'high', category: 'seo' },
  { metric: 'monthlyBacklinks', target: 20, deadline: '2025-04-06', priority: 'high', category: 'seo' },
  { metric: 'domainAuthority', target: 40, deadline: '2025-10-06', priority: 'medium', category: 'seo' },
  { metric: 'organicTrafficGrowth', target: 20, deadline: '2025-01-06', priority: 'high', category: 'seo' },
  
  // Conversão
  { metric: 'affiliateClickRate', target: 2, deadline: '2025-01-06', priority: 'high', category: 'conversion' },
  { metric: 'affiliateConversionRate', target: 3, deadline: '2025-04-06', priority: 'high', category: 'conversion' },
  { metric: 'premiumSignupRate', target: 1.5, deadline: '2025-04-06', priority: 'medium', category: 'conversion' },
  { metric: 'monthlyLeads', target: 200, deadline: '2025-04-06', priority: 'high', category: 'conversion' },
  
  // Revenue
  { metric: 'monthlyRevenue', target: 12000, deadline: '2025-10-06', priority: 'high', category: 'revenue' },
  
  // Novos KPIs (AI + Social)
  { metric: 'aiCitationCount', target: 2, deadline: '2025-01-06', priority: 'high', category: 'seo' },
  { metric: 'socialReferralTraffic', target: 25, deadline: '2025-01-06', priority: 'high', category: 'traffic' }
];

export class KPIMonitor {
  private static STORAGE_KEY = 'purofit_kpi_data';

  static saveMetrics(date: string, metrics: Partial<KPIMetrics>) {
    const existing = this.getHistoricalData();
    existing[date] = { ...existing[date], ...metrics };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(existing));
  }

  static getHistoricalData(): Record<string, Partial<KPIMetrics>> {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  }

  static getLatestMetrics(): Partial<KPIMetrics> {
    const data = this.getHistoricalData();
    const dates = Object.keys(data).sort();
    return dates.length > 0 ? data[dates[dates.length - 1]] : {};
  }

  static checkTargets(): Array<{
    target: KPITarget;
    current: number | undefined;
    progress: number;
    status: 'on_track' | 'at_risk' | 'missed' | 'achieved';
    daysRemaining: number;
  }> {
    const currentMetrics = this.getLatestMetrics();
    const today = new Date();

    return STRATEGIC_TARGETS.map(target => {
      const current = currentMetrics[target.metric];
      const deadline = new Date(target.deadline);
      const daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      let progress = 0;
      let status: 'on_track' | 'at_risk' | 'missed' | 'achieved' = 'on_track';

      if (current !== undefined) {
        progress = (current / target.target) * 100;
        
        if (progress >= 100) {
          status = 'achieved';
        } else if (daysRemaining <= 0) {
          status = 'missed';
        } else if (progress < 50 && daysRemaining < 30) {
          status = 'at_risk';
        }
      }

      return {
        target,
        current,
        progress: Math.round(progress),
        status,
        daysRemaining
      };
    });
  }

  static generateWeeklyReport(): string {
    const targets = this.checkTargets();
    const achieved = targets.filter(t => t.status === 'achieved').length;
    const atRisk = targets.filter(t => t.status === 'at_risk').length;
    const missed = targets.filter(t => t.status === 'missed').length;
    
    return `
📊 RELATÓRIO SEMANAL KPIs - PUROFIT SCIENTIFIC
Data: ${new Date().toLocaleDateString('pt-BR')}

🎯 RESUMO GERAL:
✅ Metas alcançadas: ${achieved}/${targets.length}
⚠️ Metas em risco: ${atRisk}
❌ Metas perdidas: ${missed}

🔥 PRIORIDADES ALTA EM RISCO:
${targets
  .filter(t => t.target.priority === 'high' && t.status === 'at_risk')
  .map(t => `- ${t.target.metric}: ${t.current || 0}/${t.target.target} (${t.progress}%)`)
  .join('\n')}

📈 PRÓXIMAS METAS (30 dias):
${targets
  .filter(t => t.daysRemaining <= 30 && t.daysRemaining > 0)
  .map(t => `- ${t.target.metric}: ${t.daysRemaining} dias restantes`)
  .join('\n')}

🎊 METAS ALCANÇADAS:
${targets
  .filter(t => t.status === 'achieved')
  .map(t => `- ${t.target.metric}: ${t.current}/${t.target.target} ✅`)
  .join('\n')}

💡 AÇÕES RECOMENDADAS:
- Focar em metas de alta prioridade em risco
- Revisar estratégia para metas com baixo progresso
- Celebrar conquistas alcançadas
- Ajustar recursos para metas próximas do prazo

---
Gerado pelo Sistema de Monitoramento PuroFit Scientific
    `.trim();
  }
}

// Hook React para monitoramento de KPIs
export const useKPIMonitor = () => {
  const saveMetrics = (metrics: Partial<KPIMetrics>) => {
    const today = new Date().toISOString().split('T')[0];
    KPIMonitor.saveMetrics(today, metrics);
  };

  const getTargetStatus = () => KPIMonitor.checkTargets();
  const generateReport = () => KPIMonitor.generateWeeklyReport();
  const getLatestMetrics = () => KPIMonitor.getLatestMetrics();

  return {
    saveMetrics,
    getTargetStatus,
    generateReport,
    getLatestMetrics,
    targets: STRATEGIC_TARGETS
  };
};

// Sistema de notificações automáticas
export const setupKPINotifications = () => {
  const checkAndNotify = () => {
    const targets = KPIMonitor.checkTargets();
    const criticalTargets = targets.filter(t => 
      t.target.priority === 'high' && 
      (t.status === 'at_risk' || t.status === 'missed')
    );

    if (criticalTargets.length > 0) {
      console.warn('🚨 ALERTA KPI: Metas críticas precisam de atenção:', criticalTargets);
      
      // Em produção, você pode enviar para webhook do Slack, email, etc.
      const message = `ALERTA: ${criticalTargets.length} metas críticas precisam de atenção urgente no PuroFit Scientific.`;
      
      // Simular notificação (substitua por integração real)
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('PuroFit KPI Alert', {
          body: message,
          icon: '/favicon.ico'
        });
      }
    }
  };

  // Verificar KPIs toda segunda-feira às 9h
  const now = new Date();
  const nextMonday = new Date(now);
  nextMonday.setDate(now.getDate() + (1 + 7 - now.getDay()) % 7);
  nextMonday.setHours(9, 0, 0, 0);

  const timeUntilNextCheck = nextMonday.getTime() - now.getTime();
  
  setTimeout(() => {
    checkAndNotify();
    // Repetir semanalmente
    setInterval(checkAndNotify, 7 * 24 * 60 * 60 * 1000);
  }, timeUntilNextCheck);
};