import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/mongodb';
import { File } from '@/models';

export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        // Validate file type
        const allowedTypes = ['application/pdf', 'text/csv', 'application/vnd.ms-excel'];
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json({ error: 'Only PDF and CSV files are allowed' }, { status: 400 });
        }

        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            return NextResponse.json({ error: 'File size must be less than 10MB' }, { status: 400 });
        }

        // Convert file to base64
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const base64Data = buffer.toString('base64');

        // Connect to database
        await connectDB();

        // Save file metadata and base64 to MongoDB
        const fileDoc = await File.create({
            userId,
            filename: `${Date.now()}_${file.name}`,
            originalName: file.name,
            type: file.type,
            size: file.size,
            base64Data,
        });

        // Generate URL for file retrieval
        const fileUrl = `/api/files/${fileDoc._id}`;

        return NextResponse.json({
            success: true,
            id: fileDoc._id,
            filename: file.name,
            url: fileUrl,
            size: file.size,
            type: file.type,
        });

    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }
}
