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
    <div className="min-h-svh bg-background p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-8 py-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Simulador de Probabilidade
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Demonstre a Lei dos Grandes Números com eventos aleatórios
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
      </div>
    </div>
  )
}

export default App