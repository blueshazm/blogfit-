import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

// Tipagem para o TinyMCE global
interface TinyMCEEditor {
  getContent(): string;
  setContent(content: string): void;
  insertContent(content: string): void;
  execCommand(command: string): void;
  on(event: string, callback: () => void): void;
  remove(): void;
}

interface TinyMCE {
  init(config: Record<string, unknown>): void;
}

declare global {
  interface Window {
    tinymce: TinyMCE;
  }
}
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Maximize2, 
  Minimize2, 
  Eye, 
  Code, 
  Image, 
  Table, 
  List, 
  Bold, 
  Italic, 
  Link,
  Save,
  Undo,
  Redo
} from 'lucide-react';
import MediaLibrary from './MediaLibrary';
import { MediaFile } from '@/lib/media/MediaManager';

interface AdvancedEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  height?: number;
  onSave?: () => void;
}

const AdvancedEditor: React.FC<AdvancedEditorProps> = ({
  value,
  onChange,
  placeholder = "Comece a escrever seu conteúdo...",
  height = 400,
  onSave
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [htmlContent, setHtmlContent] = useState(value);
  const editorRef = useRef<TinyMCEEditor | null>(null);

  useEffect(() => {
    setHtmlContent(value);
  }, [value]);

  const handleEditorChange = (content: string) => {
    setHtmlContent(content);
    onChange(content);
  };

  const insertImage = (file: MediaFile) => {
    if (editorRef.current) {
      const imageHtml = `<img src="${file.url}" alt="${file.alt || file.originalName}" style="max-width: 100%; height: auto;" />`;
      editorRef.current.insertContent(imageHtml);
    }
    setShowMediaLibrary(false);
  };

  const insertTable = () => {
    if (editorRef.current) {
      const tableHtml = `
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th style="border: 1px solid #ddd; padding: 8px;">Cabeçalho 1</th>
              <th style="border: 1px solid #ddd; padding: 8px;">Cabeçalho 2</th>
              <th style="border: 1px solid #ddd; padding: 8px;">Cabeçalho 3</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 1</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 2</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 3</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 4</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 5</td>
              <td style="border: 1px solid #ddd; padding: 8px;">Célula 6</td>
            </tr>
          </tbody>
        </table>
      `;
      editorRef.current.insertContent(tableHtml);
    }
  };

  const insertList = (type: 'ul' | 'ol') => {
    if (editorRef.current) {
      const listHtml = type === 'ul' 
        ? '<ul><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul>'
        : '<ol><li>Item 1</li><li>Item 2</li><li>Item 3</li></ol>';
      editorRef.current.insertContent(listHtml);
    }
  };

  const editorConfig = {
    apiKey: import.meta.env.VITE_TINYMCE_API_KEY || '8qvlone3y5v7d00krgy292batvlguuxpatlzst010ou9a5cl',
    height: isFullscreen ? '90vh' : height,
    menubar: true,
    plugins: [
      'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
      'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
      'insertdatetime', 'media', 'table', 'help', 'wordcount'
    ],
    toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | ' +
             'link image media table | align lineheight | ' +
             'checklist numlist bullist indent outdent | charmap | ' +
             'removeformat | fullscreen preview',
    content_style: `
      body { 
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
        font-size: 16px; 
        line-height: 1.6;
        color: #333;
        background: #fff;
        padding: 20px;
        max-width: none;
      }
      img { max-width: 100%; height: auto; }
      table { border-collapse: collapse; width: 100%; margin: 20px 0; }
      th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
      th { background-color: #f2f2f2; font-weight: bold; }
      blockquote { 
        border-left: 4px solid #ddd; 
        margin: 20px 0; 
        padding: 10px 20px; 
        background: #f9f9f9;
        font-style: italic;
      }
      pre { 
        background: #f4f4f4; 
        padding: 15px; 
        border-radius: 5px; 
        overflow-x: auto;
        font-family: 'Courier New', monospace;
      }
      .accordion { margin: 20px 0; }
      .accordion summary { 
        background: #f0f0f0; 
        padding: 10px; 
        cursor: pointer; 
        font-weight: bold;
      }
      .accordion[open] summary { background: #e0e0e0; }
    `,
    branding: false,
    promotion: false,
    language: 'pt_BR',
    directionality: 'ltr',
    
    // Configurações avançadas
    paste_data_images: true,
    automatic_uploads: false,
    images_upload_handler: (blobInfo: { blob: () => Blob }, success: (url: string) => void, failure: (message: string) => void) => {
      // Aqui você pode implementar upload personalizado
      const blob = blobInfo.blob();
      const reader = new FileReader();
      reader.onload = () => {
        success(reader.result as string);
      };
      reader.onerror = () => {
        failure('Erro ao processar imagem');
      };
      reader.readAsDataURL(blob);
    },
    
    // Templates pré-definidos
    templates: [
      {
        title: 'Artigo Básico',
        description: 'Template para artigo de blog',
        content: `
          <h1>Título do Artigo</h1>
          <p><em>Introdução do artigo...</em></p>
          
          <h2>Seção Principal</h2>
          <p>Conteúdo da seção...</p>
          
          <h3>Subseção</h3>
          <ul>
            <li>Ponto importante 1</li>
            <li>Ponto importante 2</li>
            <li>Ponto importante 3</li>
          </ul>
          
          <h2>Conclusão</h2>
          <p>Conclusão do artigo...</p>
        `
      },
      {
        title: 'Lista de Exercícios',
        description: 'Template para posts de treino',
        content: `
          <h1>Treino: [Nome do Treino]</h1>
          <p><strong>Duração:</strong> X minutos | <strong>Dificuldade:</strong> Iniciante/Intermediário/Avançado</p>
          
          <h2>Aquecimento (5 minutos)</h2>
          <ol>
            <li>Exercício 1</li>
            <li>Exercício 2</li>
            <li>Exercício 3</li>
          </ol>
          
          <h2>Treino Principal</h2>
          <table>
            <thead>
              <tr>
                <th>Exercício</th>
                <th>Séries</th>
                <th>Repetições</th>
                <th>Descanso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Exercício 1</td>
                <td>3</td>
                <td>12-15</td>
                <td>60s</td>
              </tr>
              <tr>
                <td>Exercício 2</td>
                <td>3</td>
                <td>10-12</td>
                <td>90s</td>
              </tr>
            </tbody>
          </table>
          
          <h2>Alongamento (5 minutos)</h2>
          <p>Descrição dos alongamentos...</p>
        `
      },
      {
        title: 'Receita Fitness',
        description: 'Template para receitas saudáveis',
        content: `
          <h1>Receita: [Nome da Receita]</h1>
          <p><strong>Tempo de preparo:</strong> X minutos | <strong>Rendimento:</strong> X porções</p>
          
          <h2>Ingredientes</h2>
          <ul>
            <li>Ingrediente 1</li>
            <li>Ingrediente 2</li>
            <li>Ingrediente 3</li>
          </ul>
          
          <h2>Modo de Preparo</h2>
          <ol>
            <li>Passo 1</li>
            <li>Passo 2</li>
            <li>Passo 3</li>
          </ol>
          
          <h2>Informações Nutricionais (por porção)</h2>
          <table>
            <tbody>
              <tr>
                <td><strong>Calorias</strong></td>
                <td>X kcal</td>
              </tr>
              <tr>
                <td><strong>Proteínas</strong></td>
                <td>X g</td>
              </tr>
              <tr>
                <td><strong>Carboidratos</strong></td>
                <td>X g</td>
              </tr>
              <tr>
                <td><strong>Gorduras</strong></td>
                <td>X g</td>
              </tr>
            </tbody>
          </table>
        `
      }
    ],
    
    // Configurações de acessibilidade
    a11y_advanced_options: true,
    
    // Configurações de busca e substituição
    searchreplace_global: true,
    
    // Configurações de visualização
    visualblocks_default_state: false,
    
    // Auto-save
    autosave_ask_before_unload: true,
    autosave_interval: '30s',
    autosave_retention: '2m',
  };

  const ToolbarButton: React.FC<{
    onClick: () => void;
    icon: React.ReactNode;
    tooltip: string;
    active?: boolean;
  }> = ({ onClick, icon, tooltip, active }) => (
    <Button
      variant={active ? "default" : "outline"}
      size="sm"
      onClick={onClick}
      title={tooltip}
      className="p-2"
    >
      {icon}
    </Button>
  );

  return (
    <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-white p-4' : ''}`}>
      {/* Toolbar customizada */}
      <div className="flex items-center justify-between gap-2 p-2 border rounded-lg bg-gray-50">
        <div className="flex items-center gap-1">
          <ToolbarButton
            onClick={() => editorRef.current?.execCommand('Bold')}
            icon={<Bold className="w-4 h-4" />}
            tooltip="Negrito (Ctrl+B)"
          />
          <ToolbarButton
            onClick={() => editorRef.current?.execCommand('Italic')}
            icon={<Italic className="w-4 h-4" />}
            tooltip="Itálico (Ctrl+I)"
          />
          <ToolbarButton
            onClick={() => editorRef.current?.execCommand('CreateLink')}
            icon={<Link className="w-4 h-4" />}
            tooltip="Inserir Link"
          />
          
          <div className="w-px h-6 bg-gray-300 mx-2" />
          
          <Dialog open={showMediaLibrary} onOpenChange={setShowMediaLibrary}>
            <DialogTrigger asChild>
              <ToolbarButton
                onClick={() => {}}
                icon={<Image className="w-4 h-4" />}
                tooltip="Inserir Imagem"
              />
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-auto">
              <DialogHeader>
                <DialogTitle>Biblioteca de Mídia</DialogTitle>
              </DialogHeader>
              <MediaLibrary onSelect={insertImage} />
            </DialogContent>
          </Dialog>
          
          <ToolbarButton
            onClick={insertTable}
            icon={<Table className="w-4 h-4" />}
            tooltip="Inserir Tabela"
          />
          <ToolbarButton
            onClick={() => insertList('ul')}
            icon={<List className="w-4 h-4" />}
            tooltip="Lista com Marcadores"
          />
          
          <div className="w-px h-6 bg-gray-300 mx-2" />
          
          <ToolbarButton
            onClick={() => editorRef.current?.execCommand('Undo')}
            icon={<Undo className="w-4 h-4" />}
            tooltip="Desfazer (Ctrl+Z)"
          />
          <ToolbarButton
            onClick={() => editorRef.current?.execCommand('Redo')}
            icon={<Redo className="w-4 h-4" />}
            tooltip="Refazer (Ctrl+Y)"
          />
        </div>
        
        <div className="flex items-center gap-1">
          <ToolbarButton
            onClick={() => setShowCode(!showCode)}
            icon={<Code className="w-4 h-4" />}
            tooltip="Ver/Editar HTML"
            active={showCode}
          />
          <ToolbarButton
            onClick={() => setShowPreview(!showPreview)}
            icon={<Eye className="w-4 h-4" />}
            tooltip="Pré-visualização"
            active={showPreview}
          />
          <ToolbarButton
            onClick={() => setIsFullscreen(!isFullscreen)}
            icon={isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            tooltip={isFullscreen ? "Sair da Tela Cheia" : "Tela Cheia"}
          />
          
          {onSave && (
            <>
              <div className="w-px h-6 bg-gray-300 mx-2" />
              <ToolbarButton
                onClick={onSave}
                icon={<Save className="w-4 h-4" />}
                tooltip="Salvar (Ctrl+S)"
              />
            </>
          )}
        </div>
      </div>

      {/* Editor/Preview/Code */}
      <div className="border rounded-lg overflow-hidden">
        {showPreview ? (
          <div className="p-6 bg-white min-h-[400px]">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: htmlContent }} 
            />
          </div>
        ) : showCode ? (
          <textarea
            value={htmlContent}
            onChange={(e) => handleEditorChange(e.target.value)}
            className="w-full p-4 font-mono text-sm border-none resize-none focus:outline-none"
            style={{ height: isFullscreen ? '90vh' : height }}
            placeholder="<p>Digite seu HTML aqui...</p>"
          />
        ) : (
          <div
            ref={(el) => {
              if (el && !editorRef.current) {
                // Aguarda o TinyMCE carregar do CDN
                const checkTinyMCE = () => {
                  if (window.tinymce) {
                    window.tinymce.init({
                      target: el,
                      ...editorConfig,
                      setup: (editor) => {
                        editorRef.current = editor;
                        editor.on('change', () => {
                          handleEditorChange(editor.getContent());
                        });
                      }
                    });
                  } else {
                    setTimeout(checkTinyMCE, 100);
                  }
                };
                checkTinyMCE();
              }
            }}
            style={{ minHeight: isFullscreen ? '90vh' : height }}
          />
        )}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between text-sm text-gray-500 px-2">
        <div className="flex items-center gap-4">
          <span>Caracteres: {htmlContent.replace(/<[^>]*>/g, '').length}</span>
          <span>Palavras: {htmlContent.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span>Última alteração: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Atalhos do teclado (overlay) */}
      {isFullscreen && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white p-3 rounded-lg text-xs">
          <div className="font-semibold mb-2">Atajos do Teclado:</div>
          <div>Ctrl+B - Negrito</div>
          <div>Ctrl+I - Itálico</div>
          <div>Ctrl+K - Link</div>
          <div>Ctrl+S - Salvar</div>
          <div>F11 - Tela Cheia</div>
        </div>
      )}
    </div>
  );
};

export default AdvancedEditor;