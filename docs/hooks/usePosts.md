# usePosts

## Resumo
Componente React usePosts do sistema PURO FIT.

## Lógica
Este componente implementa:
- **usePosts()**: Função responsável por funcionalidade específica
- **addPost()**: Função responsável por funcionalidade específica
- **updatePost()**: Função responsável por funcionalidade específica
- **deletePost()**: Função responsável por funcionalidade específica
- **getPostById()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| id | number | Propriedade do componente |
| image | string | Propriedade do componente |
| category | string | Propriedade do componente |
| categoryColor | string | Propriedade do componente |
| title | string | Propriedade do componente |
| excerpt | string | Propriedade do componente |
| content | string | Propriedade do componente |
| date | string | Propriedade do componente |
| readTime | string | Propriedade do componente |
| author | string | Propriedade do componente |

## Variáveis

- `usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([])`
- `loadPosts = async () => {
      try {
        // Carrega posts do localStorage se existirem, senão usa os dados padrão
        const savedPosts = localStorage.getItem('blog-posts')`
- `addPost = (newPost: Omit<Post, 'id'>) => {
    const post: Post = {
      ...newPost,
      id: Date.now(), // Gera ID único baseado no timestamp
    }`
- `updatedPosts = [post, ...posts]`
- `updatePost = (id: number, updatedPost: Partial<Post>) => {
    const updatedPosts = posts.map(post => 
      post.id === id ? { ...post, ...updatedPost } : post
    )`
- `deletePost = (id: number) => {
    const updatedPosts = posts.filter(post => post.id !== id)`
- `getPostById = (id: number) => {
    return posts.find(post => post.id === id)`

## Dependências

```typescript
import { useState, useEffect } from 'react'
import postsData from '@/data/posts.json'
```

## Exemplo de Uso

```tsx
import usePosts from '@/components/usePosts';

function App() {
  return (
    <usePosts
      id="valor"
      image="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
