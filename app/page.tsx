"use client"

import { useEffect, useState } from "react"
import { useGameStore } from "@/lib/store"
import { StartScreen } from "@/components/game/StartScreen"
import { StatsPanel } from "@/components/game/StatsPanel"
import { EventCard } from "@/components/game/EventCard"
import { GameOverScreen } from "@/components/game/GameOverScreen"
import { Shop } from "@/components/game/Shop"
import { JobBoard } from "@/components/game/JobBoard"
import { Inventory } from "@/components/game/Inventory"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, ShoppingBag, Briefcase, Backpack, X } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Home() {
  const { gameState, stats, setGameState, nextWeek, week } = useGameStore()
  const [isEventActive, setIsEventActive] = useState(true)
  const [activeSystem, setActiveSystem] = useState<'shop' | 'jobs' | 'inventory' | null>(null)

  // Game Loop Check for End Conditions
  useEffect(() => {
    if (gameState === 'PLAYING') {
      // Check Death Conditions
      if (stats.health <= 0) {
        setGameState('GAME_OVER_BAD') // Dead
      } else if (stats.cash <= 0 && stats.credit <= 0 && stats.sanity <= 0) {
        setGameState('GAME_OVER_BAD') // Systemic Erasure
      } else if (stats.cash > 5000 && stats.sanity < 20) {
        setGameState('GAME_OVER_DARK') // Example condition
      }
    }
  }, [stats, gameState, setGameState])

  const handleNextWeek = () => {
    nextWeek()
    setIsEventActive(true)
    setActiveSystem(null)
  }

  const toggleSystem = (system: 'shop' | 'jobs' | 'inventory') => {
    setActiveSystem(activeSystem === system ? null : system)
  }

  return (
    <main className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans relative overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col relative z-10 p-4 md:p-8">
        {gameState === 'START' && <StartScreen />}

        {gameState === 'PLAYING' && (
          <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full space-y-6">
            <StatsPanel />
            
            {/* Middle Section: Event or System */}
            <div className="flex-1 flex flex-col items-center justify-center py-4">
                {activeSystem ? (
                    <div className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex justify-end">
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => setActiveSystem(null)}
                                className="text-zinc-500 hover:text-zinc-100"
                            >
                                <X className="w-4 h-4 mr-2" /> Back to Game
                            </Button>
                        </div>
                        {activeSystem === 'shop' && <Shop />}
                        {activeSystem === 'jobs' && <JobBoard />}
                        {activeSystem === 'inventory' && <Inventory />}
                    </div>
                ) : (
                    <div className="w-full flex justify-center">
                        {isEventActive ? (
                            <EventCard onComplete={() => setIsEventActive(false)} />
                        ) : (
                            <Card className="w-full max-w-lg bg-zinc-900/80 border-zinc-800 p-8 text-center space-y-6 animate-in fade-in zoom-in duration-300">
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-bold text-zinc-100">Week {week} Complete</h2>
                                    <p className="text-zinc-400">You survived another week. Prepare yourself for what comes next.</p>
                                </div>
                                <Button 
                                    size="lg" 
                                    className="w-full bg-red-600 hover:bg-red-700 text-white gap-2 shadow-lg shadow-red-900/20"
                                    onClick={handleNextWeek}
                                >
                                    START WEEK {week + 1} <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Card>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Section: System Buttons */}
            <div className="sticky bottom-0 pb-4 pt-2 bg-black/60 backdrop-blur-md border-t border-zinc-800/50 -mx-4 px-4 md:-mx-8 md:px-8">
                <div className="flex justify-center gap-4 md:gap-8">
                    <Button 
                        variant="ghost"
                        onClick={() => toggleSystem('shop')}
                        className={cn(
                            "flex flex-col items-center gap-1 h-auto py-2 px-4 transition-all",
                            activeSystem === 'shop' ? "text-emerald-400 bg-emerald-400/10" : "text-zinc-400 hover:text-zinc-100"
                        )}
                    >
                        <ShoppingBag className="w-6 h-6" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">Shop</span>
                    </Button>
                    <Button 
                        variant="ghost"
                        onClick={() => toggleSystem('jobs')}
                        className={cn(
                            "flex flex-col items-center gap-1 h-auto py-2 px-4 transition-all",
                            activeSystem === 'jobs' ? "text-blue-400 bg-blue-400/10" : "text-zinc-400 hover:text-zinc-100"
                        )}
                    >
                        <Briefcase className="w-6 h-6" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">Jobs</span>
                    </Button>
                    <Button 
                        variant="ghost"
                        onClick={() => toggleSystem('inventory')}
                        className={cn(
                            "flex flex-col items-center gap-1 h-auto py-2 px-4 transition-all",
                            activeSystem === 'inventory' ? "text-amber-400 bg-amber-400/10" : "text-zinc-400 hover:text-zinc-100"
                        )}
                    >
                        <Backpack className="w-6 h-6" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">Stash</span>
                    </Button>
                </div>
            </div>
          </div>
        )}

        {gameState.startsWith('GAME_OVER') && <GameOverScreen />}
      </div>
    </main>
  )
}
