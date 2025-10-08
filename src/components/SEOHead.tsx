import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  category?: string;
  tags?: string[];
  readTime?: string;
  schema?: object;
}

const SEOHead = ({
  title,
  description,
  url = '',
  image = 'https://purofit-glossy-canvas.github.io/images/purofit-og-default.jpg',
  type = 'article',
  publishedTime,
  modifiedTime,
  author = 'PuroFit Scientific Team',
  category = 'fitness',
  tags = [],
  readTime,
  schema
}: SEOProps) => {
  
  useEffect(() => {
    // Atualizar title da página
    document.title = `${title} | PuroFit Scientific - Fitness Baseado em Evidência`;
    
    // Função para atualizar/criar meta tags
    const updateMetaTag = (name: string, content: string, isProperty?: boolean) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (isProperty) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Meta tags básicas
    updateMetaTag('description', `${description} | Estudos científicos, PubMed, evidência fitness`);
    updateMetaTag('keywords', `${category}, fitness científico, evidencia, pubmed, brasil, ${tags.join(', ')}`);
    updateMetaTag('author', author);
    
    // Open Graph tags para Instagram Stories e Facebook
    updateMetaTag('og:title', `${title} | PuroFit Scientific`, true);
    updateMetaTag('og:description', `${description} | Fitness baseado em evidência científica`, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', `https://purofit-glossy-canvas.github.io${url}`, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:image:width', '1200', true);
    updateMetaTag('og:image:height', '630', true);
    updateMetaTag('og:image:alt', `${title} - PuroFit Scientific`, true);
    updateMetaTag('og:site_name', 'PuroFit Scientific', true);
    updateMetaTag('og:locale', 'pt_BR', true);
    
    // Artigo específico Open Graph
    if (type === 'article' && publishedTime) {
      updateMetaTag('article:published_time', publishedTime, true);
      updateMetaTag('article:author', author, true);
      updateMetaTag('article:section', category, true);
      if (modifiedTime) {
        updateMetaTag('article:modified_time', modifiedTime, true);
      }
      if (readTime) {
        updateMetaTag('article:reading_time', readTime, true);
      }
      tags.forEach(tag => {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'article:tag');
        meta.setAttribute('content', tag);
        document.head.appendChild(meta);
      });
    }
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:site', '@PuroFitBR');
    updateMetaTag('twitter:creator', '@PuroFitBR');
    updateMetaTag('twitter:title', `${title} | PuroFit Scientific`);
    updateMetaTag('twitter:description', `${description} | Fitness baseado em evidência científica`);
    updateMetaTag('twitter:image', image);
    updateMetaTag('twitter:image:alt', `${title} - PuroFit Scientific`);
    
    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://purofit-glossy-canvas.github.io${url}`);
    
    // Schema.org JSON-LD
    if (schema) {
      let schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (schemaScript) {
        document.head.removeChild(schemaScript);
      }
      
      schemaScript = document.createElement('script');
      schemaScript.setAttribute('type', 'application/ld+json');
      schemaScript.textContent = JSON.stringify(schema);
      document.head.appendChild(schemaScript);
    }
    
    // Cleanup function para remover meta tags antigas quando o componente desmonta
    return () => {
      // Não removemos meta tags no cleanup para evitar conflitos de navegação
    };
  }, [title, description, url, image, type, publishedTime, modifiedTime, author, category, tags, readTime, schema]);

  return null; // Este componente não renderiza nada visualmente
};



export default SEOHead;