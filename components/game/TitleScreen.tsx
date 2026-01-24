"use client"

import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"

export function TitleScreen() {
    const setGameState = useGameStore(state => state.setGameState)

    return (
        <div className="flex flex-col items-center justify-center min-h-screen w-full relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop"
                    alt="Kensington Avenue"
                    className="w-full h-full object-cover grayscale-[0.2]"
                />
                <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col items-center space-y-12 p-4 text-center animate-in fade-in zoom-in duration-1000">
                <div className="space-y-4">
                    <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase drop-shadow-2xl">
                        Escape the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
                            Kill Line
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-300 max-w-2xl mx-auto font-light tracking-wide">
                        Survive the system. Outrun the statistics.
                    </p>
                </div>

                <Button
                    size="lg"
                    className="text-xl px-12 py-8 bg-white text-black hover:bg-zinc-200 transition-transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                    onClick={() => setGameState('CHARACTER_SELECT')}
                >
                    START GAME
                </Button>
            </div>

            <div className="absolute bottom-8 text-zinc-600 text-xs tracking-widest uppercase z-10">
                v0.1.0 // EARLY ACCESS
            </div>
        </div>
    )
}
