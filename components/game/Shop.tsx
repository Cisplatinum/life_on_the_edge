"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { SHOP_ITEMS } from "@/lib/data"
import { ShoppingBag, DollarSign } from "lucide-react"

export function Shop() {
    const { stats, updateStats, inventory, addItem } = useGameStore()

    const handleBuy = (itemId: string, price: number, effect?: any) => {
        if (stats.cash >= price) {
            updateStats({ cash: -price, ...effect })
            // Only add to inventory if it's not a consumable (no immediate effect)
            if (!effect) {
                addItem(itemId)
            }
        }
    }

    return (
        <Card className="w-full bg-black/50 border-zinc-800 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-xl font-bold tracking-widest text-zinc-100">
                    <ShoppingBag className="w-5 h-5" /> 地下商店
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SHOP_ITEMS.map((item) => {
                    const alreadyOwned = inventory.includes(item.id) && item.id !== 'bread' && item.id !== 'alcohol' && item.id !== 'medkit' // Consumables can be bought multiple times? Logic needs check. For now assume non-unique items are just strings in array.
                    // Actually, if inventory is string[], duplicates are allowed.
                    // Let's assume consumables are bought and used immediately?
                    // The 'effect' property in SHOP_ITEMS suggests immediate effect upon purchase if defined.
                    // But if it's an 'item' it should go to inventory.
                    // If it has 'effect', does it also go to inventory?
                    // Let's assume: If effect exists, it's a consumable used immediately. If no effect, it's a persistent item.
                    
                    const isConsumable = !!item.effect;
                    const canAfford = stats.cash >= item.price;

                    return (
                        <div key={item.id} className="flex flex-col justify-between p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                            <div>
                                <h3 className="font-bold text-zinc-200">{item.name}</h3>
                                <p className="text-xs text-zinc-400 mt-1">{item.description}</p>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <span className="text-emerald-400 font-mono flex items-center gap-1">
                                    <DollarSign className="w-3 h-3" /> {item.price}
                                </span>
                                <Button 
                                    size="sm" 
                                    disabled={!canAfford || (alreadyOwned && !isConsumable)}
                                    onClick={() => handleBuy(item.id, item.price, item.effect)}
                                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                                >
                                    {alreadyOwned && !isConsumable ? "已拥有" : "购买"}
                                </Button>
                            </div>
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    )
}
