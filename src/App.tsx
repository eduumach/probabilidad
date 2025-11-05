import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Coins, Dices } from "lucide-react"
import { EventSimulator } from "./components/EventSimulator"
import type { EventType } from "./components/EventSimulator"

const eventTypes: EventType[] = [
  {
    id: "coin",
    name: "Cara ou Coroa",
    icon: <Coins className="h-4 w-4" />,
    outcomes: ["Cara", "Coroa"],
    expectedProbability: { Cara: 50, Coroa: 50 },
    animationType: "coin",
  },
  {
    id: "dice",
    name: "Dado (6 lados)",
    icon: <Dices className="h-4 w-4" />,
    outcomes: ["1", "2", "3", "4", "5", "6"],
    expectedProbability: {
      "1": 16.67,
      "2": 16.67,
      "3": 16.67,
      "4": 16.67,
      "5": 16.67,
      "6": 16.67,
    },
    animationType: "dice",
  },
]

function App() {
  const [activeEventId, setActiveEventId] = useState(eventTypes[0].id)

  return (
    <div className="min-h-svh bg-gradient-to-br from-neutral-50 to-neutral-100 p-4 dark:from-neutral-950 dark:to-neutral-900">
      <div className="mx-auto max-w-5xl space-y-6 py-8">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Simulador de Probabilidade
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Demonstre a Lei dos Grandes Números com eventos aleatórios
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-500">
            Quanto mais simulações você fizer, mais as probabilidades convergem para os valores esperados
          </p>
        </div>

        <Tabs value={activeEventId} onValueChange={setActiveEventId}>
          <TabsList className="grid w-full grid-cols-2 h-14">
            {eventTypes.map((event) => (
              <TabsTrigger
                key={event.id}
                value={event.id}
                className="gap-2 text-base font-semibold"
              >
                {event.icon}
                {event.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {eventTypes.map((event) => (
            <TabsContent key={event.id} value={event.id}>
              <EventSimulator event={event} />
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-8 rounded-lg border-2 border-dashed border-neutral-300 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800">
          <h2 className="text-xl font-bold mb-3">Como adicionar novos eventos:</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
            <li>
              Adicione um novo objeto ao array <code className="bg-neutral-100 px-2 py-1 rounded dark:bg-neutral-900">eventTypes</code> em <code className="bg-neutral-100 px-2 py-1 rounded dark:bg-neutral-900">App.tsx</code>
            </li>
            <li>
              Defina os <code className="bg-neutral-100 px-2 py-1 rounded dark:bg-neutral-900">outcomes</code> (resultados possíveis) e as <code className="bg-neutral-100 px-2 py-1 rounded dark:bg-neutral-900">expectedProbability</code> (probabilidades esperadas)
            </li>
            <li>
              O componente <code className="bg-neutral-100 px-2 py-1 rounded dark:bg-neutral-900">EventSimulator</code> cuida de toda a lógica e animação automaticamente!
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default App