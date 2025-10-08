import { useKPIMonitor } from '@/utils/kpiMonitor';
import { useEffect, useState } from 'react';

const KPIDashboard = () => {
  const { getTargetStatus, generateReport, getLatestMetrics } = useKPIMonitor();
  const [targets, setTargets] = useState(getTargetStatus());
  const [metrics, setMetrics] = useState(getLatestMetrics());

  useEffect(() => {
    // Atualizar dados a cada minuto
    const interval = setInterval(() => {
      setTargets(getTargetStatus());
      setMetrics(getLatestMetrics());
    }, 60000);

    return () => clearInterval(interval);
  }, [getTargetStatus, getLatestMetrics]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'achieved': return 'text-green-600 bg-green-50 border-green-200';
      case 'on_track': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'at_risk': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'missed': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'achieved': return '✅';
      case 'on_track': return '🎯';
      case 'at_risk': return '⚠️';
      case 'missed': return '❌';
      default: return '⏳';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'traffic': return '📊';
      case 'engagement': return '💬';
      case 'seo': return '🔍';
      case 'conversion': return '🎯';
      case 'revenue': return '💰';
      default: return '📈';
    }
  };

  const priorityTargets = targets.filter(t => t.target.priority === 'high');
  const achievedCount = targets.filter(t => t.status === 'achieved').length;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header com estatísticas gerais */}
      <div className="glass comic-border rounded-xl p-6">
        <h1 className="text-3xl font-black mb-6 flex items-center gap-3">
          📊 Dashboard KPIs - PuroFit Scientific
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✅</span>
              <div>
                <p className="text-sm text-green-600 font-medium">Metas Alcançadas</p>
                <p className="text-2xl font-black text-green-800">{achievedCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <div>
                <p className="text-sm text-blue-600 font-medium">Total de Metas</p>
                <p className="text-2xl font-black text-blue-800">{targets.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-sm text-yellow-600 font-medium">Em Risco</p>
                <p className="text-2xl font-black text-yellow-800">
                  {targets.filter(t => t.status === 'at_risk').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="text-sm text-purple-600 font-medium">Alta Prioridade</p>
                <p className="text-2xl font-black text-purple-800">{priorityTargets.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metas de Alta Prioridade */}
      <div className="glass comic-border rounded-xl p-6">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          🔥 Metas de Alta Prioridade
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {priorityTargets.map((item, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 ${getStatusColor(item.status)}`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span>{getCategoryIcon(item.target.category)}</span>
                  <span className="font-bold text-sm capitalize">
                    {item.target.metric.replace(/([A-Z])/g, ' $1').toLowerCase()}
                  </span>
                </div>
                <span className="text-lg">{getStatusIcon(item.status)}</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Atual:</span>
                  <span className="font-bold">{item.current || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Meta:</span>
                  <span className="font-bold">{item.target.target}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Progresso:</span>
                  <span className="font-bold">{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.status === 'achieved' ? 'bg-green-500' :
                      item.status === 'on_track' ? 'bg-blue-500' :
                      item.status === 'at_risk' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(item.progress, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600">
                  {item.daysRemaining > 0 ? `${item.daysRemaining} dias restantes` : 'Prazo expirado'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Relatório Semanal */}
      <div className="glass comic-border rounded-xl p-6">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          📋 Relatório Semanal
        </h2>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <pre className="text-sm whitespace-pre-wrap font-mono">
            {generateReport()}
          </pre>
        </div>
      </div>

      {/* Todas as Metas por Categoria */}
      <div className="glass comic-border rounded-xl p-6">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          📈 Todas as Metas por Categoria
        </h2>
        
        {['traffic', 'engagement', 'seo', 'conversion', 'revenue'].map(category => {
          const categoryTargets = targets.filter(t => t.target.category === category);
          if (categoryTargets.length === 0) return null;
          
          return (
            <div key={category} className="mb-6">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2 capitalize">
                {getCategoryIcon(category)} {category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {categoryTargets.map((item, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${getStatusColor(item.status)}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium capitalize">
                        {item.target.metric.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </span>
                      <span>{getStatusIcon(item.status)}</span>
                    </div>
                    <p className="text-sm font-bold">
                      {item.current || 0} / {item.target.target}
                    </p>
                    <p className="text-xs text-gray-600">
                      {item.progress}% • {item.target.priority}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KPIDashboard;