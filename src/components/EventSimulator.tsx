import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Play, RotateCcw } from "lucide-react"
import { EventAnimation } from "./EventAnimation"

export interface EventType {
  id: string
  name: string
  icon: React.ReactNode
  outcomes: string[]
  expectedProbability: Record<string, number>
  animationType: "coin" | "dice"
}

interface EventResult {
  total: number
  outcomes: Record<string, number>
}

interface EventSimulatorProps {
  event: EventType
}

export function EventSimulator({ event }: EventSimulatorProps) {
  const [results, setResults] = useState<EventResult>({
    total: 0,
    outcomes: {},
  })
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentResult, setCurrentResult] = useState<string>()
  const [simulationSpeed, setSimulationSpeed] = useState(50)

  const runSimulation = async (times: number) => {
    setIsAnimating(true)
    const newOutcomes = { ...results.outcomes }

    // Animação visual rápida
    const animationDuration = Math.min(times * 2, 500)

    setTimeout(() => {
      for (let i = 0; i < times; i++) {
        const randomIndex = Math.floor(Math.random() * event.outcomes.length)
        const outcome = event.outcomes[randomIndex]
        newOutcomes[outcome] = (newOutcomes[outcome] || 0) + 1

        if (i === times - 1) {
          setCurrentResult(outcome)
        }
      }

      setResults({
        total: results.total + times,
        outcomes: newOutcomes,
      })

      setTimeout(() => {
        setIsAnimating(false)
        setCurrentResult(undefined)
      }, 300)
    }, animationDuration)
  }

  const reset = () => {
    setResults({ total: 0, outcomes: {} })
    setCurrentResult(undefined)
  }

  const getPercentage = (outcome: string): number => {
    if (results.total === 0) return 0
    return ((results.outcomes[outcome] || 0) / results.total) * 100
  }

  const getDifference = (outcome: string): number => {
    const actual = getPercentage(outcome)
    const expected = event.expectedProbability[outcome]
    return actual - expected
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
          <CardTitle className="flex items-center gap-2">
            {event.icon}
            {event.name}
          </CardTitle>
          <CardDescription>
            Observe a Lei dos Grandes Números em ação
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <EventAnimation
            eventType={event.animationType}
            outcomes={event.outcomes}
            isAnimating={isAnimating}
            finalResult={currentResult}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Controles de Simulação</CardTitle>
          <CardDescription>
            Execute múltiplas simulações e observe a convergência
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => runSimulation(1)}
              disabled={isAnimating}
              size="sm"
              variant="default"
            >
              <Play className="mr-2 h-4 w-4" />
              1x
            </Button>
            <Button
              onClick={() => runSimulation(10)}
              disabled={isAnimating}
              size="sm"
              variant="default"
            >
              <Play className="mr-2 h-4 w-4" />
              10x
            </Button>
            <Button
              onClick={() => runSimulation(100)}
              disabled={isAnimating}
              size="sm"
              variant="default"
            >
              <Play className="mr-2 h-4 w-4" />
              100x
            </Button>
            <Button
              onClick={() => runSimulation(1000)}
              disabled={isAnimating}
              size="sm"
              variant="default"
            >
              <Play className="mr-2 h-4 w-4" />
              1000x
            </Button>
            <Button
              onClick={() => runSimulation(10000)}
              disabled={isAnimating}
              size="sm"
              variant="default"
            >
              <Play className="mr-2 h-4 w-4" />
              10000x
            </Button>
            <Button
              onClick={reset}
              variant="outline"
              size="sm"
              disabled={isAnimating}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Resetar
            </Button>
          </div>

          <div className="rounded-lg border-2 border-dashed border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
            <div className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Total de Eventos Simulados
            </div>
            <div className="text-4xl font-bold text-blue-900 dark:text-blue-100">
              {results.total.toLocaleString()}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resultados e Convergência</CardTitle>
          <CardDescription>
            As probabilidades se aproximam dos valores esperados com mais simulações
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {event.outcomes.map((outcome) => {
            const count = results.outcomes[outcome] || 0
            const percentage = getPercentage(outcome)
            const expected = event.expectedProbability[outcome]
            const diff = getDifference(outcome)

            return (
              <div
                key={outcome}
                className="space-y-2 rounded-lg border p-4 transition-all hover:border-blue-300 hover:shadow-md dark:hover:border-blue-700"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold">{outcome}</div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-neutral-600 dark:text-neutral-400">
                      {count.toLocaleString()} vezes
                    </div>
                    <div className="font-mono text-lg font-bold">
                      {percentage.toFixed(2)}%
                    </div>
                    <div
                      className={`rounded-full px-2 py-1 font-mono text-xs font-bold ${
                        Math.abs(diff) < 1
                          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                          : Math.abs(diff) < 5
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                          : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                      }`}
                    >
                      {diff > 0 ? "+" : ""}
                      {diff.toFixed(2)}%
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <Progress value={percentage} className="h-4" />
                  <div
                    className="absolute top-0 h-4 w-1 bg-red-500 opacity-50"
                    style={{ left: `${expected}%` }}
                    title={`Esperado: ${expected}%`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-500">
                    Esperado: {expected.toFixed(2)}%
                  </span>
                  <span className="text-neutral-400 dark:text-neutral-600">
                    (linha vermelha = valor esperado)
                  </span>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {results.total > 0 && (
        <Card
          className={`border-2 transition-all ${
            results.total >= 1000
              ? "border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 dark:border-green-700 dark:from-green-950 dark:to-emerald-950"
              : results.total >= 100
              ? "border-yellow-300 bg-gradient-to-br from-yellow-50 to-amber-50 dark:border-yellow-700 dark:from-yellow-950 dark:to-amber-950"
              : "border-orange-300 bg-gradient-to-br from-orange-50 to-red-50 dark:border-orange-700 dark:from-orange-950 dark:to-red-950"
          }`}
        >
          <CardHeader>
            <CardTitle
              className={
                results.total >= 1000
                  ? "text-green-900 dark:text-green-100"
                  : results.total >= 100
                  ? "text-yellow-900 dark:text-yellow-100"
                  : "text-orange-900 dark:text-orange-100"
              }
            >
              {results.total >= 1000 ? "✓ " : results.total >= 100 ? "↗ " : "⚠ "}
              Lei dos Grandes Números
            </CardTitle>
          </CardHeader>
          <CardContent
            className={`text-sm ${
              results.total >= 1000
                ? "text-green-800 dark:text-green-200"
                : results.total >= 100
                ? "text-yellow-800 dark:text-yellow-200"
                : "text-orange-800 dark:text-orange-200"
            }`}
          >
            {results.total < 100 ? (
              <p>
                <strong>Fase Inicial:</strong> Com apenas {results.total} eventos, as
                probabilidades podem variar bastante. Execute mais simulações para ver a
                convergência!
              </p>
            ) : results.total < 1000 ? (
              <p>
                <strong>Convergindo:</strong> Com {results.total.toLocaleString()} eventos, as
                probabilidades já começam a convergir para os valores esperados. Continue
                simulando!
              </p>
            ) : (
              <p>
                <strong>Convergência Estabelecida:</strong> Com {results.total.toLocaleString()}{" "}
                eventos, você pode observar claramente a Lei dos Grandes Números: as
                probabilidades reais estão convergindo para os valores esperados!
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
