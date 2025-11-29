import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { Agent, ChatMessage } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// POST send message to agent
export async function POST(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const agent = await Agent.findById(params.id);

        if (!agent) {
            return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
        }

        if (agent.userId !== userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const body = await request.json();
        const { message } = body;

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        // Save user message to database
        await ChatMessage.create({
            agentId: agent._id,
            userId,
            role: 'user',
            content: message,
        });

        // Call external platform API for agent response
        let assistantMessage = 'I am a medical AI assistant. How can I help you today?';

        if (BACKEND_API_URL && agent.apiEndpoint) {
            try {
                const response = await fetch(`${BACKEND_API_URL}/agents/${params.id}/chat`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${BACKEND_API_KEY}`,
                    },
                    body: JSON.stringify({ message }),
                });

                if (response.ok) {
                    const data = await response.json();
                    assistantMessage = data.response || data.message;
                }
            } catch (apiError) {
                console.error('External API chat error:', apiError);
                // Use fallback message
            }
        }

        // Save assistant message to database
        const assistantMsg = await ChatMessage.create({
            agentId: agent._id,
            userId,
            role: 'assistant',
            content: assistantMessage,
        });

        return NextResponse.json({
            message: assistantMsg,
        });

    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}

// GET chat history
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const agent = await Agent.findById(params.id);

        if (!agent) {
            return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
        }

        if (agent.userId !== userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const messages = await ChatMessage.find({ agentId: agent._id })
            .sort({ createdAt: 1 })
            .limit(100);

        return NextResponse.json({ messages });

    } catch (error) {
        console.error('Get chat history error:', error);
        return NextResponse.json({ error: 'Failed to fetch chat history' }, { status: 500 });
    }
}
