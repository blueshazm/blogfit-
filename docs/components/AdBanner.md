# AdBanner

## Resumo
Componente React AdBanner do sistema PURO FIT.

## Lógica
Este componente implementa:
- **AdBanner()**: Função responsável por funcionalidade específica

## Variáveis

- `AdBanner = () => {
  return (
    <div className="my-12 animate-float">
      <div className="relative comic-border rounded-lg overflow-hidden bg-gradient-to-r from-accent/10 to-primary/10 group cursor-pointer">
        <div className="absolute top-2 left-2 bg-yellow-400 text-black px-3 py-1 rounded text-xs font-black uppercase tracking-wider shadow-lg z-10">
          Anúncio
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 items-center p-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary animate-pulse" />
              <span className="text-sm font-bold text-primary uppercase tracking-wider">
                Oferta Especial
              </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black leading-tight">
              Suplementos Premium
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                -40% OFF
              </span>
            </h3>
            
            <p className="text-muted-foreground font-medium text-lg">
              Proteínas, vitaminas e aminoácidos das melhores marcas
            </p>
            
            <button className="comic-border bg-primary text-primary-foreground px-6 py-3 rounded font-black uppercase tracking-wide group-hover:bg-secondary transition-colors">
              Ver Ofertas →
            </button>
          </div>
          
          <div className="relative h-64 md:h-80">
            <img 
              src={adImage} 
              alt="Suplementos"
              className="absolute inset-0 w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  )`

## Dependências

```typescript
import adImage from "@/assets/ad-supplements.jpg"
import { Sparkles } from "lucide-react"
```

## Exemplo de Uso

```tsx
import AdBanner from '@/components/AdBanner';

function App() {
  return (
    <AdBanner
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
