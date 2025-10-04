# Index

## Resumo
Componente React Index do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Index()**: Função responsável por funcionalidade específica

## Variáveis

- `Index = () => {
  const { posts, loading } = usePosts()`

## Dependências

```typescript
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import PostCard from "@/components/PostCard"
import AdBanner from "@/components/AdBanner"
import { usePosts } from "@/hooks/usePosts"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import { Link } from "react-router-dom"
import postNutrition from "@/assets/post-nutrition.jpg"
import postYoga from "@/assets/post-yoga.jpg"
import postTraining from "@/assets/post-training.jpg"
```

## Exemplo de Uso

```tsx
import Index from '@/components/Index';

function App() {
  return (
    <Index
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
