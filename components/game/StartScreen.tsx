"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { CHARACTERS } from "@/lib/data"
import { Character } from "@/lib/types"

export function StartScreen() {
    const startGame = useGameStore(state => state.startGame)

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-4xl mx-auto p-4 space-y-8 animate-in fade-in duration-1000">
            <div className="text-center space-y-4">
                <h1 className="text-6xl font-black text-white tracking-tighter uppercase glitch-text">
                    Escape the <span className="text-red-600">Kill Line</span>
                </h1>
                <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                    Survive week by week. Manage your Cash, Credit, and Sanity.
                    Don't let them zero out.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 w-full">
                {CHARACTERS.map((char) => (
                    <CharacterCard key={char.id} character={char} onSelect={() => startGame(char)} />
                ))}
            </div>
        </div>
    )
}

function CharacterCard({ character, onSelect }: { character: Character, onSelect: () => void }) {
    return (
        <Card className="bg-zinc-900 border-zinc-800 hover:border-zinc-600 transition-all cursor-pointer group relative overflow-hidden" onClick={onSelect}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <CardHeader className="relative z-20">
                <CardTitle className="text-xl text-zinc-100 group-hover:text-white">{character.title}</CardTitle>
                <CardDescription className="text-zinc-400">{character.name}</CardDescription>
            </CardHeader>
            <CardContent className="relative z-20 space-y-4">
                <p className="text-sm text-zinc-300 italic min-h-[3em]">"{character.description}"</p>

                <div className="space-y-2 text-xs font-mono text-zinc-500">
                    <div className="flex justify-between">
                        <span>CASH</span>
                        <span className={character.initialStats.cash > 1000 ? "text-green-400" : "text-zinc-400"}>${character.initialStats.cash}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>CREDIT</span>
                        <span className={character.initialStats.credit > 700 ? "text-green-400" : "text-zinc-400"}>{character.initialStats.credit}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>SANITY</span>
                        <span className={character.initialStats.sanity < 50 ? "text-red-400" : "text-zinc-400"}>{character.initialStats.sanity}%</span>
                    </div>
                    <div className="flex justify-between">
                        <span>HEALTH</span>
                        <span className={character.initialStats.health < 50 ? "text-red-400" : "text-zinc-400"}>{character.initialStats.health}%</span>
                    </div>
                </div>

                <Button className="w-full mt-4 bg-zinc-100 text-zinc-900 hover:bg-white">Select Profile</Button>
            </CardContent>
        </Card>
    )
}
