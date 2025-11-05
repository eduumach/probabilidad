# Como Adicionar Novos Eventos

O código está totalmente componentizado para facilitar a adição de novos tipos de eventos aleatórios!

## Exemplo: Adicionando um Dado de 8 Lados (D8)

Abra `src/App.tsx` e adicione no array `eventTypes`:

```tsx
import { Dice6 } from "lucide-react"

const eventTypes: EventType[] = [
  // ... eventos existentes (coin, dice)

  // NOVO EVENTO:
  {
    id: "d8",
    name: "Dado D8 (RPG)",
    icon: <Dice6 className="h-4 w-4" />,
    outcomes: ["1", "2", "3", "4", "5", "6", "7", "8"],
    expectedProbability: {
      "1": 12.5,
      "2": 12.5,
      "3": 12.5,
      "4": 12.5,
      "5": 12.5,
      "6": 12.5,
      "7": 12.5,
      "8": 12.5,
    },
    animationType: "dice",
  },
]
```

## Exemplo: Adicionando Pedra, Papel, Tesoura

```tsx
import { Hand } from "lucide-react"

const eventTypes: EventType[] = [
  // ... eventos existentes

  // NOVO EVENTO:
  {
    id: "rps",
    name: "Pedra, Papel, Tesoura",
    icon: <Hand className="h-4 w-4" />,
    outcomes: ["Pedra", "Papel", "Tesoura"],
    expectedProbability: {
      "Pedra": 33.33,
      "Papel": 33.33,
      "Tesoura": 33.33,
    },
    animationType: "coin", // ou "dice", ambos funcionam
  },
]
```

## Exemplo: Adicionando Roleta (Vermelho/Preto/Verde)

```tsx
import { Circle } from "lucide-react"

const eventTypes: EventType[] = [
  // ... eventos existentes

  // NOVO EVENTO:
  {
    id: "roulette",
    name: "Roleta Simplificada",
    icon: <Circle className="h-4 w-4" />,
    outcomes: ["Vermelho", "Preto", "Verde"],
    expectedProbability: {
      "Vermelho": 48.65, // 18/37
      "Preto": 48.65,    // 18/37
      "Verde": 2.70,     // 1/37
    },
    animationType: "dice",
  },
]
```

## Campos Obrigatórios

- **id**: Identificador único (string)
- **name**: Nome do evento exibido no tab
- **icon**: Ícone do lucide-react
- **outcomes**: Array com todos os resultados possíveis
- **expectedProbability**: Objeto com as probabilidades esperadas (em %) para cada resultado
- **animationType**: `"coin"` ou `"dice"` (escolha o que fizer mais sentido)

## Dica

As probabilidades devem somar 100%. Para eventos equiprováveis, basta dividir:
- 2 opções: 50% cada
- 3 opções: 33.33% cada
- 6 opções: 16.67% cada
- N opções: (100/N)% cada

Pronto! O componente `EventSimulator` cuida de toda a lógica, animações e visualização automaticamente! ✓
