// Gerador de sitemap dinâmico para SEO
export interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
}

export interface PostData {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  slug?: string;
  publishedTime?: string;
  modifiedTime?: string;
  featured?: boolean;
}

export class SitemapGenerator {
  private baseUrl = 'https://purofit-glossy-canvas.github.io';
  private entries: SitemapEntry[] = [];

  constructor() {
    this.addStaticPages();
  }

  private addStaticPages() {
    // Páginas estáticas
    this.entries = [
      {
        loc: '/',
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'daily',
        priority: '1.0'
      },
      {
        loc: '/about',
        lastmod: '2025-10-06',
        changefreq: 'monthly',
        priority: '0.7'
      },
      {
        loc: '/contact',
        lastmod: '2025-10-06',
        changefreq: 'monthly',
        priority: '0.5'
      }
    ];
  }

  addPost(postData: {
    id: number;
    slug?: string;
    publishedTime: string;
    modifiedTime?: string;
    category: string;
    priority?: number;
  }) {
    const url = postData.slug ? `/post/${postData.slug}` : `/post/${postData.id}`;
    
    // Prioridade baseada na categoria
    let priority = '0.8';
    if (postData.category === 'Nutrição' || postData.category === 'Treino') {
      priority = '0.9';
    }
    if (postData.priority) {
      priority = (postData.priority / 10).toString();
    }

    this.entries.push({
      loc: url,
      lastmod: postData.modifiedTime || postData.publishedTime,
      changefreq: 'weekly',
      priority
    });
  }

  addCategory(category: string) {
    this.entries.push({
      loc: `/category/${category.toLowerCase().replace(/\s+/g, '-')}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: '0.7'
    });
  }

  generateXML(): string {
    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n';
    const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    const urlsetClose = '</urlset>';

    const urls = this.entries.map(entry => {
      return `  <url>
    <loc>${this.baseUrl}${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    }).join('\n');

    return xmlHeader + urlsetOpen + urls + '\n' + urlsetClose;
  }

  generateRobotsTxt(): string {
    return `User-agent: *
Allow: /

# Sitemaps
Sitemap: ${this.baseUrl}/sitemap.xml

# Específico para bots de IA
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: CCBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Claude-Web
Allow: /

# Bloquear crawlers desnecessários
User-agent: AhrefsBot
Disallow: /

User-agent: MJ12bot
Disallow: /

# Otimizações
Crawl-delay: 1

# Links importantes
# Homepage: ${this.baseUrl}
# RSS Feed: ${this.baseUrl}/feed.xml
# Contato: ${this.baseUrl}/contact`;
  }

  // Gerar sitemap com dados dos posts existentes
  static generateFromPosts(posts: PostData[]): string {
    const generator = new SitemapGenerator();
    
    // Adicionar posts
    posts.forEach(post => {
      generator.addPost({
        id: post.id,
        slug: post.slug,
        publishedTime: post.publishedTime || '2025-10-06',
        modifiedTime: post.modifiedTime,
        category: post.category,
        priority: post.featured ? 10 : 8
      });
    });

    // Adicionar categorias únicas
    const categories = [...new Set(posts.map(p => p.category))];
    categories.forEach(category => {
      generator.addCategory(category);
    });

    return generator.generateXML();
  }
}

// Hook para automatizar geração de sitemap
export const useSitemapGenerator = () => {
  const generateSitemap = (posts: PostData[]) => {
    const xml = SitemapGenerator.generateFromPosts(posts);
    
    // Em ambiente de desenvolvimento, salvar no console
    if (process.env.NODE_ENV === 'development') {
      console.log('📋 Sitemap gerado:', xml);
    }
    
    return xml;
  };

  const downloadSitemap = (posts: PostData[]) => {
    const xml = generateSitemap(posts);
    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const generateRobots = () => {
    const generator = new SitemapGenerator();
    return generator.generateRobotsTxt();
  };

  return {
    generateSitemap,
    downloadSitemap,
    generateRobots
  };
};

// RSS Feed Generator para SEO adicional
export class RSSGenerator {
  private baseUrl = 'https://purofit-glossy-canvas.github.io';
  
  generateFeed(posts: PostData[]): string {
    const rssHeader = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PuroFit Scientific - Fitness Baseado em Evidência</title>
    <description>Blog de fitness baseado em evidência científica. Conteúdo sobre treino, nutrição e bem-estar com base em estudos científicos validados.</description>
    <link>${this.baseUrl}</link>
    <atom:link href="${this.baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    <language>pt-BR</language>
    <category>Fitness</category>
    <category>Nutrição</category>
    <category>Ciência</category>
    <generator>PuroFit Scientific RSS Generator</generator>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`;

    const items = posts.slice(0, 20).map(post => {
      const pubDate = new Date(post.publishedTime || '2025-10-06').toUTCString();
      const url = `${this.baseUrl}/post/${post.slug || post.id}`;
      
      return `    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.excerpt}]]></description>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <category><![CDATA[${post.category}]]></category>
      <pubDate>${pubDate}</pubDate>
      <author>contato@purofit.com (PuroFit Scientific Team)</author>
    </item>`;
    }).join('\n');

    return rssHeader + '\n' + items + '\n  </channel>\n</rss>';
  }
}