"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { SHOP_ITEMS } from "@/lib/data"
import { Backpack, DollarSign } from "lucide-react"

export function Inventory() {
    const { inventory, updateStats, removeItem } = useGameStore()

    const handleSell = (itemId: string) => {
        // Find item details
        const itemDef = SHOP_ITEMS.find(i => i.id === itemId);
        if (itemDef) {
            updateStats({ cash: itemDef.resaleValue });
            removeItem(itemId);
        }
    }

    // Count duplicates or just list them? Inventory is string[].
    // Let's group them.
    const uniqueItems = Array.from(new Set(inventory));
    const itemCounts = inventory.reduce((acc, id) => {
        acc[id] = (acc[id] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return (
        <Card className="w-full bg-black/50 border-zinc-800 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-xl font-bold tracking-widest text-zinc-100">
                    <Backpack className="w-5 h-5" /> INVENTORY
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
                {uniqueItems.length === 0 && (
                    <div className="text-zinc-500 text-sm italic p-4">Your pockets are empty.</div>
                )}
                {uniqueItems.map((itemId) => {
                    const itemDef = SHOP_ITEMS.find(i => i.id === itemId);
                    if (!itemDef) return null; // Should not happen

                    const count = itemCounts[itemId];

                    return (
                        <div key={itemId} className="flex items-center justify-between p-3 rounded-md bg-zinc-900/50 border border-zinc-800">
                            <div>
                                <h3 className="font-bold text-zinc-200">{itemDef.name} {count > 1 && `x${count}`}</h3>
                                <p className="text-xs text-zinc-500">Resale: ${itemDef.resaleValue}</p>
                            </div>
                            <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleSell(itemId)}
                                className="h-7 text-xs border-zinc-700 hover:bg-zinc-800 text-zinc-300"
                            >
                                Sell (+${itemDef.resaleValue})
                            </Button>
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    )
}
