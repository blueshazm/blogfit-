#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Classe integrada para geração de documentação
class DocumentationGenerator {
  constructor() {
    this.srcPath = path.join(__dirname, '../src');
    this.docsPath = path.join(__dirname, '../docs');
  }

  /**
   * Extrai informações de um arquivo TypeScript/React
   */
  parseComponentFile(filePath) {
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
  extractImports(content) {
    const importRegex = /import\s+.*?\s+from\s+['"]([^'"]+)['"]/g;
    const imports = [];
    let match;

    while ((match = importRegex.exec(content)) !== null) {
      imports.push(match[0]);
    }

    return imports;
  }

  /**
   * Extrai props e interfaces
   */
  extractProps(content) {
    const interfaceRegex = /interface\s+(\w+)\s*{([^}]*)}/g;
    const props = [];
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
  extractVariables(content) {
    const variableRegex = /(?:const|let|var)\s+(\w+)\s*=\s*([^;]+);/g;
    const variables = [];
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
  extractFunctions(content) {
    const functionRegex = /(?:export\s+)?(?:const|function)\s+(\w+)\s*(?:=\s*)?(?:\([^)]*\))?\s*(?:=>\s*)?(?:{|=>)/g;
    const functions = [];
    let match;

    while ((match = functionRegex.exec(content)) !== null) {
      functions.push(match[1]);
    }

    return functions;
  }

  /**
   * Gera documentação MD para um componente
   */
  generateComponentDocumentation(componentInfo) {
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
  async generateAllDocumentation() {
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
  async processDirectory(sourceDir, outputDir) {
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

// Função principal
async function main() {
  console.log('📚 PURO FIT - Gerador de Documentação Automática');
  console.log('================================================\n');

  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'generate':
    case 'gen':
      await generateDocs();
      break;
    
    case 'watch':
      await watchMode();
      break;
    
    case 'clean':
      await cleanDocs();
      break;
    
    case 'help':
    case '--help':
    case '-h':
    default:
      showHelp();
      break;
  }
}

/**
 * Gera toda a documentação
 */
async function generateDocs() {
  try {
    const generator = new DocumentationGenerator();
    await generator.generateAllDocumentation();
    
    console.log('\n🎉 Documentação gerada com sucesso!');
    console.log('📁 Localização: ./docs/');
    console.log('📖 Para visualizar, abra os arquivos .md na pasta docs/');
  } catch (error) {
    console.error('❌ Erro ao gerar documentação:', error);
    process.exit(1);
  }
}

/**
 * Modo watch - regenera documentação quando arquivos mudam
 */
async function watchMode() {
  console.log('👀 Modo de observação ativado...');
  console.log('📝 A documentação será regenerada automaticamente quando os arquivos mudarem');
  console.log('🛑 Pressione Ctrl+C para sair\n');

  const chokidar = await import('chokidar');
  
  const watcher = chokidar.watch([
    'src/**/*.tsx',
    'src/**/*.ts'
  ], {
    ignored: /node_modules/,
    persistent: true
  });

  let timeoutId;

  watcher.on('change', (filePath) => {
    console.log(`📝 Arquivo alterado: ${filePath}`);
    
    // Debounce para evitar múltiplas regenerações
    clearTimeout(timeoutId);
    timeoutId = setTimeout(async () => {
      console.log('🔄 Regenerando documentação...');
      await generateDocs();
    }, 1000);
  });

  // Gerar documentação inicial
  await generateDocs();
}

/**
 * Limpa toda a documentação gerada
 */
async function cleanDocs() {
  const fs = await import('fs');
  const docsPath = path.join(process.cwd(), 'docs');
  
  try {
    if (fs.existsSync(docsPath)) {
      fs.rmSync(docsPath, { recursive: true, force: true });
      console.log('🧹 Documentação limpa com sucesso!');
    } else {
      console.log('📁 Pasta docs não encontrada - nada para limpar');
    }
  } catch (error) {
    console.error('❌ Erro ao limpar documentação:', error);
    process.exit(1);
  }
}

/**
 * Mostra ajuda
 */
function showHelp() {
  console.log(`
📚 Gerador de Documentação PURO FIT

USO:
  npm run docs:generate [comando] [opções]

COMANDOS:
  generate, gen    Gera toda a documentação (padrão)
  watch           Observa arquivos e regenera automaticamente  
  clean           Remove toda a documentação gerada
  help            Mostra esta ajuda

EXEMPLOS:
  npm run docs:generate
  npm run docs:generate gen
  npm run docs:generate watch
  npm run docs:generate clean

SAÍDA:
  A documentação será gerada na pasta ./docs/
  
  📁 docs/
  ├── 📁 components/    # Documentação dos componentes
  ├── 📁 hooks/         # Documentação dos hooks
  ├── 📁 pages/         # Documentação das páginas
  └── 📄 README.md      # Visão geral do sistema

RECURSOS:
  ✅ Extração automática de props, variáveis e funções
  ✅ Geração de exemplos de uso
  ✅ Documentação de dependências  
  ✅ Templates padronizados
  ✅ Suporte a TypeScript/React

Para mais informações, consulte: ./docs/README.md
`);
}

// Executar script
main().catch(console.error);