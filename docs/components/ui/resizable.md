# resizable

## Resumo
Componente React resizable do sistema PURO FIT.

## Lógica
Este componente implementa:
- **ResizablePanelGroup()**: Função responsável por funcionalidade específica
- **ResizableHandle()**: Função responsável por funcionalidade específica

## Variáveis

- `ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) => (
  <ResizablePrimitive.PanelGroup
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
)`
- `ResizablePanel = ResizablePrimitive.Panel`
- `ResizableHandle = ({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean`

## Dependências

```typescript
import { GripVertical } from "lucide-react"
import * as ResizablePrimitive from "react-resizable-panels"
import { cn } from "@/lib/utils"
```

## Exemplo de Uso

```tsx
import resizable from '@/components/resizable';

function App() {
  return (
    <resizable
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
