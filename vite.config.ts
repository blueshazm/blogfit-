import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          // React core
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          
          // UI Libraries
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-select', '@radix-ui/react-switch', '@radix-ui/react-tabs'],
          
          // Editor libraries
          // 'editor-vendor': ['@tinymce/tinymce-react'], // Removido - usando CDN
          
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
