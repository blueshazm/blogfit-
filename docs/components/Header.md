# Header

## Resumo
Componente React Header do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Header()**: Função responsável por funcionalidade específica

## Variáveis

- `Header = () => {
  return (
    <header className="sticky top-0 z-50 glass border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              PURO FIT
            </h1>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wide">
                Treino
              </a>
              <a href="#" className="text-sm font-bold hover:text-secondary transition-colors uppercase tracking-wide">
                Nutrição
              </a>
              <a href="#" className="text-sm font-bold hover:text-accent transition-colors uppercase tracking-wide">
                Bem-Estar
              </a>
              <a href="#" className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wide">
                Dicas
              </a>
            </nav>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-primary/10">
              <Menu className="h-5 w-5" />
            </Button>
            <Button className="hidden md:inline-flex bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-bold">
              Assinar
            </Button>
          </div>
        </div>
      </div>
    </header>
  )`

## Dependências

```typescript
import { Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
```

## Exemplo de Uso

```tsx
import Header from '@/components/Header';

function App() {
  return (
    <Header
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
