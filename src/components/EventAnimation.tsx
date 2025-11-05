import { useEffect, useState } from "react"
import { Coins, Dices } from "lucide-react"

interface EventAnimationProps {
  eventType: "coin" | "dice"
  outcomes: string[]
  isAnimating: boolean
  finalResult?: string
}

export function EventAnimation({ eventType, outcomes, isAnimating, finalResult }: EventAnimationProps) {
  const [currentOutcome, setCurrentOutcome] = useState(outcomes[0])
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * outcomes.length)
        setCurrentOutcome(outcomes[randomIndex])
        setRotation((prev) => prev + 180)
      }, 50)

      return () => clearInterval(interval)
    } else if (finalResult) {
      setCurrentOutcome(finalResult)
    }
  }, [isAnimating, outcomes, finalResult])

  return (
    <div className="relative flex h-48 items-center justify-center">
      <div
        className={`relative flex h-32 w-32 items-center justify-center rounded-2xl border-4 shadow-2xl transition-all duration-100 ${
          isAnimating
            ? "scale-110 border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-950"
            : "scale-100 border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-800"
        }`}
        style={{
          transform: `rotateY(${isAnimating ? rotation : 0}deg) scale(${isAnimating ? 1.1 : 1})`,
          transition: "transform 0.1s ease-out",
        }}
      >
        {eventType === "coin" ? (
          <div className="flex flex-col items-center gap-2">
            <Coins
              className={`h-12 w-12 transition-colors ${
                isAnimating
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-neutral-700 dark:text-neutral-300"
              }`}
            />
            <div
              className={`text-2xl font-bold ${
                isAnimating
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-neutral-900 dark:text-neutral-100"
              }`}
            >
              {currentOutcome}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Dices
              className={`h-12 w-12 transition-colors ${
                isAnimating
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-neutral-700 dark:text-neutral-300"
              }`}
            />
            <div
              className={`text-4xl font-bold ${
                isAnimating
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-neutral-900 dark:text-neutral-100"
              }`}
            >
              {currentOutcome}
            </div>
          </div>
        )}
      </div>

      {isAnimating && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 animate-ping rounded-full bg-blue-400 opacity-20" />
        </div>
      )}
    </div>
  )
}
