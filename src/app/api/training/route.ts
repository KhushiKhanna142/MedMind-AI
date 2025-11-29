import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { TrainingJob } from '@/models';

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const BACKEND_API_KEY = process.env.BACKEND_API_KEY;

// GET all training jobs
export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const jobs = await TrainingJob.find({ userId }).sort({ createdAt: -1 });

        return NextResponse.json({ jobs });

    } catch (error) {
        console.error('Get training jobs error:', error);
        return NextResponse.json({ error: 'Failed to fetch training jobs' }, { status: 500 });
    }
}

// POST start training job
export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { dataset, model, hyperparams } = body;

        if (!dataset || !model) {
            return NextResponse.json({ error: 'Dataset and model are required' }, { status: 400 });
        }

        await connectDB();

        // Create training job in database
        const job = await TrainingJob.create({
            userId,
            dataset,
            model,
            hyperparams: {
                epochs: hyperparams?.epochs || 10,
                batchSize: hyperparams?.batchSize || 32,
            },
            status: 'queued',
            progress: 0,
            logs: ['Training job queued'],
        });

        // Call external platform API to start training
        if (BACKEND_API_URL) {
            try {
                const response = await fetch(`${BACKEND_API_URL}/training`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${BACKEND_API_KEY}`,
                    },
                    body: JSON.stringify({
                        jobId: job._id.toString(),
                        dataset,
                        model,
                        hyperparams: job.hyperparams,
                    }),
                });

                if (response.ok) {
                    const data = await response.json();
                    job.artifacts = {
                        gcsPath: data.gcsPath,
                        hfRepo: data.hfRepo,
                    };
                    await job.save();
                }
            } catch (apiError) {
                console.error('External training API error:', apiError);
            }
        }

        return NextResponse.json({ job });

    } catch (error) {
        console.error('Start training error:', error);
        return NextResponse.json({ error: 'Failed to start training' }, { status: 500 });
    }
}
