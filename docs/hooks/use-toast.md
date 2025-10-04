# use-toast

## Resumo
Componente React use-toast do sistema PURO FIT.

## Lógica
Este componente implementa:
- **actionTypes()**: Função responsável por funcionalidade específica
- **genId()**: Função responsável por funcionalidade específica
- **addToRemoveQueue()**: Função responsável por funcionalidade específica
- **dispatch()**: Função responsável por funcionalidade específica
- **toast()**: Função responsável por funcionalidade específica
- **update()**: Função responsável por funcionalidade específica
- **dismiss()**: Função responsável por funcionalidade específica
- **useToast()**: Função responsável por funcionalidade específica

## Props

| Propriedade | Tipo | Descrição |
|-------------|------|----------|
| toasts | ToasterToast[] | Propriedade do componente |

## Variáveis

- `TOAST_LIMIT = 1`
- `TOAST_REMOVE_DELAY = 1000000`
- `actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const`
- `count = 0`
- `toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()`
- `addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return`
- `timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)`
- `reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }`
- `id = genId()`
- `update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })`
- `dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })`
- `index = listeners.indexOf(setState)`

## Dependências

```typescript
import * as React from "react"
import type { ToastActionElement, ToastProps } from "@/components/ui/toast"
```

## Exemplo de Uso

```tsx
import use-toast from '@/components/use-toast';

function App() {
  return (
    <use-toast
      toasts="valor"
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
