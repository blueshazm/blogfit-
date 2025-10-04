import React from 'react';
import { useDocumentation } from '@/hooks/useDocumentation';

/**
 * Componente de exemplo que demonstra o uso do sistema de documentação automática
 */
interface ExampleComponentProps {
  /** Título do exemplo */
  title: string;
  /** Descrição do exemplo */
  description?: string;
  /** Se deve mostrar o botão de ação */
  showActionButton?: boolean;
}

const ExampleComponent: React.FC<ExampleComponentProps> = ({
  title,
  description = "Exemplo de uso do sistema de documentação",
  showActionButton = true
}) => {
  // Hook para documentação automática
  const { generateDocumentation, isAutoGenerating } = useDocumentation({
    componentName: 'ExampleComponent',
    autoGenerate: process.env.NODE_ENV === 'development',
    onDocumentationGenerated: (componentName) => {
      console.log(`✅ Documentação gerada para: ${componentName}`);
    }
  });

  // Estado local
  const [isLoading, setIsLoading] = React.useState(false);

  // Função para gerar documentação manualmente
  const handleGenerateDocumentation = async () => {
    setIsLoading(true);
    try {
      await generateDocumentation();
      alert('Documentação gerada com sucesso! Verifique a pasta docs/');
    } catch (error) {
      console.error('Erro ao gerar documentação:', error);
      alert('Erro ao gerar documentação. Verifique o console.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {title}
        </h2>
        <p className="text-gray-600">
          {description}
        </p>
        
        {isAutoGenerating && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-blue-700 text-sm">
              🤖 Documentação automática ativada para desenvolvimento
            </p>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-md">
          <h3 className="font-semibold text-gray-800 mb-2">Como usar:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
            <li>Execute <code className="bg-gray-200 px-2 py-1 rounded">npm run docs:generate</code> para gerar toda a documentação</li>
            <li>Execute <code className="bg-gray-200 px-2 py-1 rounded">npm run docs:watch</code> para modo de observação automática</li>
            <li>Use o hook <code className="bg-gray-200 px-2 py-1 rounded">useDocumentation</code> em seus componentes</li>
            <li>Verifique a pasta <code className="bg-gray-200 px-2 py-1 rounded">docs/</code> para ver a documentação gerada</li>
          </ol>
        </div>

        <div className="bg-green-50 p-4 rounded-md">
          <h3 className="font-semibold text-gray-800 mb-2">Recursos incluídos:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
            <li>Extração automática de props, interfaces e tipos</li>
            <li>Documentação de variáveis e funções</li>
            <li>Lista de dependências e imports</li>
            <li>Exemplos de uso automáticos</li>
            <li>Templates padronizados em Markdown</li>
            <li>Suporte a componentes React/TypeScript</li>
          </ul>
        </div>

        {showActionButton && (
          <div className="pt-4 text-center">
            <button
              onClick={handleGenerateDocumentation}
              disabled={isLoading}
              className={`px-6 py-3 rounded-md font-medium transition-colors ${
                isLoading
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isLoading ? '⏳ Gerando...' : '📝 Gerar Documentação'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExampleComponent;