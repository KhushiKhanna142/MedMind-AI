# API Routes Documentation

This document describes all the API routes implemented in the application and how they integrate with external platform APIs.

## Overview

The application includes a complete REST API that:
- ✅ Stores all data in MongoDB
- ✅ Calls external platform APIs (configured via `.env`)
- ✅ Requires Clerk authentication
- ✅ Follows RESTful conventions

## Environment Variables

Add these to your `.env.local`:

```bash
BACKEND_API_URL=https://your-backend-api.com/api
BACKEND_API_KEY=your_api_key_here
```

## API Endpoints

### Agents API

#### `GET /api/agents`
List all agents for the current user

**Response:**
```json
{
  "agents": [
    {
      "_id": "...",
      "name": "CardioBot",
      "description": "...",
      "status": "deployed",
      "pipelineStep": 4,
      "createdAt": "..."
    }
  ]
}
```

#### `POST /api/agents`
Create a new agent

**Request:**
```json
{
  "name": "CardioBot",
  "description": "Cardiology assistant",
  "modelId": "gpt-4o",
  "targetUser": "clinicians",
  "capabilities": {
    "rag": true,
    "drugChecker": false
  }
}
```

**Response:**
```json
{
  "agent": {
    "_id": "...",
    "name": "CardioBot",
    "status": "training",
    "apiEndpoint": "..."
  }
}
```

**External API Call:**
```
POST ${BACKEND_API_URL}/agents
```

#### `GET /api/agents/[id]`
Get a single agent

#### `PATCH /api/agents/[id]`
Update an agent

**Request:**
```json
{
  "name": "Updated Name",
  "status": "deployed",
  "logs": ["New log entry"]
}
```

#### `DELETE /api/agents/[id]`
Delete an agent

**External API Call:**
```
DELETE ${BACKEND_API_URL}/agents/[id]
```

---

### Chat API

#### `POST /api/agents/[id]/chat`
Send a message to an agent

**Request:**
```json
{
  "message": "What are the symptoms of diabetes?"
}
```

**Response:**
```json
{
  "message": {
    "_id": "...",
    "role": "assistant",
    "content": "Common symptoms include...",
    "createdAt": "..."
  }
}
```

**External API Call:**
```
POST ${BACKEND_API_URL}/agents/[id]/chat
```

#### `GET /api/agents/[id]/chat`
Get chat history for an agent

**Response:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "...",
      "createdAt": "..."
    },
    {
      "role": "assistant",
      "content": "...",
      "createdAt": "..."
    }
  ]
}
```

---

### Training API

#### `GET /api/training`
List all training jobs

**Response:**
```json
{
  "jobs": [
    {
      "_id": "...",
      "dataset": "mimic-iv",
      "model": "llama-3",
      "status": "completed",
      "progress": 100
    }
  ]
}
```

#### `POST /api/training`
Start a new training job

**Request:**
```json
{
  "dataset": "mimic-iv",
  "model": "llama-3",
  "hyperparams": {
    "epochs": 10,
    "batchSize": 32
  }
}
```

**Response:**
```json
{
  "job": {
    "_id": "...",
    "status": "queued",
    "progress": 0,
    "logs": ["Training job queued"]
  }
}
```

**External API Call:**
```
POST ${BACKEND_API_URL}/training
```

#### `GET /api/training/[id]`
Get training job status

**Response:**
```json
{
  "job": {
    "status": "running",
    "progress": 45,
    "logs": [...]
  }
}
```

**External API Call:**
```
GET ${BACKEND_API_URL}/training/[id]
```

---

### Test API

#### `POST /api/test`
Run a test against an agent endpoint

**Request:**
```json
{
  "agentId": "...",
  "url": "https://api.example.com/predict",
  "method": "POST",
  "headers": {},
  "requestBody": {
    "query": "test"
  }
}
```

**Response:**
```json
{
  "result": {
    "passed": true,
    "status": 200,
    "response": {...},
    "latency": 234
  }
}
```

**External API Call:**
```
POST ${BACKEND_API_URL}/test
```

#### `GET /api/test`
Get test history

---

### File Upload API

#### `POST /api/upload`
Upload a file (PDF or CSV)

#### `GET /api/files/[id]`
Retrieve an uploaded file

---

## External Platform Integration

The frontend acts as a **proxy** to your backend platform:

```
User -> Frontend API -> Backend Platform API -> Database/ML Service
     <-             <-                        <-
```

### How It Works

1. **User makes request** to frontend API (e.g., `/api/agents`)
2. **Frontend API validates** and saves to MongoDB
3. **Frontend calls backend platform** API with the same data
4. **Backend platform** processes the request and returns data
5. **Frontend updates** MongoDB with platform response
6. **Frontend returns** combined data to user

### Benefits

- ✅ All data stored in your MongoDB
- ✅ Clean separation of concerns
- ✅ Works even if backend platform is down (graceful degradation)
- ✅ Single source of truth for user data
- ✅ Easy to switch backend platforms

## Error Handling

All APIs include error handling:

- `401`: Not authenticated
- `403`: Not authorized (doesn't own resource)
- `404`: Resource not found
- `500`: Server error

## Security

- ✅ All routes require Clerk authentication
- ✅ Users can only access their own data
- ✅ External API key stored in environment variables
- ✅ Input validation on all endpoints

## Usage Example

```typescript
// Create an agent
const response = await fetch('/api/agents', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'CardioBot',
    modelId: 'gpt-4o',
    capabilities: { rag: true }
  })
});

const { agent } = await response.json();

// Chat with the agent
const chatResponse = await fetch(`/api/agents/${agent._id}/chat`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'What is hypertension?'
  })
});

const { message } = await chatResponse.json();
console.log(message.content);
```
