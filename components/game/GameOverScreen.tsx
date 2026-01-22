"use client"

import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { GameState } from "@/lib/types"

export function GameOverScreen() {
    const { gameState, resetGame } = useGameStore()

    const endings: Record<string, { title: string, desc: string, color: string }> = {
        'GAME_OVER_NORMAL': {
            title: "ENDING A: Return to Mediocrity",
            desc: "You survived. You have a job, a roof, and acceptable debt. You are safe, but you are trapped.",
            color: "text-zinc-400"
        },
        'GAME_OVER_NOMAD': {
            title: "ENDING B: Cyber Nomad",
            desc: "You lost your home, but found freedom. The city is your campsite.",
            color: "text-blue-400"
        },
        'GAME_OVER_BAD': {
            title: "ENDING C: System Erasure",
            desc: "Zero cash. Zero credit. Zero sanity. You have ceased to exist in the database.",
            color: "text-red-600"
        },
        'GAME_OVER_DARK': {
            title: "ENDING D: Dark Tycoon",
            desc: "You sold your soul for cash. You are rich, but you are no longer human.",
            color: "text-purple-500"
        }
    }

    const ending = endings[gameState] || endings['GAME_OVER_BAD']

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8 animate-in zoom-in duration-500">
            <h1 className={`text-5xl font-black uppercase text-center ${ending.color}`}>{ending.title}</h1>
            <p className="text-xl text-zinc-300 max-w-lg text-center">{ending.desc}</p>

            <Button size="lg" onClick={resetGame} className="bg-white text-black hover:bg-zinc-200 mt-8">
                Try Again
            </Button>
        </div>
    )
}
