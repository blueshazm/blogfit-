import { useEffect } from 'react';
import { trackEvent } from '@/utils/analytics';

interface AffiliateTrackingProps {
  productId: string;
  productName: string;
  price: number;
  category: 'suplementos' | 'equipamentos' | 'cursos' | 'consultoria';
  affiliate: 'growth' | 'integralmedica' | 'max-titanium' | 'outros';
}

const AffiliateTracking = ({ 
  productId, 
  productName, 
  price, 
  category, 
  affiliate 
}: AffiliateTrackingProps) => {
  
  useEffect(() => {
    // Track affiliate link view
    trackEvent('affiliate_view', 'Monetization', `${affiliate}-${productId}`, 1);
  }, [productId, affiliate]);

  const handleAffiliateClick = () => {
    // Enhanced ecommerce tracking para GA4
    if (typeof gtag !== 'undefined') {
      gtag('event', 'affiliate_click', {
        currency: 'BRL',
        value: price,
        items: [{
          item_id: productId,
          item_name: productName,
          item_category: category,
          item_brand: affiliate,
          price: price,
          quantity: 1
        }]
      });
    }

    // Track with custom function
    trackEvent('affiliate_click', 'Monetization', `${affiliate}-${productName}`, price);
    
    // Track conversion funnel
    trackEvent('conversion_step_1', 'Funnel', 'affiliate_click', 1);
    
    console.log('🎯 Affiliate tracking:', {
      product: productName,
      affiliate,
      price,
      timestamp: new Date().toISOString()
    });
  };

  return { handleAffiliateClick };
};

// Hook para tracking de ROI de afiliados
export const useAffiliateROI = () => {
  const trackPurchase = (orderId: string, productData: AffiliateTrackingProps[], totalValue: number) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'purchase', {
        transaction_id: orderId,
        value: totalValue,
        currency: 'BRL',
        items: productData.map(product => ({
          item_id: product.productId,
          item_name: product.productName,
          item_category: product.category,
          item_brand: product.affiliate,
          price: product.price,
          quantity: 1
        }))
      });
    }

    // Track conversion completion
    trackEvent('purchase_complete', 'Conversion', `order-${orderId}`, totalValue);
    
    // Store for ROI calculation
    const conversionData = {
      orderId,
      products: productData,
      value: totalValue,
      timestamp: new Date().toISOString(),
      source: 'purofit_blog'
    };
    
    const existingConversions = JSON.parse(localStorage.getItem('purofit_conversions') || '[]');
    existingConversions.push(conversionData);
    localStorage.setItem('purofit_conversions', JSON.stringify(existingConversions));
  };

  const calculateROI = (timeframeDays: number = 30) => {
    const conversions = JSON.parse(localStorage.getItem('purofit_conversions') || '[]');
    const cutoffDate = new Date(Date.now() - timeframeDays * 24 * 60 * 60 * 1000);
    
    const recentConversions = conversions.filter((c: any) => 
      new Date(c.timestamp) > cutoffDate
    );
    
    const totalRevenue = recentConversions.reduce((sum: number, c: any) => sum + c.value, 0);
    const totalOrders = recentConversions.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    return {
      totalRevenue,
      totalOrders,
      avgOrderValue,
      timeframeDays,
      conversionsData: recentConversions
    };
  };

  return { trackPurchase, calculateROI };
};

// Componente para métricas de performance de afiliados
export const AffiliateMetricsDashboard = () => {
  const { calculateROI } = useAffiliateROI();
  const metrics30d = calculateROI(30);
  const metrics7d = calculateROI(7);

  return (
    <div className="glass comic-border rounded-xl p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
        💰 Métricas de Afiliados
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="font-bold text-green-800">📊 Últimos 30 dias</h3>
          <div className="mt-2 space-y-1">
            <p className="text-sm">Receita: R$ {metrics30d.totalRevenue.toFixed(2)}</p>
            <p className="text-sm">Pedidos: {metrics30d.totalOrders}</p>
            <p className="text-sm">Ticket médio: R$ {metrics30d.avgOrderValue.toFixed(2)}</p>
          </div>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h3 className="font-bold text-blue-800">📊 Últimos 7 dias</h3>
          <div className="mt-2 space-y-1">
            <p className="text-sm">Receita: R$ {metrics7d.totalRevenue.toFixed(2)}</p>
            <p className="text-sm">Pedidos: {metrics7d.totalOrders}</p>
            <p className="text-sm">Ticket médio: R$ {metrics7d.avgOrderValue.toFixed(2)}</p>
          </div>
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-bold mb-2">🎯 Metas do Plano Estratégico:</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-semibold">Mês 1-3:</p>
            <p>Meta: R$ 800-2.500/mês</p>
            <p className={metrics30d.totalRevenue >= 800 ? 'text-green-600' : 'text-red-600'}>
              Atual: R$ {metrics30d.totalRevenue.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="font-semibold">Conversões/mês:</p>
            <p>Meta: 100-500</p>
            <p className={metrics30d.totalOrders >= 100 ? 'text-green-600' : 'text-red-600'}>
              Atual: {metrics30d.totalOrders}
            </p>
          </div>
          <div>
            <p className="font-semibold">Ticket médio:</p>
            <p>Meta: R$ 15-50</p>
            <p className={metrics30d.avgOrderValue >= 15 ? 'text-green-600' : 'text-red-600'}>
              Atual: R$ {metrics30d.avgOrderValue.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateTracking;