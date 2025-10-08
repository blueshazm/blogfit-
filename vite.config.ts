import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { visualizer } from 'rollup-plugin-visualizer';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(), 
    mode === "development" && componentTagger(),
    // Bundle analyzer para otimização
    mode === "production" && visualizer({
      filename: 'dist/stats.html',
      open: false,
      gzipSize: true,
      brotliSize: true,
    })
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Otimizações de performance
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'lucide-react',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-select',
      '@radix-ui/react-tabs',
      'class-variance-authority',
      'clsx',
      'tailwind-merge'
    ],
    exclude: ['tinymce'] // Carregar sob demanda
  },
  build: {
    sourcemap: true, // Habilitar para debugging em produção
    // Otimizar tamanho dos chunks
    chunkSizeWarningLimit: 1000,
    // Minificação otimizada
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // React core
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // UI Libraries
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-select', '@radix-ui/react-switch', '@radix-ui/react-tabs'],
          
          // CMS Feature chunk (lazy loaded)
          'cms-chunk': ['./src/components/ContentManagementSystem'],
          
          // Analytics Feature chunk (lazy loaded)
          'analytics-chunk': ['./src/components/KPIDashboard', './src/components/AIMonitoringDashboard'],
          
          // PWA Feature chunk (lazy loaded)
          'pwa-chunk': ['./src/components/PWAManager', './src/components/NewsletterSystem'],
          
          // Date/File utilities
          'utils-vendor': ['date-fns', 'jszip', 'file-saver', 'uuid', 'browser-image-compression'],
          
          // Dropzone
          'dropzone-vendor': ['react-dropzone'],
          
          // Icons
          'icons-vendor': ['lucide-react'],
          
          // CMS Components (lazy loaded)
          'cms-components': [
            './src/components/AdvancedEditor',
            './src/components/MediaLibrary', 
            './src/components/CategoryManager',
            './src/components/BackupManager'
          ],
          
          // CMS Libraries
          'cms-libs': [
            './src/lib/backup/BackupManager',
            './src/lib/categories/CategoryManager',
            './src/lib/media/MediaManager'
          ]
        },
        // Optimize chunk size
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/').pop().replace('.tsx', '').replace('.ts', '') : 'chunk';
          return `assets/${facadeModuleId}-[hash].js`;
        }
      }
    },
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 600,
  },
}));
