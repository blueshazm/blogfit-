# calendar

## Resumo
Componente React calendar do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Calendar()**: Função responsável por funcionalidade específica

## Dependências

```typescript
import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
```

## Exemplo de Uso

```tsx
import calendar from '@/components/calendar';

function App() {
  return (
    <calendar
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
