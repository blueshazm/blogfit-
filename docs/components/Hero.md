# Hero

## Resumo
Componente React Hero do sistema PURO FIT.

## Lógica
Este componente implementa:
- **Hero()**: Função responsável por funcionalidade específica

## Variáveis

- `Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block glass px-4 py-2 rounded-full mb-6 animate-pop-in">
            <span className="text-sm font-bold text-primary uppercase tracking-wider">
              🔥 Novo Post
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
            Transforme Seu Corpo,
            <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Mude Sua Vida
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-slide-up font-medium">
            Dicas de treino, nutrição e bem-estar para você alcançar seus objetivos
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center animate-slide-up">
            <button className="comic-border bg-primary text-primary-foreground px-8 py-4 rounded font-black uppercase tracking-wide text-lg">
              Explorar Posts
            </button>
            <button className="comic-border glass px-8 py-4 rounded font-bold uppercase tracking-wide text-lg hover:bg-white/50">
              Sobre Nós
            </button>
          </div>
        </div>
      </div>
    </section>
  )`

## Dependências

```typescript
import heroImage from "@/assets/hero-fitness.jpg"
```

## Exemplo de Uso

```tsx
import Hero from '@/components/Hero';

function App() {
  return (
    <Hero
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
