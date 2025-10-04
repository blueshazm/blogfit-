# popover

## Resumo
Componente React popover do sistema PURO FIT.

## Lógica
Este componente implementa:

## Variáveis

- `Popover = PopoverPrimitive.Root`
- `PopoverTrigger = PopoverPrimitive.Trigger`
- `PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
))`

## Dependências

```typescript
import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { cn } from "@/lib/utils"
```

## Exemplo de Uso

```tsx
import popover from '@/components/popover';

function App() {
  return (
    <popover
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
