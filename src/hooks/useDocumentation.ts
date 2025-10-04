import { useEffect, useRef, useCallback } from 'react';
import type React from 'react';
import DocumentationGenerator from '@/utils/documentationGenerator';

interface UseDocumentationOptions {
  /**
   * Se deve gerar documentação automaticamente durante desenvolvimento
   */
  autoGenerate?: boolean;
  
  /**
   * Componente específico para documentar
   */
  componentName?: string;
  
  /**
   * Callback quando documentação é gerada
   */
  onDocumentationGenerated?: (componentName: string) => void;
}

/**
 * Hook personalizado para geração automática de documentação
 * 
 * @param options - Opções de configuração
 * @returns Objeto com funções para controlar a documentação
 */
export const useDocumentation = (options: UseDocumentationOptions = {}) => {
  const {
    autoGenerate = false,
    componentName,
    onDocumentationGenerated
  } = options;

  const documentationGenerator = useRef<DocumentationGenerator | null>(null);
  const hasGenerated = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Inicializar gerador apenas uma vez
    if (!documentationGenerator.current) {
      documentationGenerator.current = new DocumentationGenerator();
    }
  }, []);

  /**
   * Gera documentação para um componente específico
   */
  const generateDocumentation = useCallback(async (name?: string) => {
    if (!documentationGenerator.current) return;

    try {
      const targetComponent = name || componentName;
      
      if (targetComponent) {
        console.log(`📝 Gerando documentação para: ${targetComponent}`);
        // Aqui você pode implementar lógica específica para um componente
        // Por enquanto, vamos gerar toda a documentação
        await documentationGenerator.current.generateAllDocumentation();
        
        onDocumentationGenerated?.(targetComponent);
        console.log(`✅ Documentação gerada para: ${targetComponent}`);
      } else {
        // Gerar documentação completa
        await documentationGenerator.current.generateAllDocumentation();
        console.log('✅ Documentação completa gerada!');
      }
    } catch (error) {
      console.error('❌ Erro ao gerar documentação:', error);
    }
  }, [componentName, onDocumentationGenerated]);

  useEffect(() => {
    // Gerar documentação automaticamente se habilitado
    if (autoGenerate && componentName && !hasGenerated.current.has(componentName)) {
      generateDocumentation(componentName);
      hasGenerated.current.add(componentName);
    }
  }, [autoGenerate, componentName, generateDocumentation]);

  /**
   * Limpa o cache de componentes já documentados
   */
  const clearCache = () => {
    hasGenerated.current.clear();
  };

  /**
   * Verifica se um componente já foi documentado
   */
  const isDocumented = (name: string): boolean => {
    return hasGenerated.current.has(name);
  };

  return {
    generateDocumentation,
    clearCache,
    isDocumented,
    isAutoGenerating: autoGenerate
  };
};

/**
 * Função utilitária para registrar componente para documentação
 */
export const registerComponentForDocumentation = (componentName: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`📋 Componente registrado para documentação: ${componentName}`);
  }
};

export default useDocumentation;