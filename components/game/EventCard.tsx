"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useGameStore } from "@/lib/store"
import { GameEvent, Choice } from "@/lib/types"
import { cn, formatGameDate } from "@/lib/utils"
import { useEffect, useState } from "react"

export function EventCard() {
    const { getCurrentEvent, handleEventChoice, month, eventStep, character } = useGameStore()
    const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null)
    const [selectedChoice, setSelectedChoice] = useState<string | null>(null)

    // Update event when dependencies change
    useEffect(() => {
        const event = getCurrentEvent();
        setCurrentEvent(event);
        setSelectedChoice(null); // Reset choice for new event
    }, [month, eventStep, character, getCurrentEvent])

    const handleChoice = (choice: Choice) => {
        // Check requirements (if any)
        if (choice.requiredItem) {
            // ... checking logic would go here
        }

        setSelectedChoice(choice.id)

        // Delay slightly to show selection? Or immediate?
        // Let's do immediate for now as per user request for seamlessness, 
        // but maybe a small delay for visual feedback is nice.
        setTimeout(() => {
            handleEventChoice(choice.id, choice.effect)
        }, 300)
    }

    if (!currentEvent) return <div className="text-zinc-500 animate-pulse text-center p-8">等待命运的召唤...</div>

    return (
        <Card className="w-full max-w-2xl mx-auto bg-zinc-900 border-zinc-800 shadow-2xl animate-in fade-in zoom-in duration-500">
            <CardHeader>
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-zinc-400 border-zinc-700">
                        {currentEvent.month ? `${formatGameDate(month)} - 事件` : `随机事件`}
                        <span className="ml-2 text-zinc-600">#{eventStep + 1}</span>
                    </Badge>
                    <span className="text-xs text-zinc-500">
                        {currentEvent.type ? currentEvent.type.toUpperCase() : 'EVENT'}
                    </span>
                </div>
                <CardTitle className="text-2xl text-zinc-100">{currentEvent.title}</CardTitle>
                <CardDescription className="text-lg text-zinc-400 mt-4 leading-relaxed">
                    {currentEvent.description}
                </CardDescription>
            </CardHeader>

            <Separator className="bg-zinc-800" />

            <CardContent className="pt-6 space-y-4">
                {currentEvent.choices.map((choice) => (
                    <Button
                        key={choice.id}
                        variant="outline"
                        className={cn(
                            "w-full justify-between h-auto py-4 px-6 border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100 hover:border-zinc-600 transition-all text-left whitespace-normal",
                            selectedChoice === choice.id && "bg-zinc-100 text-zinc-900 border-zinc-100 hover:bg-zinc-100"
                        )}
                        onClick={() => handleChoice(choice)}
                        disabled={selectedChoice !== null}
                    >
                        <span className="font-semibold flex-1">{choice.text}</span>
                        {choice.description && (
                            <span className="text-xs opacity-70 font-mono ml-2 text-right shrink-0">{choice.description}</span>
                        )}
                    </Button>
                ))}
            </CardContent>
            <CardFooter className="justify-center text-xs text-zinc-600 pb-6">
                请谨慎选择 - 自动存档已启用
            </CardFooter>
        </Card>
    )
}
