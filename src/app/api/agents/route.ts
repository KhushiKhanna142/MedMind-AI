import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { Agent } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// GET all agents for the current user
export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const agents = await Agent.find({ userId }).sort({ createdAt: -1 });

        return NextResponse.json({ agents });

    } catch (error) {
        console.error('Get agents error:', error);
        return NextResponse.json({ error: 'Failed to fetch agents' }, { status: 500 });
    }
}

// POST create a new agent
export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { name, description, modelId, targetUser, capabilities } = body;

        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }

        await connectDB();

        // Create agent in database
        const agent = await Agent.create({
            userId,
            name,
            description,
            modelId,
            targetUser,
            capabilities,
            status: 'training',
            pipelineStep: 0,
            logs: ['Agent created successfully'],
        });

        // Call external platform API to create agent
        if (BACKEND_API_URL) {
            try {
                const response = await fetch(`${BACKEND_API_URL}/agents`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${BACKEND_API_KEY}`,
                    },
                    body: JSON.stringify({
                        agentId: agent._id.toString(),
                        name,
                        description,
                        modelId,
                        capabilities,
                    }),
                });

                if (response.ok) {
                    const data = await response.json();
                    // Update agent with external platform data
                    agent.apiEndpoint = data.apiEndpoint;
                    await agent.save();
                }
            } catch (apiError) {
                console.error('External API error:', apiError);
                // Continue even if external API fails
            }
        }

        return NextResponse.json({ agent });

    } catch (error) {
        console.error('Create agent error:', error);
        return NextResponse.json({ error: 'Failed to create agent' }, { status: 500 });
    }
}
