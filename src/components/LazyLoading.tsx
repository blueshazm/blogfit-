import { Suspense, lazy, ComponentType, useState, useRef, useEffect } from 'react';

// Loading component reutilizável
const LoadingSpinner = ({ message = 'Carregando...' }) => (
  <div className="flex items-center justify-center py-12">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-muted-foreground font-medium">{message}</p>
    </div>
  </div>
);

// HOC para lazy loading de componentes
export const withLazyLoading = <P extends object>(
  Component: ComponentType<P>,
  loadingMessage?: string
) => {
  return (props: P) => (
    <Suspense fallback={<LoadingSpinner message={loadingMessage} />}>
      <Component {...props} />
    </Suspense>
  );
};

// Componentes lazy carregados sob demanda
export const LazyAIMonitoringDashboard = lazy(() => import('@/components/AIMonitoringDashboard'));
export const LazyKPIDashboard = lazy(() => import('@/components/KPIDashboard'));
export const LazyAffiliateMetricsDashboard = lazy(() => import('@/components/AffiliateTracking').then(module => ({ default: module.AffiliateMetricsDashboard })));
export const LazyAdvancedEditor = lazy(() => import('@/components/AdvancedEditor'));
export const LazyMediaLibrary = lazy(() => import('@/components/MediaLibrary'));
export const LazyBackupManager = lazy(() => import('@/components/BackupManager'));

// Componentes com lazy loading aplicado
export const AIMonitoringDashboard = withLazyLoading(LazyAIMonitoringDashboard, 'Carregando dashboard de IA...');
export const KPIDashboard = withLazyLoading(LazyKPIDashboard, 'Carregando métricas...');
export const AffiliateMetricsDashboard = withLazyLoading(LazyAffiliateMetricsDashboard, 'Carregando dados de afiliados...');
export const AdvancedEditor = withLazyLoading(LazyAdvancedEditor, 'Carregando editor...');
export const MediaLibrary = withLazyLoading(LazyMediaLibrary, 'Carregando biblioteca de mídia...');
export const BackupManager = withLazyLoading(LazyBackupManager, 'Carregando gerenciador de backup...');

// Hook para preload de componentes quando necessário
export const usePreloadComponent = () => {
  const preloadComponent = (componentImport: () => Promise<{ default: ComponentType<unknown> }>) => {
    // Preload o componente quando há interação do usuário
    const handlePreload = () => {
      componentImport();
    };

    return {
      onMouseEnter: handlePreload,
      onFocus: handlePreload
    };
  };

  return { preloadComponent };
};

// Componente para seções não críticas (below the fold)
interface LazySection {
  children: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  fallback?: React.ReactNode;
}

export const LazySection = ({ 
  children, 
  threshold = 0.1, 
  rootMargin = '100px',
  fallback = <LoadingSpinner message="Carregando seção..." />
}: LazySection) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return (
    <div ref={ref}>
      {isVisible ? children : fallback}
    </div>
  );
};

export default LoadingSpinner;