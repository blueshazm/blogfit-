import { useEffect } from 'react';

// Extend window interface for gtag and plausible
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    plausible: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

// Google Analytics 4 tracking functions
export const gtag = (...args: unknown[]) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag(...args);
  }
};

// Track page views
export const trackPageView = (url: string, title: string) => {
  gtag('config', 'G-XXXXXXXXXX', {
    page_location: url,
    page_title: title,
  });
};

// Track custom events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Track social sharing
export const trackSocialShare = (platform: string, postTitle: string, postUrl: string) => {
  trackEvent('share', 'Social', `${platform}: ${postTitle}`, 1);
  
  // Also track with Plausible if available
  if (typeof window !== 'undefined' && window.plausible) {
    window.plausible('Social Share', {
      props: {
        platform: platform,
        post: postTitle,
        url: postUrl
      }
    });
  }
};

// Track post engagement
export const trackPostEngagement = (postId: string, action: 'read_time' | 'scroll_depth' | 'complete_read', value?: number) => {
  trackEvent(action, 'Post Engagement', `Post ${postId}`, value);
};

// Track newsletter signups
export const trackNewsletterSignup = (source: string) => {
  trackEvent('newsletter_signup', 'Conversion', source, 1);
};

// Track fitness category interactions
export const trackFitnessCategory = (category: 'treino' | 'nutricao' | 'bem-estar', action: string) => {
  trackEvent(action, 'Fitness Category', category, 1);
};

// Hook for tracking page views in React Router
export const usePageTracking = () => {
  useEffect(() => {
    const trackPageChange = () => {
      const url = window.location.href;
      const title = document.title;
      trackPageView(url, title);
    };

    // Track initial page load
    trackPageChange();

    // Track navigation changes (for SPA)
    window.addEventListener('popstate', trackPageChange);
    
    return () => {
      window.removeEventListener('popstate', trackPageChange);
    };
  }, []);
};

// Performance monitoring hook
export const usePerformanceTracking = () => {
  useEffect(() => {
    // Track basic performance metrics
    if (typeof window !== 'undefined' && 'performance' in window) {
      const paintEntries = performance.getEntriesByType('paint');
      paintEntries.forEach((entry) => {
        trackEvent('performance', 'Paint Timing', entry.name, Math.round(entry.startTime));
      });
      
      // Track navigation timing
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navEntry) {
        const loadTime = navEntry.loadEventEnd - navEntry.loadEventStart;
        const domContentLoaded = navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart;
        
        trackEvent('performance', 'Load Time', 'Total', Math.round(loadTime));
        trackEvent('performance', 'DOM Content Loaded', 'Time', Math.round(domContentLoaded));
      }
    }
  }, []);
};

// Search Console helper - track internal searches
export const trackInternalSearch = (query: string, results: number) => {
  trackEvent('search', 'Internal Search', query, results);
};

// Track scientific citations clicks
export const trackCitationClick = (pmid: string, postId: string) => {
  trackEvent('citation_click', 'Scientific Content', `PMID: ${pmid}`, 1);
};

export default {
  trackPageView,
  trackEvent,
  trackSocialShare,
  trackPostEngagement,
  trackNewsletterSignup,
  trackFitnessCategory,
  trackInternalSearch,
  trackCitationClick,
  usePageTracking,
  usePerformanceTracking
};