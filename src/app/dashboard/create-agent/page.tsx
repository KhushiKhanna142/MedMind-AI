"use client"

import { useState, useEffect } from "react"
import { ArrowRight, ArrowLeft, Check, Loader2, FileText, Terminal } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stepper } from "@/components/ui/stepper"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"

interface Agent {
    _id: string
    name: string
    description: string
    status: "training" | "testing" | "certified" | "deployed"
    pipelineStep: number
    logs: string[]
}


const steps = [
    { title: "Agent Basics", description: "Name and persona" },
    { title: "Data & Model", description: "Knowledge base" },
    { title: "Review", description: "Confirm details" },
]

export default function CreateAgentPage() {
    const [currentStep, setCurrentStep] = useState(0)
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        targetUser: "",
        tone: "",
        model: "",
        capabilities: {
            rag: false,
            drugChecker: false,
            ehrRead: false,
            calculator: false,
        },
    })
    const [createdAgentId, setCreatedAgentId] = useState<string | null>(null)
    const [agent, setAgent] = useState<Agent | null>(null)
    const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string, url: string, size: number }>>([])
    const [uploading, setUploading] = useState(false)

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files
        if (!files || files.length === 0) return

        setUploading(true)
        const uploadPromises = Array.from(files).map(async (file) => {
            const formData = new FormData()
            formData.append('file', file)

            try {
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                })

                if (!response.ok) {
                    throw new Error('Upload failed')
                }

                const data = await response.json()
                return { name: data.filename, url: data.url, size: data.size }
            } catch (error) {
                console.error('Upload error:', error)
                return null
            }
        })

        const results = await Promise.all(uploadPromises)
        const successfulUploads = results.filter((r) => r !== null) as Array<{ name: string, url: string, size: number }>
        setUploadedFiles((prev) => [...prev, ...successfulUploads])
        setUploading(false)
    }

    const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
    const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0))

    const handleCreate = async () => {
        const response = await fetch('/api/agents', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.name,
                description: formData.description,
                modelId: formData.model,
                targetUser: formData.targetUser,
                capabilities: formData.capabilities,
            }),
        })

        const data = await response.json()
        setCreatedAgentId(data.agent._id)
        setAgent(data.agent)
    }

    useEffect(() => {
        if (!createdAgentId) return

        const interval = setInterval(async () => {
            const response = await fetch(`/api/agents/${createdAgentId}`)
            const data = await response.json()

            if (data.agent) {
                setAgent({ ...data.agent })
                if (data.agent.status === "deployed") {
                    clearInterval(interval)
                }
            }
        }, 2000)

        return () => clearInterval(interval)
    }, [createdAgentId])

    if (createdAgentId && agent) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Agent Pipeline</h1>
                    <p className="text-muted-foreground">Tracking deployment status for {agent.name}</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pipeline Status</CardTitle>
                            <CardDescription>Automated verification and deployment steps.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="relative border-l border-muted ml-2 pl-6 space-y-6">
                                {[
                                    "Training Model",
                                    "Testing & Simulation",
                                    "Agent Testing",
                                    "Certification",
                                    "Deployment"
                                ].map((stepName, index) => {
                                    const isCompleted = index < agent.pipelineStep
                                    const isCurrent = index === agent.pipelineStep
                                    return (
                                        <div key={index} className="relative">
                                            <div className={`absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 ${isCompleted ? "bg-primary border-primary" : isCurrent ? "bg-background border-primary animate-pulse" : "bg-background border-muted"}`} />
                                            <div className="flex items-center justify-between">
                                                <span className={`text-sm font-medium ${isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"}`}>
                                                    {stepName}
                                                </span>
                                                {isCompleted && <Badge variant="secondary" className="text-xs">Done</Badge>}
                                                {isCurrent && <Badge variant="default" className="text-xs">Processing</Badge>}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Live Logs</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md bg-muted p-4 font-mono text-xs h-[300px] overflow-auto">
                                {agent.logs.map((log, i) => (
                                    <div key={i} className="mb-1">
                                        <span className="text-muted-foreground">{new Date().toLocaleTimeString()}</span> {log}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                        {agent.status === "deployed" && (
                            <CardFooter className="flex gap-2">
                                <Button variant="outline" className="w-full">
                                    <FileText className="mr-2 h-4 w-4" /> Download Certificate
                                </Button>
                                <Link href={`/chat/${agent._id}`} className="w-full">
                                    <Button className="w-full">
                                        <Terminal className="mr-2 h-4 w-4" /> Test Chat
                                    </Button>
                                </Link>
                            </CardFooter>
                        )}
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Create AI Agent</h1>
                <p className="text-muted-foreground">Configure your medical agent&apos;s persona and capabilities.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
                <div className="hidden lg:block">
                    <Stepper steps={steps} currentStep={currentStep} />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{steps[currentStep].title}</CardTitle>
                        <CardDescription>{steps[currentStep].description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {currentStep === 0 && (
                            <>
                                <div className="space-y-2">
                                    <Label>Agent Name</Label>
                                    <Input
                                        placeholder="e.g. CardioBot"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Input
                                        placeholder="Brief description of the agent's purpose"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Target Users</Label>
                                    <Select onValueChange={(val) => setFormData({ ...formData, targetUser: val })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select target audience" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="clinicians">Clinicians</SelectItem>
                                            <SelectItem value="nurses">Nurses</SelectItem>
                                            <SelectItem value="patients">Patients</SelectItem>
                                            <SelectItem value="students">Medical Students</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </>
                        )}

                        {currentStep === 1 && (
                            <>
                                <div className="space-y-2">
                                    <Label>Base Model</Label>
                                    <Select onValueChange={(val) => setFormData({ ...formData, model: val })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a trained model" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="llama-med-v1">Llama-Med-v1 (Your Model)</SelectItem>
                                            <SelectItem value="mistral-base">Mistral Base</SelectItem>
                                            <SelectItem value="gpt-4o-mini">GPT-4o Mini (Fast)</SelectItem>
                                            <SelectItem value="gpt-4o">GPT-4o (Advanced)</SelectItem>
                                            <SelectItem value="gemini-1.5-flash">Gemini 1.5 Flash (Fast)</SelectItem>
                                            <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro (Advanced)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-3">
                                    <Label>Knowledge Base Files</Label>
                                    <div className="rounded-md border border-dashed p-8 text-center">
                                        <input
                                            type="file"
                                            id="file-upload"
                                            multiple
                                            accept=".pdf,.csv"
                                            onChange={handleFileUpload}
                                            className="hidden"
                                        />
                                        <p className="text-sm text-muted-foreground mb-2">
                                            Upload knowledge base files (PDF, CSV)
                                        </p>
                                        <label htmlFor="file-upload">
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                type="button"
                                                disabled={uploading}
                                                onClick={() => document.getElementById('file-upload')?.click()}
                                            >
                                                {uploading ? (
                                                    <>
                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        Uploading...
                                                    </>
                                                ) : (
                                                    'Choose Files'
                                                )}
                                            </Button>
                                        </label>
                                    </div>
                                    {uploadedFiles.length > 0 && (
                                        <div className="space-y-2">
                                            <p className="text-sm font-medium">Uploaded Files:</p>
                                            {uploadedFiles.map((file, index) => (
                                                <div key={index} className="flex items-center justify-between text-sm p-2 bg-muted rounded">
                                                    <div className="flex items-center gap-2">
                                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                                        <span>{file.name}</span>
                                                        <Badge variant="outline" className="text-xs">
                                                            {(file.size / 1024).toFixed(1)} KB
                                                        </Badge>
                                                    </div>
                                                    <a
                                                        href={file.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-primary hover:underline text-xs"
                                                    >
                                                        View
                                                    </a>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {currentStep === 2 && (
                            <div className="space-y-4">
                                <div className="rounded-md bg-muted p-4 space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">Name:</span>
                                        <span>{formData.name}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">Target:</span>
                                        <span>{formData.targetUser}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">Model:</span>
                                        <span>{formData.model}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">Tools:</span>
                                        <span>{Object.entries(formData.capabilities).filter(([_, v]) => v).length} selected</span>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 rounded-md border p-4">
                                    <AlertCircle className="h-4 w-4 text-amber-500" />
                                    <p className="text-xs text-muted-foreground">Est. monthly cost: $45.00 based on model and tools.</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        {currentStep < steps.length - 1 ? (
                            <Button onClick={handleNext}>
                                Next <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button onClick={handleCreate}>
                                Create Agent
                            </Button>
                        )}
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}

import { AlertCircle } from "lucide-react"
