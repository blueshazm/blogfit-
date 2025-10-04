# sonner

## Resumo
Componente React sonner do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Toaster()**: Função responsável por funcionalidade específica

## Variáveis

- `Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()`

## Dependências

```typescript
import { useTheme } from "next-themes"
import { Toaster as Sonner, toast } from "sonner"
```

## Exemplo de Uso

```tsx
import sonner from '@/components/sonner';

function App() {
  return (
    <sonner
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
