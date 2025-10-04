# label

## Resumo
Componente React label do sistema PURO FIT.

## Lógica
Este componente implementa:

## Variáveis

- `labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")`
- `Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
))`

## Dependências

```typescript
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
```

## Exemplo de Uso

```tsx
import label from '@/components/label';

function App() {
  return (
    <label
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
