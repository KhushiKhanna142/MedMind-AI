import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { File } from '@/models';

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

        // Find file by ID
        const file = await File.findById(params.id);

        if (!file) {
            return NextResponse.json({ error: 'File not found' }, { status: 404 });
        }

        // Security check: ensure user owns the file
        if (file.userId !== userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        // Convert base64 back to buffer
        const buffer = Buffer.from(file.base64Data, 'base64');

        // Return file with appropriate headers
        return new NextResponse(buffer, {
            headers: {
                'Content-Type': file.type || 'application/octet-stream',
                'Content-Disposition': `inline; filename="${file.originalName}"`,
                'Content-Length': buffer.length.toString(),
            },
        });

    } catch (error) {
        console.error('File retrieval error:', error);
        return NextResponse.json({ error: 'Failed to retrieve file' }, { status: 500 });
    }
}
