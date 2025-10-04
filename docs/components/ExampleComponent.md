# ExampleComponent

## Resumo
Componente React ExampleComponent do sistema PURO FIT.

## Lógica
Este componente implementa:

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| title | string | Propriedade do componente |
| description? | string | Propriedade do componente |
| showActionButton? | boolean | Propriedade do componente |

## Variáveis

- `handleGenerateDocumentation = async () => {
    setIsLoading(true)`

## Dependências

```typescript
import React from 'react'
import { useDocumentation } from '@/hooks/useDocumentation'
```

## Exemplo de Uso

```tsx
import ExampleComponent from '@/components/ExampleComponent';

function App() {
  return (
    <ExampleComponent
      title="valor"
      description?="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
