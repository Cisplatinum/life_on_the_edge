"use client"

import { Progress } from "@/components/ui/progress"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useGameStore } from "@/lib/store"
import { cn, formatGameDate } from "@/lib/utils"
import { Wallet, CreditCard, Brain, Heart, Zap } from "lucide-react"

export function StatsPanel() {
    const { stats, getCurrentDate } = useGameStore()
    const { month, day } = getCurrentDate()

    // Helper to determine color based on value thresholds
    const getCreditColor = (val: number) => {
        if (val >= 700) return "text-green-500"
        if (val >= 600) return "text-yellow-500"
        return "text-red-500"
    }

    const getSanityColor = (val: number) => {
        if (val >= 70) return "bg-green-500"
        if (val >= 30) return "bg-yellow-500"
        return "bg-red-500"
    }

    const getHealthColor = (val: number) => {
        if (val >= 70) return "bg-emerald-500"
        if (val >= 30) return "bg-yellow-500"
        return "bg-red-500"
    }

    const getStaminaColor = (val: number) => {
        if (val >= 70) return "bg-blue-500"
        if (val >= 30) return "bg-yellow-500"
        return "bg-red-500"
    }

    return (
        <Card className="w-full bg-black/50 border-zinc-800 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-xl font-bold tracking-widest text-zinc-100">{formatGameDate(month, day)}</CardTitle>
                    <div className="text-xs text-zinc-500 uppercase tracking-widest">状态: 存活</div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-5">
                {/* Cash Flow */}
                <div className="flex flex-col space-y-2 p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center justify-between text-zinc-400 text-sm font-medium">
                        <span className="flex items-center gap-2"><Wallet className="w-4 h-4" /> 现金</span>
                        <span className={cn(stats.cash < 0 ? "text-red-500" : "text-emerald-400 font-mono")}>
                            ${stats.cash.toLocaleString()}
                        </span>
                    </div>
                    <Progress value={Math.min(100, Math.max(0, (stats.cash / 2000) * 100))} className="h-1.5" />
                </div>

                {/* Credit Score */}
                <div className="flex flex-col space-y-2 p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center justify-between text-zinc-400 text-sm font-medium">
                        <span className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> 信用</span>
                        <span className={cn("font-mono", getCreditColor(stats.credit))}>
                            {stats.credit}
                        </span>
                    </div>
                    {/* Credit score range usually 300-850. Normalize to 0-100 for bar. (val-300)/5.5 */}
                    <Progress value={Math.max(0, (stats.credit - 300) / 5.5)} className="h-1.5" />
                </div>

                {/* Sanity */}
                <div className="flex flex-col space-y-2 p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center justify-between text-zinc-400 text-sm font-medium">
                        <span className="flex items-center gap-2"><Brain className="w-4 h-4" /> 理智</span>
                        <span className={cn("font-mono", stats.sanity < 30 ? "text-red-500" : "text-zinc-200")}>
                            {stats.sanity}%
                        </span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                            className={cn("h-full transition-all duration-500", getSanityColor(stats.sanity))}
                            style={{ width: `${Math.min(100, Math.max(0, stats.sanity))}%` }}
                        />
                    </div>
                </div>

                {/* Health */}
                <div className="flex flex-col space-y-2 p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center justify-between text-zinc-400 text-sm font-medium">
                        <span className="flex items-center gap-2"><Heart className="w-4 h-4" /> 健康</span>
                        <span className={cn("font-mono", stats.health < 30 ? "text-red-500" : "text-zinc-200")}>
                            {stats.health}%
                        </span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                            className={cn("h-full transition-all duration-500", getHealthColor(stats.health))}
                            style={{ width: `${Math.min(100, Math.max(0, stats.health))}%` }}
                        />
                    </div>
                </div>

                {/* Stamina */}
                <div className="flex flex-col space-y-2 p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <div className="flex items-center justify-between text-zinc-400 text-sm font-medium">
                        <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> 体力</span>
                        <span className={cn("font-mono", stats.stamina < 30 ? "text-red-500" : "text-zinc-200")}>
                            {stats.stamina}%
                        </span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div
                            className={cn("h-full transition-all duration-500", getStaminaColor(stats.stamina))}
                            style={{ width: `${Math.min(100, Math.max(0, stats.stamina))}%` }}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
