import mongoose, { Schema, model, models } from 'mongoose';

// User Model
const UserSchema = new Schema({
    clerkId: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    name: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export const User = models.User || model('User', UserSchema);

// Training Job Model
const TrainingJobSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['queued', 'running', 'completed', 'failed'],
        default: 'queued',
    },
    dataset: String,
    model: String,
    hyperparams: {
        epochs: Number,
        batchSize: Number,
    },
    progress: {
        type: Number,
        default: 0,
    },
    logs: [String],
    artifacts: {
        gcsPath: String,
        hfRepo: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    completedAt: Date,
});

export const TrainingJob = models.TrainingJob || model('TrainingJob', TrainingJobSchema);

// Agent Model
const AgentSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    description: String,
    modelId: String,
    status: {
        type: String,
        enum: ['training', 'testing', 'certified', 'deployed'],
        default: 'training',
    },
    pipelineStep: {
        type: Number,
        default: 0,
    },
    capabilities: {
        rag: Boolean,
        drugChecker: Boolean,
        ehrRead: Boolean,
        calculator: Boolean,
    },
    targetUser: String,
    chatUrl: String,
    apiEndpoint: String,
    logs: [String],
    createdAt: {
        type: Date,
        default: Date.now,
    },
    deployedAt: Date,
});

export const Agent = models.Agent || model('Agent', AgentSchema);

// Test Result Model
const TestResultSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    agentId: {
        type: Schema.Types.ObjectId,
        ref: 'Agent',
    },
    url: String,
    method: String,
    status: Number,
    response: Schema.Types.Mixed,
    passed: Boolean,
    latency: Number,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export const TestResult = models.TestResult || model('TestResult', TestResultSchema);

// Chat Message Model
const ChatMessageSchema = new Schema({
    agentId: {
        type: Schema.Types.ObjectId,
        ref: 'Agent',
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    toolsUsed: [String],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export const ChatMessage = models.ChatMessage || model('ChatMessage', ChatMessageSchema);

// File Model
const FileSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    filename: {
        type: String,
        required: true,
    },
    originalName: String,
    url: {
        type: String,
        required: true,
    },
    type: String,
    size: Number,
    base64Data: {
        type: String,
        required: true,
    },
    agentId: {
        type: Schema.Types.ObjectId,
        ref: 'Agent',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export const File = models.File || model('File', FileSchema);
