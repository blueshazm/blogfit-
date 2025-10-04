# 📚 Guia Completo do Sistema de Documentação Automática

## 🎯 Resumo

Sistema completo para gerar automaticamente documentação em Markdown para todos os componentes, hooks e implementações do projeto PURO FIT. 

## 🚀 Como Usar

### 1. Comandos Básicos

```bash
# Gerar toda a documentação
npm run docs:generate

# Modo observação (regenera automaticamente quando arquivos mudam)
npm run docs:watch

# Limpar documentação existente
npm run docs:clean
```

### 2. Usando o Hook no Desenvolvimento

```tsx
import { useDocumentation } from '@/hooks/useDocumentation';

function MeuComponente() {
  const { generateDocumentation } = useDocumentation({
    componentName: 'MeuComponente',
    autoGenerate: true, // Gera automaticamente em desenvolvimento
    onDocumentationGenerated: (name) => {
      console.log(`Documentação gerada para: ${name}`);
    }
  });

  // Gerar documentação manualmente
  const handleGenerate = () => {
    generateDocumentation();
  };

  return <div>Meu componente</div>;
}
```

### 3. Estrutura de Pastas Gerada

```
docs/
├── README.md              # Visão geral do sistema
├── components/            # Documentação dos componentes
│   ├── Header.md
│   ├── PostCard.md
│   └── ui/               # Componentes da UI
│       ├── button.md
│       └── ...
├── hooks/                # Documentação dos hooks
│   ├── useDocumentation.md
│   └── usePosts.md
└── pages/                # Documentação das páginas
    ├── Index.md
    └── Admin.md
```

## ✨ Recursos Incluídos

### Extração Automática

- **Props e Interfaces**: Extrai automaticamente todas as propriedades e tipos
- **Variáveis**: Documenta variáveis const, let e var
- **Funções**: Lista todas as funções e métodos
- **Imports**: Documenta todas as dependências utilizadas

### Template Padrão

Cada arquivo de documentação inclui:

1. **Resumo**: Descrição breve do componente/função
2. **Lógica**: Explicação detalhada da implementação
3. **Props/Parâmetros**: Tabela com todas as propriedades
4. **Variáveis**: Lista de variáveis utilizadas
5. **Dependências**: Imports e dependências
6. **Exemplo de Uso**: Código de exemplo funcional
7. **Observações**: Notas adicionais e considerações

### Configuração Personalizada

Use o arquivo `docs.config.json` para personalizar:

```json
{
  "documentationConfig": {
    "autoGenerate": true,
    "outputDirectory": "./docs",
    "includePrivateFunctions": false,
    "generateExamples": true,
    "excludePatterns": ["**/*.test.ts"],
    "customTemplates": {
      "component": {
        "sections": ["resumo", "lógica", "props", "exemplo"]
      }
    }
  }
}
```

## 🛠️ Integração com o Desenvolvimento

### Modo Automático

Para ativar a geração automática durante desenvolvimento:

```tsx
// Em qualquer componente
export default withDocumentation(MeuComponente, 'MeuComponente');

// Ou usando o hook
const { generateDocumentation } = useDocumentation({
  autoGenerate: process.env.NODE_ENV === 'development'
});
```

### Workflow Recomendado

1. **Durante desenvolvimento**: Use `npm run docs:watch` para regeneração automática
2. **Antes de commits**: Execute `npm run docs:generate` para atualizar documentação
3. **Em produção**: Documente apenas quando necessário

## 📝 Exemplos de Saída

### Componente React

```markdown
# PostCard

## Resumo
Componente React PostCard do sistema PURO FIT.

## Props
| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| id | number | Identificador único do post |
| title | string | Título do post |
| excerpt | string | Resumo do conteúdo |

## Exemplo de Uso
\`\`\`tsx
import PostCard from '@/components/PostCard';

function App() {
  return (
    <PostCard
      id={1}
      title="Treino HIIT"
      excerpt="Exercícios de alta intensidade"
    />
  );
}
\`\`\`
```

### Hook Personalizado

```markdown
# useDocumentation

## Resumo
Hook para geração automática de documentação durante desenvolvimento.

## Parâmetros
- `autoGenerate`: boolean - Se deve gerar automaticamente
- `componentName`: string - Nome do componente

## Retorno
- `generateDocumentation`: Function - Gera documentação
- `isAutoGenerating`: boolean - Status da geração automática
```

## 🔧 Personalização Avançada

### Templates Customizados

Modifique os templates editando `src/utils/documentationGenerator.ts`:

```typescript
generateComponentDocumentation(componentInfo) {
  // Personalizar template aqui
  let documentation = `# ${componentInfo.name}\n\n`;
  
  // Adicionar seções customizadas
  documentation += `## Minha Seção Personalizada\n`;
  
  return documentation;
}
```

### Filtros e Exclusões

Configure patterns no `docs.config.json`:

```json
{
  "excludePatterns": [
    "**/*.test.ts",
    "**/private/**",
    "**/*.internal.ts"
  ],
  "includePatterns": [
    "src/components/**/*.tsx",
    "src/hooks/**/*.ts"
  ]
}
```

## 🚦 Comandos de Linha

O script CLI suporta vários comandos:

```bash
# Ajuda completa
npm run docs:generate help

# Geração completa
npm run docs:generate gen

# Modo observação
npm run docs:generate watch

# Limpeza
npm run docs:generate clean
```

## 📊 Vantagens

✅ **Automatização Completa**: Gera documentação sem intervenção manual
✅ **Padrão Consistente**: Todos os componentes seguem o mesmo formato
✅ **Sempre Atualizada**: Sincronizada automaticamente com o código
✅ **Rica em Informações**: Inclui props, tipos, exemplos e dependências
✅ **Fácil Integração**: Hook simples para usar durante desenvolvimento
✅ **Flexível**: Totalmente configurável e personalizável

## 🎯 Próximos Passos

1. Execute `npm run docs:generate` para criar sua primeira documentação
2. Explore os arquivos gerados na pasta `docs/`
3. Personalize os templates conforme suas necessidades
4. Integre o hook `useDocumentation` em seus componentes
5. Configure o modo watch para desenvolvimento contínuo

---

**📞 Suporte**: Para dúvidas ou problemas, consulte os logs do console ou abra uma issue no repositório.