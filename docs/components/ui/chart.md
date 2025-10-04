# chart

## Resumo
Componente React chart do sistema PURO FIT.

## Lógica
Este componente implementa:
- **THEMES()**: Função responsável por funcionalidade específica
- **useChart()**: Função responsável por funcionalidade específica
- **ChartStyle()**: Função responsável por funcionalidade específica
- **getPayloadConfigFromPayload()**: Função responsável por funcionalidade específica

## Variáveis

- `THEMES = { light: "", dark: ".dark" } as const`
- `ChartContext = React.createContext<ChartContextProps | null>(null)`
- `context = React.useContext(ChartContext)`
- `ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig`
- `uniqueId = React.useId()`
- `chartId = `chart-${id || uniqueId.replace(/:/g, "")}``
- `ChartStyle = ({ id, config }: { id: string`
- `colorConfig = Object.entries(config).filter(([_, config]) => config.theme || config.color)`
- `color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] || itemConfig.color`
- `ChartTooltip = RechartsPrimitive.Tooltip`
- `ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<"div"> & {
      hideLabel?: boolean`
- `tooltipLabel = React.useMemo(() => {
      if (hideLabel || !payload?.length) {
        return null`
- `key = `${labelKey || item.dataKey || item.name || "value"}``
- `itemConfig = getPayloadConfigFromPayload(config, item, key)`
- `value = !labelKey && typeof label === "string"
          ? config[label as keyof typeof config]?.label || label
          : itemConfig?.label`
- `nestLabel = payload.length === 1 && indicator !== "dot"`
- `key = `${nameKey || item.name || item.dataKey || "value"}``
- `itemConfig = getPayloadConfigFromPayload(config, item, key)`
- `indicatorColor = color || item.payload.fill || item.color`
- `ChartLegend = RechartsPrimitive.Legend`
- `ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> &
    Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
      hideIcon?: boolean`
- `key = `${nameKey || item.dataKey || "value"}``
- `itemConfig = getPayloadConfigFromPayload(config, item, key)`
- `payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
      ? payload.payload
      : undefined`

## Dependências

```typescript
import * as React from "react"
import * as RechartsPrimitive from "recharts"
import { cn } from "@/lib/utils"
```

## Exemplo de Uso

```tsx
import chart from '@/components/chart';

function App() {
  return (
    <chart
    />
  );
}
```

## Observações

- Componente criado para o projeto PURO FIT
- Utiliza Tailwind CSS para estilização
- Segue padrões de design system estabelecidos
