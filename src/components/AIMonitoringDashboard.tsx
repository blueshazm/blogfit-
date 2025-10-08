import { useAIIndexingTracker } from '@/utils/aiIndexingTracker';

const AIMonitoringDashboard = () => {
  const { getLatestResults, generateReport } = useAIIndexingTracker();
  const results = getLatestResults();

  return (
    <div className="glass comic-border rounded-xl p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
        🤖 Monitoramento de IAs
      </h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {results.map(result => (
          <div key={result.platform} className={`p-4 rounded-lg border-2 ${
            result.isIndexed ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
          }`}>
            <h3 className="font-bold capitalize">{result.platform}</h3>
            <p className={`text-sm ${result.isIndexed ? 'text-green-700' : 'text-red-700'}`}>
              {result.isIndexed ? '✅ Indexado' : '❌ Não indexado'}
            </p>
            <p className="text-xs text-gray-600">
              {new Date(result.lastChecked).toLocaleDateString('pt-BR')}
            </p>
          </div>
        ))}
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-bold mb-2">📊 Relatório Completo:</h3>
        <pre className="text-xs whitespace-pre-wrap">
          {generateReport()}
        </pre>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-bold text-blue-800 mb-2">📋 Como usar este dashboard:</h3>
        <ol className="text-sm text-blue-700 space-y-1">
          <li>1. Teste manualmente as queries nas plataformas de IA</li>
          <li>2. Registre os resultados usando o hook useAIIndexingTracker</li>
          <li>3. Monitore as métricas semanalmente</li>
          <li>4. Ajuste o conteúdo baseado nos insights</li>
        </ol>
      </div>
    </div>
  );
};

export default AIMonitoringDashboard;