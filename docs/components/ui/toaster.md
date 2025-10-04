# toaster

## Resumo
Componente React toaster do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Toaster()**: Função responsável por funcionalidade específica

## Dependências

```typescript
import { useToast } from "@/hooks/use-toast"
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast"
```

## Exemplo de Uso

```tsx
import toaster from '@/components/toaster';

function App() {
  return (
    <toaster
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
