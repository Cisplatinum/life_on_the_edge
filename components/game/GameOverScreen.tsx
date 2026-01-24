"use client"

import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { GameState } from "@/lib/types"

export function GameOverScreen() {
    const { gameState, resetGame } = useGameStore()

    const endings: Record<string, { title: string, desc: string, color: string }> = {
        'GAME_OVER_NORMAL': {
            title: "结局 A: 回归平庸",
            desc: "你活下来了。你有工作，有住所，债务也在可控范围内。你安全了，但你被困住了。",
            color: "text-zinc-400"
        },
        'GAME_OVER_NOMAD': {
            title: "结局 B: 赛博游牧",
            desc: "你失去了家，但找到了自由。城市就是你的露营地。",
            color: "text-blue-400"
        },
        'GAME_OVER_BAD': {
            title: "结局 C: 系统抹除",
            desc: "没钱。没信用。没理智。你在数据库中已不复存在。",
            color: "text-red-600"
        },
        'GAME_OVER_DARK': {
            title: "结局 D: 灰产大亨",
            desc: "你为了钱出卖了灵魂。你富有了，但你不再是人。",
            color: "text-purple-500"
        }
    }

    const ending = endings[gameState] || endings['GAME_OVER_BAD']

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8 animate-in zoom-in duration-500">
            <h1 className={`text-5xl font-black uppercase text-center ${ending.color}`}>{ending.title}</h1>
            <p className="text-xl text-zinc-300 max-w-lg text-center">{ending.desc}</p>

            <Button size="lg" onClick={resetGame} className="bg-white text-black hover:bg-zinc-200 mt-8">
                重试
            </Button>
        </div>
    )
}
