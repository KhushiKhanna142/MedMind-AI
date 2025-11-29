import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { TestResult, Agent } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// POST run test
export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { agentId, url, method, headers, requestBody } = body;

        if (!url || !method) {
            return NextResponse.json({ error: 'URL and method are required' }, { status: 400 });
        }

        await connectDB();

        // Verify agent exists and belongs to user
        if (agentId) {
            const agent = await Agent.findById(agentId);
            if (!agent || agent.userId !== userId) {
                return NextResponse.json({ error: 'Invalid agent' }, { status: 403 });
            }
        }

        const startTime = Date.now();
        let testResult: any = {
            passed: false,
            status: 0,
            response: null,
            latency: 0,
        };

        // Call external platform API or the test endpoint
        try {
            const testUrl = BACKEND_API_URL ? `${BACKEND_API_URL}/test` : url;

            const response = await fetch(testUrl, {
                method: BACKEND_API_URL ? 'POST' : method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': BACKEND_API_KEY ? `Bearer ${BACKEND_API_KEY}` : '',
                    ...headers,
                },
                body: BACKEND_API_URL ? JSON.stringify({
                    targetUrl: url,
                    method,
                    headers,
                    body: requestBody,
                }) : (requestBody ? JSON.stringify(requestBody) : undefined),
            });

            const endTime = Date.now();
            const responseData = await response.json();

            testResult = {
                passed: response.ok,
                status: response.status,
                response: responseData,
                latency: endTime - startTime,
            };

        } catch (error: any) {
            const endTime = Date.now();
            testResult = {
                passed: false,
                status: 0,
                response: { error: error.message },
                latency: endTime - startTime,
            };
        }

        // Save test result to database
        const result = await TestResult.create({
            userId,
            agentId: agentId || null,
            url,
            method,
            ...testResult,
        });

        return NextResponse.json({ result });

    } catch (error) {
        console.error('Test execution error:', error);
        return NextResponse.json({ error: 'Failed to run test' }, { status: 500 });
    }
}

// GET test history
export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const results = await TestResult.find({ userId })
            .sort({ createdAt: -1 })
            .limit(50);

        return NextResponse.json({ results });

    } catch (error) {
        console.error('Get test history error:', error);
        return NextResponse.json({ error: 'Failed to fetch test history' }, { status: 500 });
    }
}
