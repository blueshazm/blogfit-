import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ComponentInfo {
  name: string;
  path: string;
  content: string;
  props?: string[];
  imports?: string[];
  functions?: string[];
  variables?: string[];
}

class DocumentationGenerator {
  private srcPath: string;
  private docsPath: string;

  constructor() {
    this.srcPath = path.join(__dirname, '../src');
    this.docsPath = path.join(__dirname, '../docs');
  }

  /**
   * Extrai informações de um arquivo TypeScript/React
   */
  private parseComponentFile(filePath: string): ComponentInfo {
    const content = fs.readFileSync(filePath, 'utf-8');
    const fileName = path.basename(filePath, path.extname(filePath));

    // Extrair imports
    const imports = this.extractImports(content);
    
    // Extrair props/interfaces
    const props = this.extractProps(content);
    
    // Extrair variáveis
    const variables = this.extractVariables(content);
    
    // Extrair funções
    const functions = this.extractFunctions(content);

    return {
      name: fileName,
      path: filePath,
      content,
      imports,
      props,
      variables,
      functions
    };
  }

  /**
   * Extrai imports do código
   */
  private extractImports(content: string): string[] {
    const importRegex = /import\s+.*?\s+from\s+['"]([^'"]+)['"]/g;
    const imports: string[] = [];
    let match;

    while ((match = importRegex.exec(content)) !== null) {
      imports.push(match[0]);
    }

    return imports;
  }

  /**
   * Extrai props e interfaces
   */
  private extractProps(content: string): string[] {
    const interfaceRegex = /interface\s+(\w+)\s*{([^}]*)}/g;
    const props: string[] = [];
    let match;

    while ((match = interfaceRegex.exec(content)) !== null) {
      const interfaceName = match[1];
      const interfaceBody = match[2];
      
      // Extrair propriedades da interface
      const propRegex = /(\w+)(\??):\s*([^;]+);/g;
      let propMatch;
      
      while ((propMatch = propRegex.exec(interfaceBody)) !== null) {
        const [, propName, optional, propType] = propMatch;
        props.push(`${propName}${optional}: ${propType.trim()}`);
      }
    }

    return props;
  }

  /**
   * Extrai variáveis
   */
  private extractVariables(content: string): string[] {
    const variableRegex = /(?:const|let|var)\s+(\w+)\s*=\s*([^;]+);/g;
    const variables: string[] = [];
    let match;

    while ((match = variableRegex.exec(content)) !== null) {
      const [, varName, varValue] = match;
      variables.push(`${varName} = ${varValue.trim()}`);
    }

    return variables;
  }

  /**
   * Extrai funções
   */
  private extractFunctions(content: string): string[] {
    const functionRegex = /(?:const|function)\s+(\w+)\s*(?:=\s*)?(?:\([^)]*\))?\s*(?:=>\s*)?{/g;
    const functions: string[] = [];
    let match;

    while ((match = functionRegex.exec(content)) !== null) {
      functions.push(match[1]);
    }

    return functions;
  }

  /**
   * Gera documentação MD para um componente
   */
  private generateComponentDocumentation(componentInfo: ComponentInfo): string {
    const { name, imports, props, variables, functions } = componentInfo;

    let documentation = `# ${name}\n\n`;

    // Resumo
    documentation += `## Resumo\n`;
    documentation += `Componente React ${name} do sistema PURO FIT.\n\n`;

    // Lógica
    documentation += `## Lógica\n`;
    documentation += `Este componente implementa:\n`;
    if (functions && functions.length > 0) {
      functions.forEach(func => {
        documentation += `- **${func}()**: Função responsável por funcionalidade específica\n`;
      });
    }
    documentation += `\n`;

    // Props e Variáveis
    if (props && props.length > 0) {
      documentation += `## Props\n\n`;
      documentation += `| Propriedade | Tipo | Descrição |\n`;
      documentation += `|-------------|------|----------|\n`;
      props.forEach(prop => {
        const [propName, propType] = prop.split(':');
        documentation += `| ${propName.trim()} | ${propType.trim()} | Propriedade do componente |\n`;
      });
      documentation += `\n`;
    }

    if (variables && variables.length > 0) {
      documentation += `## Variáveis\n\n`;
      variables.forEach(variable => {
        documentation += `- \`${variable}\`\n`;
      });
      documentation += `\n`;
    }

    // Dependências
    if (imports && imports.length > 0) {
      documentation += `## Dependências\n\n`;
      documentation += `\`\`\`typescript\n`;
      imports.forEach(imp => {
        documentation += `${imp}\n`;
      });
      documentation += `\`\`\`\n\n`;
    }

    // Exemplo de uso
    documentation += `## Exemplo de Uso\n\n`;
    documentation += `\`\`\`tsx\n`;
    documentation += `import ${name} from '@/components/${name}';\n\n`;
    documentation += `function App() {\n`;
    documentation += `  return (\n`;
    documentation += `    <${name}`;
    if (props && props.length > 0) {
      props.slice(0, 2).forEach(prop => {
        const propName = prop.split(':')[0].trim();
        documentation += `\n      ${propName}="valor"`;
      });
    }
    documentation += `\n    />\n`;
    documentation += `  );\n`;
    documentation += `}\n`;
    documentation += `\`\`\`\n\n`;

    // Observações
    documentation += `## Observações\n\n`;
    documentation += `- Componente criado para o projeto PURO FIT\n`;
    documentation += `- Utiliza Tailwind CSS para estilização\n`;
    documentation += `- Segue padrões de design system estabelecidos\n`;

    return documentation;
  }

  /**
   * Varre todos os arquivos e gera documentação
   */
  public async generateAllDocumentation(): Promise<void> {
    console.log('🚀 Iniciando geração de documentação...');

    // Criar estrutura de pastas
    const componentDocsPath = path.join(this.docsPath, 'components');
    const hooksDocsPath = path.join(this.docsPath, 'hooks');
    const pagesDocsPath = path.join(this.docsPath, 'pages');

    [componentDocsPath, hooksDocsPath, pagesDocsPath].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });

    // Processar componentes
    await this.processDirectory(path.join(this.srcPath, 'components'), componentDocsPath);
    
    // Processar hooks
    await this.processDirectory(path.join(this.srcPath, 'hooks'), hooksDocsPath);
    
    // Processar páginas
    await this.processDirectory(path.join(this.srcPath, 'pages'), pagesDocsPath);

    console.log('✅ Documentação gerada com sucesso!');
  }

  /**
   * Processa um diretório e gera documentação
   */
  private async processDirectory(sourceDir: string, outputDir: string): Promise<void> {
    if (!fs.existsSync(sourceDir)) {
      return;
    }

    const files = fs.readdirSync(sourceDir);

    for (const file of files) {
      const filePath = path.join(sourceDir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        // Processar subdiretórios recursivamente
        const subOutputDir = path.join(outputDir, file);
        if (!fs.existsSync(subOutputDir)) {
          fs.mkdirSync(subOutputDir, { recursive: true });
        }
        await this.processDirectory(filePath, subOutputDir);
      } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        // Processar arquivos TypeScript/React
        const componentInfo = this.parseComponentFile(filePath);
        const documentation = this.generateComponentDocumentation(componentInfo);
        
        const outputFile = path.join(outputDir, `${componentInfo.name}.md`);
        fs.writeFileSync(outputFile, documentation);
        
        console.log(`📝 Documentação gerada: ${outputFile}`);
      }
    }
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  const generator = new DocumentationGenerator();
  generator.generateAllDocumentation().catch(console.error);
}

export default DocumentationGenerator;