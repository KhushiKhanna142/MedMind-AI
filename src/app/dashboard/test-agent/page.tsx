"use client"

import { useState } from "react"
import { Play, Download, Plus, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface TestResult {
    _id: string
    url: string
    method: string
    status: number
    response: any
    passed: boolean
    latency: number
}

export default function TestAgentPage() {
    const [method, setMethod] = useState("POST")
    const [url, setUrl] = useState("https://api.medimind.ai/v1/agents/chat")
    const [headers, setHeaders] = useState([{ key: "Authorization", value: "Bearer sk-..." }])
    const [body, setBody] = useState('{\n  "message": "Patient presents with chest pain..."\n}')
    const [results, setResults] = useState<TestResult[]>([])
    const [loading, setLoading] = useState(false)

    const handleRunTest = async () => {
        setLoading(true)
        try {
            const response = await fetch('/api/test', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url,
                    method,
                    headers: Object.fromEntries(headers.map(h => [h.key, h.value])),
                    requestBody: body ? JSON.parse(body) : null,
                }),
            })

            const data = await response.json()
            setResults([data.result, ...results])
        } catch (error) {
            console.error('Test error:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Test Agent API</h1>
                <p className="text-muted-foreground">Validate your agent&apos;s endpoints with HTTP requests.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Request Configuration</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Select value={method} onValueChange={setMethod}>
                                    <SelectTrigger className="w-[100px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="GET">GET</SelectItem>
                                        <SelectItem value="POST">POST</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Enter request URL" />
                                <Button onClick={handleRunTest} disabled={loading}>
                                    <Play className="mr-2 h-4 w-4" /> Run
                                </Button>
                            </div>

                            <div className="space-y-2">
                                <Label>Headers</Label>
                                {headers.map((header, i) => (
                                    <div key={i} className="flex gap-2">
                                        <Input value={header.key} onChange={(e) => {
                                            const newHeaders = [...headers]
                                            newHeaders[i].key = e.target.value
                                            setHeaders(newHeaders)
                                        }} placeholder="Key" />
                                        <Input value={header.value} onChange={(e) => {
                                            const newHeaders = [...headers]
                                            newHeaders[i].value = e.target.value
                                            setHeaders(newHeaders)
                                        }} placeholder="Value" />
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-2">
                                <Label>Body (JSON)</Label>
                                <textarea
                                    className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-mono"
                                    value={body}
                                    onChange={(e) => setBody(e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Results</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b bg-muted/50">
                                            <th className="p-4 text-left font-medium">Status</th>
                                            <th className="p-4 text-left font-medium">Method</th>
                                            <th className="p-4 text-left font-medium">Latency</th>
                                            <th className="p-4 text-left font-medium">Response</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {results.map((result) => (
                                            <tr key={result._id} className="border-b last:border-0">
                                                <td className="p-4">
                                                    <Badge variant={result.passed ? "default" : "destructive"}>
                                                        {result.status}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 font-mono">{result.method}</td>
                                                <td className="p-4">{result.latency}ms</td>
                                                <td className="p-4 max-w-[200px] truncate font-mono text-xs">
                                                    {JSON.stringify(result.response)}
                                                </td>
                                            </tr>
                                        ))}
                                        {results.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="p-4 text-center text-muted-foreground">
                                                    No tests run yet.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Success Rate</span>
                                <span className="text-2xl font-bold">
                                    {results.length > 0
                                        ? Math.round((results.filter(r => r.passed).length / results.length) * 100)
                                        : 0}%
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Avg Latency</span>
                                <span className="text-2xl font-bold">
                                    {results.length > 0
                                        ? Math.round(results.reduce((acc, r) => acc + r.latency, 0) / results.length)
                                        : 0}ms
                                </span>
                            </div>
                            <Button variant="outline" className="w-full">
                                <Download className="mr-2 h-4 w-4" /> Export CSV
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
