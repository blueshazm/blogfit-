# use-mobile

## Resumo
Componente React use-mobile do sistema PURO FIT.

## Lógica
Este componente implementa:
- **useIsMobile()**: Função responsável por funcionalidade específica
- **onChange()**: Função responsável por funcionalidade específica

## Variáveis

- `MOBILE_BREAKPOINT = 768`
- `mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)`
- `onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)`

## Dependências

```typescript
import * as React from "react"
```

## Exemplo de Uso

```tsx
import use-mobile from '@/components/use-mobile';

function App() {
  return (
    <use-mobile
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
