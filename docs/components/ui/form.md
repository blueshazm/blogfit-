# form

## Resumo
Componente React form do sistema PURO FIT.

## Lógica
Este componente implementa:
- **useFormField()**: Função responsável por funcionalidade específica

## Variáveis

- `Form = FormProvider`
- `FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue)`
- `FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )`
- `useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)`
- `itemContext = React.useContext(FormItemContext)`
- `fieldState = getFieldState(fieldContext.name, formState)`
- `FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue)`
- `FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const id = React.useId()`
- `FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField()`
- `FormControl = React.forwardRef<React.ElementRef<typeof Slot>, React.ComponentPropsWithoutRef<typeof Slot>>(
  ({ ...props }, ref) => {
    const { error, formItemId, formDescriptionId, formMessageId } = useFormField()`
- `FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const { formDescriptionId } = useFormField()`
- `FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    const { error, formMessageId } = useFormField()`
- `body = error ? String(error?.message) : children`

## Dependências

```typescript
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import { Controller, ControllerProps, FieldPath, FieldValues, FormProvider, useFormContext } from "react-hook-form"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
```

## Exemplo de Uso

```tsx
import form from '@/components/form';

function App() {
  return (
    <form
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
