# AdBannerVertical

## Resumo
Componente React AdBannerVertical do sistema PURO FIT.

## Lógica
Este componente implementa:
- **AdBannerVertical()**: Função responsável por funcionalidade específica

## Variáveis

- `AdBannerVertical = () => {
  return (
    <div className="my-12 flex justify-center">
      <div className="relative comic-border rounded-lg overflow-hidden bg-gradient-to-b from-accent/10 to-primary/10 group cursor-pointer max-w-md w-full animate-float">
        <div className="absolute top-3 right-3 bg-yellow-400 text-black px-3 py-1 rounded text-xs font-black uppercase tracking-wider shadow-lg z-10 rotate-3">
          Anúncio
        </div>
        
        <div className="space-y-6 p-8">
          <div className="relative h-80 rounded-lg overflow-hidden">
            <img 
              src={adImage} 
              alt="Suplementos Premium"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-white text-sm font-bold">Avaliado por +10.000 atletas</p>
            </div>
          </div>
          
          <div className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-primary animate-pulse" />
              <span className="text-sm font-bold text-primary uppercase tracking-wider">
                Oferta Limitada
              </span>
              <Sparkles className="h-6 w-6 text-primary animate-pulse" />
            </div>
            
            <h3 className="text-3xl font-black leading-tight">
              Suplementos
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-4xl">
                Premium
              </span>
            </h3>
            
            <div className="space-y-2">
              <p className="text-muted-foreground font-bold text-lg line-through">
                De R$ 299,90
              </p>
              <p className="text-4xl font-black text-primary">
                R$ 179,90
              </p>
              <p className="text-secondary font-black text-xl">
                -40% OFF
              </p>
            </div>
            
            <ul className="space-y-2 text-left">
              <li className="flex items-center gap-2 font-semibold">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Whey Protein Isolado
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                Creatina Monohidratada
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <span className="h-2 w-2 rounded-full bg-accent" />
                BCAA + Glutamina
              </li>
            </ul>
            
            <button className="comic-border bg-primary text-primary-foreground px-8 py-4 rounded-lg font-black uppercase tracking-wide w-full group-hover:bg-secondary transition-colors text-lg shadow-lg">
              Garantir Desconto →
            </button>
            
            <p className="text-xs text-muted-foreground font-medium">
              ⚡ Apenas 47 unidades restantes
            </p>
          </div>
        </div>
      </div>
    </div>
  )`

## Dependências

```typescript
import adImage from "@/assets/ad-supplements.jpg"
import { Sparkles, Star } from "lucide-react"
```

## Exemplo de Uso

```tsx
import AdBannerVertical from '@/components/AdBannerVertical';

function App() {
  return (
    <AdBannerVertical
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
