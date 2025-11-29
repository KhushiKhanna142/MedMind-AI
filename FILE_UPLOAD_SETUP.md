# File Upload with Base64 Storage

The file upload system now stores files as **base64 strings in MongoDB**, making it fully compatible with Vercel and other serverless platforms.

## How It Works

### Upload Process
1. User selects files (PDF or CSV)
2. Files are converted to base64 encoding
3. Base64 data + metadata saved to MongoDB
4. API returns a file ID and retrieval URL

### File Retrieval
1. Files accessed via `/api/files/{fileId}`
2. API converts base64 back to binary
3. Returns file with proper headers

## Advantages

✅ **Vercel Compatible**: No filesystem required  
✅ **Simple**: Everything in MongoDB  
✅ **Portable**: Works on any serverless platform  
✅ **Secure**: User authentication required  
✅ **Private**: Files only accessible by owner  

## Limitations

⚠️ **File Size**: MongoDB documents limited to 16MB  
⚠️ **Performance**: Not ideal for very large files  
⚠️ **Storage Cost**: Base64 encoding adds ~33% size overhead  

## File Size Consideration

- Current limit: 10MB per file
- After base64 encoding: ~13.3MB in database
- Well within MongoDB's 16MB document limit

## API Endpoints

### Upload File
```
POST /api/upload
Content-Type: multipart/form-data

Response:
{
  "success": true,
  "id": "65abc123...",
  "filename": "document.pdf",
  "url": "/api/files/65abc123...",
  "size": 1234567,
  "type": "application/pdf"
}
```

### Retrieve File
```
GET /api/files/{fileId}

Response:
Binary file data with headers:
- Content-Type: application/pdf
- Content-Disposition: inline; filename="document.pdf"
```

## Security

- ✅ Clerk authentication required for upload
- ✅ Clerk authentication required for retrieval
- ✅ Users can only access their own files
- ✅ File type validation (PDF, CSV only)
- ✅ File size validation (max 10MB)

## Database Storage

Files are stored in MongoDB with this structure:

```typescript
{
  userId: string,        // Clerk user ID
  filename: string,      // Unique filename
  originalName: string,  // Original uploaded name
  type: string,         // MIME type
  size: number,         // File size in bytes
  base64Data: string,   // Base64 encoded file
  agentId: ObjectId,    // Optional: linked agent
  createdAt: Date
}
```

## Deployment Notes

### For Vercel:
1. ✅ Works out of the box
2. ✅ No configuration needed
3. ✅ Add MongoDB connection string to environment

### For Other Platforms:
1. ✅ Works on any serverless platform
2. ✅ Just need MongoDB connection
3. ✅ No special filesystem access required

## Upgrading to Cloud Storage (Optional)

If you need to handle larger files (>10MB) or want better performance, consider:

1. **Vercel Blob**: Best for Vercel deployments
2. **Cloudflare R2**: Best free tier, S3-compatible
3. **AWS S3**: Industry standard, highly scalable

For now, the base64 solution is perfect for most use cases!
