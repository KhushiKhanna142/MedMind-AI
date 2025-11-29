import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { TrainingJob } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// GET training job status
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

        const job = await TrainingJob.findById(params.id);

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        if (job.userId !== userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        // Optionally fetch latest status from external platform
        if (BACKEND_API_URL && job.status !== 'completed' && job.status !== 'failed') {
            try {
                const response = await fetch(`${BACKEND_API_URL}/training/${params.id}`, {
                    headers: {
                        'Authorization': `Bearer ${BACKEND_API_KEY}`,
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    // Update job with latest status
                    job.status = data.status;
                    job.progress = data.progress;
                    if (data.logs) {
                        job.logs.push(...data.logs);
                    }
                    await job.save();
                }
            } catch (apiError) {
                console.error('External training status API error:', apiError);
            }
        }

        return NextResponse.json({ job });

    } catch (error) {
        console.error('Get training job error:', error);
        return NextResponse.json({ error: 'Failed to fetch training job' }, { status: 500 });
    }
}
