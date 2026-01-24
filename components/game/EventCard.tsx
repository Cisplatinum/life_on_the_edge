"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useGameStore } from "@/lib/store"
import { EVENTS, RANDOM_EVENTS } from "@/lib/data"
import { useEffect, useState } from "react"
import { GameEvent, Choice } from "@/lib/types"
import { cn } from "@/lib/utils"

export function EventCard({ onComplete }: { onComplete: () => void }) {
    const { week, updateStats, stats, character } = useGameStore()
    const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null)
    const [selectedChoice, setSelectedChoice] = useState<string | null>(null)

    useEffect(() => {
        // Filter events eligible for this character
        const eligibleEvents = RANDOM_EVENTS.filter(e => 
            !e.requiredCharacter || (character && e.requiredCharacter === character.id)
        );

        // Find event for this week or pick random from eligible
        const event = EVENTS.find(e => e.week === week && (!e.requiredCharacter || (character && e.requiredCharacter === character.id))) 
            || eligibleEvents[Math.floor(Math.random() * eligibleEvents.length)]
            
        setCurrentEvent(event)
        setSelectedChoice(null)
    }, [week, character])

    const handleChoice = (choice: Choice) => {
        // Check requirements (if any, though types.ts updated Choice to have requiredItem, logic not here yet)
        if (choice.requiredItem) {
             // ... checking logic would go here or be filtered out before rendering
        }

        setSelectedChoice(choice.id)
        const effects = choice.effect(stats)
        updateStats(effects)

        // Small delay before completing
        setTimeout(() => {
            onComplete()
        }, 1500)
    }

    if (!currentEvent) return <div>Loading...</div>

    return (
        <Card className="w-full max-w-2xl mx-auto bg-zinc-900 border-zinc-800 shadow-2xl animate-in fade-in zoom-in duration-500">
            <CardHeader>
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-zinc-400 border-zinc-700">INCIDENT #{week + 1024}</Badge>
                    <span className="text-xs text-zinc-500">URGENT</span>
                </div>
                <CardTitle className="text-2xl text-zinc-100">{currentEvent.title}</CardTitle>
                <CardDescription className="text-lg text-zinc-400 mt-4 leading-relaxed">
                    {currentEvent.description}
                </CardDescription>
            </CardHeader>

            <Separator className="bg-zinc-800" />

            <CardContent className="pt-6 space-y-4">
                {currentEvent.choices.map((choice, index) => (
                    <Button
                        key={choice.id}
                        variant="outline"
                        className={cn(
                            "w-full justify-between h-auto py-4 px-6 border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100 hover:border-zinc-600 transition-all",
                            selectedChoice === choice.id && "bg-zinc-100 text-zinc-900 border-zinc-100 hover:bg-zinc-100"
                        )}
                        onClick={() => handleChoice(choice)}
                        disabled={selectedChoice !== null}
                    >
                        <span className="font-semibold">{choice.text}</span>
                        <span className="text-xs opacity-70 font-mono">{choice.description}</span>
                    </Button>
                ))}
            </CardContent>
            <CardFooter className="justify-center text-xs text-zinc-600 pb-6">
                CHOOSE CAREFULLY - AUTO-SAVE ENABLED
            </CardFooter>
        </Card>
    )
}
