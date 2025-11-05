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
            ? "scale-110 border-primary bg-primary/10"
            : "scale-100 border-border bg-card"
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
                isAnimating ? "text-primary" : "text-muted-foreground"
              }`}
            />
            <div
              className={`text-2xl font-bold ${
                isAnimating ? "text-primary" : "text-foreground"
              }`}
            >
              {currentOutcome}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Dices
              className={`h-12 w-12 transition-colors ${
                isAnimating ? "text-primary" : "text-muted-foreground"
              }`}
            />
            <div
              className={`text-4xl font-bold ${
                isAnimating ? "text-primary" : "text-foreground"
              }`}
            >
              {currentOutcome}
            </div>
          </div>
        )}
      </div>

      {isAnimating && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-40 w-40 animate-ping rounded-full bg-primary opacity-20" />
        </div>
      )}
    </div>
  )
}
