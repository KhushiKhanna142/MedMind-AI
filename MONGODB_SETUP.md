# MongoDB Setup

I've set up MongoDB for your Next.js application. Here's what was configured:

## Files Created

1. **`src/lib/mongodb.ts`** - Database connection utility with caching
2. **`src/models/index.ts`** - Mongoose models for:
   - User
   - TrainingJob  
   - Agent
   - TestResult
   - ChatMessage

## Environment Setup

Add your MongoDB connection string to `.env.local`:

```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medimind?retryWrites=true&w=majority
```

Replace:
- `username` - Your MongoDB username
- `password` - Your MongoDB password
- `cluster` - Your MongoDB Atlas cluster name

## Usage Example

```typescript
import connectDB from '@/lib/mongodb';
import { User, TrainingJob, Agent } from '@/models';

// In your API route
export async function GET(req: Request) {
  await connectDB();
  
  // Now you can use models
  const users = await User.find({});
  
  return Response.json(users);
}
```

## Next Steps

1. Get a MongoDB connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Add it to your `.env.local` file
3. Create API routes in `src/app/api/` to interact with the database
4. Replace the mock API functions in `src/lib/api.ts` with real database operations

## Models Overview

- **User**: Stores user information linked to Clerk auth
- **TrainingJob**: Tracks model training jobs
- **Agent**: Medical AI agents created by users
- **TestResult**: API testing results
- **ChatMessage**: Chat history for agents
