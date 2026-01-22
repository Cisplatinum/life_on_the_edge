"use client"

import { useEffect } from "react"
import { useGameStore } from "@/lib/store"
import { StartScreen } from "@/components/game/StartScreen"
import { StatsPanel } from "@/components/game/StatsPanel"
import { EventCard } from "@/components/game/EventCard"
import { GameOverScreen } from "@/components/game/GameOverScreen"

export default function Home() {
  const { gameState, stats, setGameState } = useGameStore()

  // Game Loop Check for End Conditions
  useEffect(() => {
    if (gameState === 'PLAYING') {
      // Check Death Conditions
      if (stats.cash <= 0 && stats.credit <= 0 && stats.sanity <= 0) {
        setGameState('GAME_OVER_BAD')
      } else if (stats.cash > 5000 && stats.sanity < 20) {
        setGameState('GAME_OVER_DARK') // Example condition
      } else if (stats.sanity <= 0) {
        // Just sanity loss might trigger a breakdown event, but for simplicty end game
        setGameState('GAME_OVER_BAD')
      }

      // Check Win Conditions (e.g. Week 10 reached)
      // Implementation pending loop logic
    }
  }, [stats, gameState, setGameState])

  return (
    <main className="min-h-screen bg-black text-zinc-100 flex flex-col p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col">
        {gameState === 'START' && <StartScreen />}

        {gameState === 'PLAYING' && (
          <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full space-y-8 mt-8">
            <StatsPanel />
            <div className="flex-1 flex items-center justify-center">
              <EventCard />
            </div>
          </div>
        )}

        {gameState.startsWith('GAME_OVER') && <GameOverScreen />}
      </div>
    </main>
  )
}
