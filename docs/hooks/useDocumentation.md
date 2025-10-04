# useDocumentation

## Resumo
Componente React useDocumentation do sistema PURO FIT.

## Lógica
Este componente implementa:
- **useDocumentation()**: Função responsável por funcionalidade específica
- **clearCache()**: Função responsável por funcionalidade específica
- **registerComponentForDocumentation()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| autoGenerate? | boolean | Propriedade do componente |
| componentName? | string | Propriedade do componente |
| onDocumentationGenerated? | (componentName | Propriedade do componente |

## Variáveis

- `useDocumentation = (options: UseDocumentationOptions = {}) => {
  const {
    autoGenerate = false,
    componentName,
    onDocumentationGenerated
  } = options`
- `documentationGenerator = useRef<DocumentationGenerator | null>(null)`
- `hasGenerated = useRef<Set<string>>(new Set())`
- `generateDocumentation = useCallback(async (name?: string) => {
    if (!documentationGenerator.current) return`
- `targetComponent = name || componentName`
- `clearCache = () => {
    hasGenerated.current.clear()`
- `isDocumented = (name: string): boolean => {
    return hasGenerated.current.has(name)`
- `registerComponentForDocumentation = (componentName: string) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`📋 Componente registrado para documentação: ${componentName}`)`

## Dependências

```typescript
import { useEffect, useRef, useCallback } from 'react'
import type React from 'react'
import DocumentationGenerator from '@/utils/documentationGenerator'
```

## Exemplo de Uso

```tsx
import useDocumentation from '@/components/useDocumentation';

function App() {
  return (
    <useDocumentation
      autoGenerate?="valor"
      componentName?="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
