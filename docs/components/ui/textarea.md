# textarea

## Resumo
Componente React textarea do sistema PURO FIT.

## Lógica
Este componente implementa:

## Variáveis

- `Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  )`

## Dependências

```typescript
import * as React from "react"
import { cn } from "@/lib/utils"
```

## Exemplo de Uso

```tsx
import textarea from '@/components/textarea';

function App() {
  return (
    <textarea
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
