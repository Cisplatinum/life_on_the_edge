"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useGameStore } from "@/lib/store"
import { JOBS } from "@/lib/data"
import { Briefcase, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function JobBoard() {
    const { stats, currentJob, setJob, inventory } = useGameStore()

    const canAffordJob = (job: any) => {
        if (job.requirements.credit && stats.credit < job.requirements.credit) return false;
        if (job.requirements.sanity && stats.sanity < job.requirements.sanity) return false;
        if (job.requirements.health && stats.health < job.requirements.health) return false;
        if (job.requirements.items) {
            for (const item of job.requirements.items) {
                if (!inventory.includes(item)) return false;
            }
        }
        return true;
    }

    return (
        <Card className="w-full bg-black/50 border-zinc-800 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-xl font-bold tracking-widest text-zinc-100">
                    <Briefcase className="w-5 h-5" /> GIG ECONOMY
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
                {JOBS.map((job) => {
                    const isCurrent = currentJob?.id === job.id;
                    const available = canAffordJob(job);

                    return (
                        <div key={job.id} className={`flex flex-col justify-between p-3 rounded-md border ${isCurrent ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-zinc-900/50 border-zinc-800'}`}>
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-zinc-200">{job.title}</h3>
                                    {isCurrent && <Badge variant="outline" className="border-emerald-500 text-emerald-500">Active</Badge>}
                                </div>
                                <p className="text-xs text-zinc-400 mt-1">{job.description}</p>
                                
                                <div className="mt-2 space-y-1">
                                    <div className="text-xs text-zinc-500">Requirements:</div>
                                    <div className="flex flex-wrap gap-1">
                                        {job.requirements.credit && (
                                            <Badge variant="secondary" className={`text-[10px] ${stats.credit >= job.requirements.credit ? 'text-zinc-400' : 'text-red-400'}`}>
                                                Credit {job.requirements.credit}+
                                            </Badge>
                                        )}
                                        {job.requirements.health && (
                                            <Badge variant="secondary" className={`text-[10px] ${stats.health >= job.requirements.health ? 'text-zinc-400' : 'text-red-400'}`}>
                                                Health {job.requirements.health}+
                                            </Badge>
                                        )}
                                        {job.requirements.items?.map((item: string) => (
                                            <Badge key={item} variant="secondary" className={`text-[10px] ${inventory.includes(item) ? 'text-zinc-400' : 'text-red-400'}`}>
                                                Has {item}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-4 flex items-center justify-between">
                                <span className="text-emerald-400 font-mono text-sm">
                                    ${job.salary}/week
                                </span>
                                {isCurrent ? (
                                    <Button 
                                        size="sm" 
                                        variant="destructive"
                                        onClick={() => setJob(null)}
                                        className="h-7 text-xs"
                                    >
                                        Quit
                                    </Button>
                                ) : (
                                    <Button 
                                        size="sm" 
                                        disabled={!available}
                                        onClick={() => setJob(job)}
                                        className="h-7 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                                    >
                                        Apply
                                    </Button>
                                )}
                            </div>
                        </div>
                    )
                })}
            </CardContent>
        </Card>
    )
}
