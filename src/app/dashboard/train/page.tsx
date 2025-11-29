"use client"

import { useState, useEffect } from "react"
import { Upload, Play, CheckCircle, AlertCircle, Terminal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface Job {
    _id: string
    status: "queued" | "running" | "completed" | "failed"
    progress: number
    logs: string[]
    dataset: string
    model: string
}

export default function TrainPage() {
    const [dataset, setDataset] = useState("")
    const [model, setModel] = useState("")
    const [epochs, setEpochs] = useState("3")
    const [batchSize, setBatchSize] = useState("32")
    const [activeJobId, setActiveJobId] = useState<string | null>(null)
    const [job, setJob] = useState<Job | null>(null)

    const handleStartTraining = async () => {
        if (!dataset || !model) return

        const response = await fetch('/api/training', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                dataset,
                model,
                hyperparams: { epochs: parseInt(epochs), batchSize: parseInt(batchSize) },
            }),
        })

        const data = await response.json()
        setActiveJobId(data.job._id)
        setJob(data.job)
    }

    useEffect(() => {
        if (!activeJobId) return

        const interval = setInterval(async () => {
            const response = await fetch(`/api/training/${activeJobId}`)
            const data = await response.json()

            if (data.job) {
                setJob({ ...data.job })
                if (data.job.status === "completed" || data.job.status === "failed") {
                    clearInterval(interval)
                }
            }
        }, 2000)

        return () => clearInterval(interval)
    }, [activeJobId])

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Train AI Model</h1>
                <p className="text-muted-foreground">Fine-tune base models on your medical data.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Configuration</CardTitle>
                        <CardDescription>Select dataset and model parameters.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Dataset</label>
                            <Select onValueChange={setDataset}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select dataset" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="mimic-iv">MIMIC-IV (Critical Care)</SelectItem>
                                    <SelectItem value="pubmed-qa">PubMedQA</SelectItem>
                                    <SelectItem value="med-dialog">MedDialog</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Base Model</label>
                            <Select onValueChange={setModel}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select model" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="llama-3-8b">Llama 3 (8B) - Med Tuned</SelectItem>
                                    <SelectItem value="mistral-7b">Mistral 7B v0.3</SelectItem>
                                    <SelectItem value="gemma-7b">Gemma 7B (Medical)</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className="text-xs text-muted-foreground">
                                Recommended: Llama 3 8B for general medical tasks. Est. cost: $0.50/hr.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Epochs</label>
                                <Input type="number" value={epochs} onChange={(e) => setEpochs(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Batch Size</label>
                                <Input type="number" value={batchSize} onChange={(e) => setBatchSize(e.target.value)} />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={handleStartTraining} disabled={!dataset || !model || !!activeJobId}>
                            <Play className="mr-2 h-4 w-4" /> Start Training
                        </Button>
                    </CardFooter>
                </Card>

                {job && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Job Status</CardTitle>
                                <Badge variant={job.status === "completed" ? "default" : job.status === "failed" ? "destructive" : "secondary"}>
                                    {job.status}
                                </Badge>
                            </div>
                            <CardDescription>Job ID: {job._id}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Progress</span>
                                    <span>{job.progress}%</span>
                                </div>
                                <Progress value={job.progress} />
                            </div>

                            <div className="rounded-md bg-muted p-4 font-mono text-xs h-[200px] overflow-auto">
                                {job.logs.map((log, i) => (
                                    <div key={i} className="mb-1">
                                        <span className="text-muted-foreground">{new Date().toLocaleTimeString()}</span> {log}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        {job.status === "completed" && (
                            <CardFooter>
                                <Button variant="outline" className="w-full">
                                    Download Model
                                </Button>
                            </CardFooter>
                        )}
                    </Card>
                )}
            </div>
        </div>
    )
}
