# Medimind Frontend

A modern, production-ready frontend for the Medimind medical LLM platform. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Train AI Models**: Fine-tune base models on medical datasets
- **Create AI Agents**: Configure and deploy medical AI agents with custom capabilities
- **Test Agents**: Validate agent endpoints with HTTP testing
- **Chat Interface**: Real-time chat with deployed medical AI agents
- **File Upload**: Upload and manage knowledge base files (PDF, CSV)
- **Authentication**: Secure authentication with Clerk
- **Database**: MongoDB integration for persistent data storage
- **API Integration**: Full REST API with backend platform integration

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Authentication**: Clerk
- **Database**: MongoDB (Mongoose)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── (auth)/            # Authentication pages
│   │   ├── api/               # API routes
│   │   │   ├── agents/        # Agent CRUD operations
│   │   │   ├── training/      # Training job management
│   │   │   ├── test/          # Testing endpoints
│   │   │   ├── upload/        # File upload
│   │   │   └── files/         # File retrieval
│   │   ├── dashboard/         # Dashboard pages
│   │   │   ├── train/         # Model training
│   │   │   ├── create-agent/  # Agent creation
│   │   │   └── test-agent/    # Agent testing
│   │   └── chat/              # Chat interface
│   ├── components/            # React components
│   │   ├── ui/               # UI components
│   │   └── layout/           # Layout components
│   ├── lib/                  # Utilities
│   │   ├── mongodb.ts        # Database connection
│   │   └── utils.ts          # Helper functions
│   └── models/               # Mongoose models
├── public/                   # Static assets
└── docs/                     # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas account or local MongoDB
- Clerk account for authentication

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medimind?retryWrites=true&w=majority

# Backend Platform API (optional)
BACKEND_API_URL=https://your-backend-api.com/api
BACKEND_API_KEY=your_api_key_here
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🔗 Related Repositories

This frontend integrates with the following backend services:

### MedAgentBench
Training and benchmarking platform for medical AI agents.
- **Repository**: [https://github.com/KhushiKhanna142/-MedAgentBench.git](https://github.com/KhushiKhanna142/-MedAgentBench.git)
- **Purpose**: Model training, fine-tuning, and evaluation

### Simulation Agent API
Medical simulation and testing API for agent validation.
- **Repository**: [https://github.com/anushkamali-2005/simulation-agent-api](https://github.com/anushkamali-2005/simulation-agent-api)
- **Purpose**: Agent simulation and testing workflows

### MedAgentGym
Interactive gym environment for medical agent development.
- **Repository**: [https://github.com/KBM2795/medAgentGym](https://github.com/KBM2795/medAgentGym)
- **Purpose**: Agent training environments and scenarios

## 📚 Documentation

- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [MongoDB Setup](./MONGODB_SETUP.md) - Database configuration guide
- [File Upload Setup](./FILE_UPLOAD_SETUP.md) - File storage implementation

## 🎯 Key Features Explained

### 1. Authentication
- Powered by Clerk for secure user management
- Protected routes with middleware
- User session management

### 2. Model Training
- Select from curated medical datasets (MIMIC-IV, PubMedQA, MedDialog)
- Choose base models (Llama 3, Mistral, Gemini, GPT-4o)
- Configure hyperparameters (epochs, batch size)
- Real-time training progress tracking

### 3. Agent Creation
- 3-step wizard for agent configuration
- Multiple model selection (including Google Gemini and ChatGPT)
- File upload for knowledge base (PDF, CSV)
- Automated deployment pipeline

### 4. Testing
- HTTP request builder
- Test history and metrics
- Success rate and latency tracking

### 5. Chat Interface
- Real-time messaging with agents
- Chat history persistence
- Tool usage indicators

### 6. File Management
- Base64 encoding for Vercel compatibility
- MongoDB storage for file metadata and content
- Secure file retrieval with authentication
- Support for PDF and CSV files (max 10MB)

## 🔧 API Routes

All API routes are authenticated and REST-compliant:

- `POST /api/agents` - Create agent
- `GET /api/agents` - List agents
- `GET /api/agents/[id]` - Get agent details
- `PATCH /api/agents/[id]` - Update agent
- `DELETE /api/agents/[id]` - Delete agent
- `POST /api/agents/[id]/chat` - Send message
- `GET /api/agents/[id]/chat` - Get chat history
- `POST /api/training` - Start training job
- `GET /api/training/[id]` - Get job status
- `POST /api/test` - Run test
- `POST /api/upload` - Upload file
- `GET /api/files/[id]` - Retrieve file

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git push origin main
```

2. **Import to Vercel**
- Go to [Vercel Dashboard](https://vercel.com)
- Import your repository
- Add environment variables
- Deploy

3. **Configure MongoDB**
- Ensure MongoDB connection string is added to Vercel environment variables
- Whitelist Vercel IP addresses in MongoDB Atlas

### Other Platforms

The application is compatible with any Node.js hosting platform that supports:
- Next.js 14
- MongoDB connections
- Environment variables

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint with Next.js config
- Prettier for code formatting (recommended)

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB URI format
- Check IP whitelist in MongoDB Atlas
- Ensure network connectivity

### Clerk Authentication Issues
- Verify API keys in `.env.local`
- Check Clerk dashboard for domain settings
- Ensure middleware is properly configured

### File Upload Issues
- Confirm files are under 10MB
- Check file type (PDF or CSV only)
- Verify MongoDB document size limits (16MB max)

## 📄 License

This project is part of the Medimind platform.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For issues and questions:
- Open a GitHub issue
- Check existing documentation
- Review API documentation

---

**Built with ❤️ for the medical AI community**
