# Post

## Resumo
Componente React Post do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Post()**: Função responsável por funcionalidade específica

## Variáveis

- `Post = () => {
  const { id } = useParams()`
- `post = getPostById(parseInt(id || '1'))`

## Dependências

```typescript
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react"
import Header from "@/components/Header"
import AdBannerVertical from "@/components/AdBannerVertical"
import { usePosts } from "@/hooks/usePosts"
import postNutrition from "@/assets/post-nutrition.jpg"
import postYoga from "@/assets/post-yoga.jpg"
import postTraining from "@/assets/post-training.jpg"
```

## Exemplo de Uso

```tsx
import Post from '@/components/Post';

function App() {
  return (
    <Post
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
