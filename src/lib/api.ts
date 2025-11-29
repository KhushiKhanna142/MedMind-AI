export interface Job {
    id: string
    status: "queued" | "running" | "completed" | "failed"
    progress: number
    logs: string[]
    dataset: string
    model: string
    createdAt: string
}

const mockJobs: Job[] = []

export async function uploadFile(file: File): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return `gs://medimind-uploads/${file.name}`
}

export async function startTraining(data: {
    dataset: string
    model: string
    hyperparams: { epochs: string; batchSize: string }
}): Promise<Job> {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const job: Job = {
        id: Math.random().toString(36).substring(7),
        status: "queued",
        progress: 0,
        logs: ["Job queued..."],
        dataset: data.dataset,
        model: data.model,
        createdAt: new Date().toISOString(),
    }
    mockJobs.push(job)

    // Simulate progress
    setTimeout(() => updateJobProgress(job.id), 2000)

    return job
}

function updateJobProgress(jobId: string) {
    const job = mockJobs.find((j) => j.id === jobId)
    if (!job) return

    job.status = "running"
    job.logs.push("Starting training environment...")

    let progress = 0
    const interval = setInterval(() => {
        progress += 10
        job.progress = progress
        job.logs.push(`Training epoch ${progress / 10}... loss: ${(Math.random() * 0.5).toFixed(4)}`)

        if (progress >= 100) {
            clearInterval(interval)
            job.status = "completed"
            job.logs.push("Training completed successfully.")
            job.logs.push("Model saved to gs://medimind-models/" + job.id)
        }
    }, 1000)
}

export async function getJob(jobId: string): Promise<Job | undefined> {
    // In a real app, this would fetch from backend. 
    // Since we are using in-memory mockJobs which resets on reload, 
    // we might need to persist to localStorage or just return a mock if not found for demo.
    const job = mockJobs.find((j) => j.id === jobId)
    return job
}

export async function getJobs(): Promise<Job[]> {
    return mockJobs
}

export interface Agent {
    id: string
    name: string
    description: string
    status: "training" | "testing" | "certified" | "deployed"
    pipelineStep: number // 0-4
    logs: string[]
}

const mockAgents: Agent[] = []

export async function createAgent(data: { name: string; description: string }): Promise<Agent> {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const agent: Agent = {
        id: Math.random().toString(36).substring(7),
        name: data.name,
        description: data.description,
        status: "training",
        pipelineStep: 0,
        logs: ["Agent creation started..."],
    }
    mockAgents.push(agent)

    // Simulate pipeline
    simulateAgentPipeline(agent.id)

    return agent
}

function simulateAgentPipeline(agentId: string) {
    const agent = mockAgents.find((a) => a.id === agentId)
    if (!agent) return

    let step = 0
    const interval = setInterval(() => {
        step++
        agent.pipelineStep = step

        if (step === 1) {
            agent.logs.push("Training agent model...")
            agent.status = "training"
        } else if (step === 2) {
            agent.logs.push("Running simulations...")
            agent.status = "testing"
        } else if (step === 3) {
            agent.logs.push("Verifying safety rules...")
        } else if (step === 4) {
            agent.logs.push("Agent certified and deployed.")
            agent.status = "deployed"
            clearInterval(interval)
        }
    }, 3000)
}

export interface TestResult {
    id: string
    url: string
    method: string
    status: number
    response: unknown
    passed: boolean
    latency: number
}

export async function runTest(data: { url: string; method: string }): Promise<TestResult> {
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const isSuccess = Math.random() > 0.2

    return {
        id: Math.random().toString(36).substring(7),
        url: data.url,
        method: data.method,
        status: isSuccess ? 200 : 500,
        response: isSuccess ? { answer: "The patient shows signs of..." } : { error: "Internal Server Error" },
        passed: isSuccess,
        latency: Math.floor(Math.random() * 500) + 100,
    }
}

export interface ChatMessage {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: string
    toolsUsed?: string[]
}

export async function sendMessage(agentId: string, message: string): Promise<ReadableStream<Uint8Array>> {
    const encoder = new TextEncoder()
    const responseText = "Based on the symptoms described, I recommend checking the patient's blood pressure and running a basic metabolic panel. The differential diagnosis includes..."

    const stream = new ReadableStream({
        async start(controller) {
            const tokens = responseText.split(" ")
            for (const token of tokens) {
                controller.enqueue(encoder.encode(token + " "))
                await new Promise((resolve) => setTimeout(resolve, 100))
            }
            controller.close()
        }
    })

    return stream
}

export async function getAgent(agentId: string): Promise<Agent | undefined> {
    const agent = mockAgents.find((a) => a.id === agentId)
    return agent
}
