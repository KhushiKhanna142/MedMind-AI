"use client"

import { useState, useRef, useEffect } from "react"
import { useParams } from "next/navigation"
import { Send, Bot, User, ArrowLeft, Settings, Copy, RotateCcw } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Agent {
    _id: string
    name: string
    description: string
    status: "training" | "testing" | "certified" | "deployed"
}

interface ChatMessage {
    _id?: string
    role: "user" | "assistant"
    content: string
    createdAt?: string
    toolsUsed?: string[]
}

export default function ChatPage() {
    const params = useParams()
    const agentId = params.agentId as string
    const [agent, setAgent] = useState<Agent | null>(null)
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const fetchAgent = async () => {
            try {
                const response = await fetch(`/api/agents/${agentId}`)
                const data = await response.json()
                if (data.agent) setAgent(data.agent)
            } catch (error) {
                console.error('Failed to fetch agent:', error)
            }
        }

        const fetchChatHistory = async () => {
            try {
                const response = await fetch(`/api/agents/${agentId}/chat`)
                const data = await response.json()
                if (data.messages) setMessages(data.messages)
            } catch (error) {
                console.error('Failed to fetch chat history:', error)
            }
        }

        fetchAgent()
        fetchChatHistory()
    }, [agentId])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const handleSend = async () => {
        if (!input.trim() || loading) return

        const userMsg: ChatMessage = {
            role: "user",
            content: input,
        }
        setMessages((prev) => [...prev, userMsg])
        const userInput = input
        setInput("")
        setLoading(true)

        try {
            const response = await fetch(`/api/agents/${agentId}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userInput }),
            })

            const data = await response.json()
            if (data.message) {
                setMessages((prev) => [...prev, data.message])
            }
        } catch (error) {
            console.error('Chat error:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col h-screen bg-background">
            <header className="flex h-14 items-center justify-between border-b px-4 lg:px-6 bg-card">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/create-agent">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/placeholder-avatar.jpg" />
                            <AvatarFallback><Bot className="h-4 w-4" /></AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="text-sm font-semibold">{agent?.name || "Loading..."}</h1>
                            <p className="text-xs text-muted-foreground">
                                {agent?.status === "deployed" ? <span className="text-green-500">● Online</span> : "Offline"}
                            </p>
                        </div>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                </Button>
            </header>

            <main className="flex-1 overflow-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                        <Bot className="h-12 w-12 mb-4 opacity-50" />
                        <p>Start a conversation with {agent?.name || "your agent"}.</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={msg._id || `temp-${index}`}
                        className={cn(
                            "flex w-full gap-2 max-w-3xl mx-auto",
                            msg.role === "user" ? "justify-end" : "justify-start"
                        )}
                    >
                        {msg.role === "assistant" && (
                            <Avatar className="h-8 w-8 mt-1">
                                <AvatarFallback><Bot className="h-4 w-4" /></AvatarFallback>
                            </Avatar>
                        )}
                        <div
                            className={cn(
                                "rounded-lg px-4 py-2 max-w-[80%]",
                                msg.role === "user"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted"
                            )}
                        >
                            <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            {msg.toolsUsed && (
                                <div className="mt-2 flex gap-1">
                                    {msg.toolsUsed.map(tool => (
                                        <Badge key={tool} variant="outline" className="text-[10px] h-5 px-1 bg-background/50">{tool}</Badge>
                                    ))}
                                </div>
                            )}
                        </div>
                        {msg.role === "user" && (
                            <Avatar className="h-8 w-8 mt-1">
                                <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </main>

            <div className="p-4 border-t bg-card">
                <div className="max-w-3xl mx-auto flex gap-2">
                    <Input
                        placeholder="Type your message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        disabled={loading}
                    />
                    <Button onClick={handleSend} disabled={loading || !input.trim()}>
                        {loading ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
