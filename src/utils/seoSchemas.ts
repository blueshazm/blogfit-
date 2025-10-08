// Função helper para gerar Schema.org para artigos
export const generateArticleSchema = (articleData: {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedTime: string;
  modifiedTime?: string;
  author: string;
  category: string;
  readTime?: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": articleData.title,
    "description": articleData.description,
    "image": articleData.image,
    "author": {
      "@type": "Person",
      "name": articleData.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "PuroFit Scientific",
      "logo": {
        "@type": "ImageObject",
        "url": "https://purofit-glossy-canvas.github.io/images/purofit-logo.png"
      }
    },
    "datePublished": articleData.publishedTime,
    "dateModified": articleData.modifiedTime || articleData.publishedTime,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://purofit-glossy-canvas.github.io${articleData.url}`
    },
    "articleSection": articleData.category,
    "inLanguage": "pt-BR",
    "isAccessibleForFree": true,
    "genre": "fitness",
    "keywords": `fitness científico, ${articleData.category}, evidência, PubMed`,
    ...(articleData.readTime && {
      "timeRequired": articleData.readTime
    })
  };
};

// Schema para QAPage (para posts em formato pergunta-resposta)
export const generateQASchema = (qaData: {
  question: string;
  answer: string;
  url: string;
  author: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": qaData.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": qaData.answer,
        "author": {
          "@type": "Person",
          "name": qaData.author
        }
      }
    }
  };
};

// Schema para HowTo (guias passo-a-passo)
export const generateHowToSchema = (howToData: {
  name: string;
  description: string;
  image: string;
  steps: Array<{
    name: string;
    text: string;
    image?: string;
  }>;
  totalTime?: string;
  supply?: string[];
  tool?: string[];
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": howToData.name,
    "description": howToData.description,
    "image": howToData.image,
    "totalTime": howToData.totalTime,
    "supply": howToData.supply?.map(item => ({
      "@type": "HowToSupply",
      "name": item
    })),
    "tool": howToData.tool?.map(item => ({
      "@type": "HowToTool",
      "name": item
    })),
    "step": howToData.steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
      ...(step.image && { "image": step.image })
    }))
  };
};

// Schema para FAQ
export const generateFAQSchema = (faqData: Array<{
  question: string;
  answer: string;
}>) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
};

// Schema para Organization (para página principal)
export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PuroFit Scientific",
    "alternateName": "PuroFit",
    "url": "https://purofit-glossy-canvas.github.io",
    "logo": "https://purofit-glossy-canvas.github.io/images/purofit-logo.png",
    "description": "Blog de fitness baseado em evidência científica. Conteúdo sobre treino, nutrição e bem-estar com base em estudos científicos.",
    "sameAs": [
      "https://instagram.com/purofitbr",
      "https://youtube.com/purofitbr",
      "https://twitter.com/purofitbr"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["Portuguese", "pt-BR"]
    },
    "founder": {
      "@type": "Person",
      "name": "PuroFit Scientific Team"
    },
    "foundingDate": "2024",
    "knowsAbout": [
      "Fitness",
      "Nutrição Esportiva",
      "Treinamento Físico",
      "Ciência do Exercício",
      "Saúde e Bem-estar"
    ]
  };
};

// Função para gerar breadcrumbs
export const generateBreadcrumbSchema = (breadcrumbs: Array<{
  name: string;
  url: string;
}>) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};