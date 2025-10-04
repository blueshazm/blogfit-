# Sistema de Documentação Automática

Este sistema gera automaticamente documentação em Markdown para todos os componentes e implementações do projeto.

## Estrutura

- `components/` - Documentação dos componentes React
- `hooks/` - Documentação dos hooks personalizados  
- `utils/` - Documentação das funções utilitárias
- `pages/` - Documentação das páginas

## Template Padrão

Cada arquivo de documentação segue o seguinte template:

```markdown
# [Nome do Componente/Função]

## Resumo
[Breve descrição do propósito e funcionalidade]

## Lógica
[Explicação detalhada da lógica implementada]

## Variáveis e Props
[Lista e descrição de todas as variáveis, props e parâmetros]

## Dependências
[Lista de imports e dependências utilizadas]

## Exemplos de Uso
[Exemplos práticos de como usar]

## Observações
[Notas adicionais, limitações ou considerações especiais]
```

## Configuração Automática

Execute `npm run docs:generate` para gerar documentação automaticamente para todos os arquivos.