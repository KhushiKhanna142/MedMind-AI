import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { Agent } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// GET single agent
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

        return NextResponse.json({ agent });

    } catch (error) {
        console.error('Get agent error:', error);
        return NextResponse.json({ error: 'Failed to fetch agent' }, { status: 500 });
    }
}

// PATCH update agent
export async function PATCH(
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

        // Update allowed fields
        const allowedUpdates = ['name', 'description', 'status', 'pipelineStep'];
        allowedUpdates.forEach(field => {
            if (body[field] !== undefined) {
                agent[field] = body[field];
            }
        });

        if (body.logs) {
            agent.logs.push(...body.logs);
        }

        await agent.save();

        return NextResponse.json({ agent });

    } catch (error) {
        console.error('Update agent error:', error);
        return NextResponse.json({ error: 'Failed to update agent' }, { status: 500 });
    }
}

// DELETE agent
export async function DELETE(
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

        // Call external platform API to delete agent
        if (BACKEND_API_URL && agent.apiEndpoint) {
            try {
                await fetch(`${BACKEND_API_URL}/agents/${params.id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${BACKEND_API_KEY}`,
                    },
                });
            } catch (apiError) {
                console.error('External API delete error:', apiError);
            }
        }

        await agent.deleteOne();

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('Delete agent error:', error);
        return NextResponse.json({ error: 'Failed to delete agent' }, { status: 500 });
    }
}
