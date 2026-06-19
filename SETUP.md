# EcoLink Setup Guide

## Project Overview
EcoLink is a social platform for eco-conscious communities with AI-powered features for environmental content analysis and suggestions.

## Features
- User authentication (register/login)
- Create and view eco-friendly posts
- AI-powered eco score calculation
- AI suggestions for environmental improvements
- Real-time feed with backend integration
- Responsive design with Material-UI

## Setup Instructions

### 1. Install Dependencies

#### Frontend
```bash
npm install
```

#### Backend
```bash
cd backend
npm install
```

### 2. Database Setup
Install MongoDB locally or use MongoDB Atlas:
- Local: Download and install MongoDB Community Server
- Atlas: Create a free cluster at mongodb.com/atlas

### 3. Environment Configuration
Create `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecolink
JWT_SECRET=your_jwt_secret_key_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

### 4. OpenAI API Key (Optional)
- Sign up at openai.com
- Get your API key from the dashboard
- Add it to the `.env` file
- Without API key, the app will use fallback AI features

### 5. Run the Application

#### Start Backend Server
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

#### Start Frontend Development Server
```bash
npm run dev
```
Frontend runs on http://localhost:5173

### 6. Usage
1. Open http://localhost:5173
2. Register a new account or login
3. Navigate to Create Post to add eco-friendly content
4. View AI suggestions and eco scores
5. Browse the feed to see all posts

## API Endpoints
- POST /api/auth/register - User registration
- POST /api/auth/login - User login
- GET /api/posts - Get all posts
- POST /api/posts - Create new post
- PUT /api/posts/:id/like - Like/unlike post
- POST /api/posts/:id/comment - Add comment

## AI Features
- **Eco Score**: Automatically calculated based on environmental keywords
- **AI Suggestions**: Generated using OpenAI API for eco-friendly improvements
- **Fallback Mode**: Works without OpenAI API key with basic scoring

## Technologies Used
- Frontend: React, Material-UI, React Router
- Backend: Node.js, Express, MongoDB, Mongoose
- AI: OpenAI GPT-3.5-turbo
- Authentication: JWT tokens
- Styling: Material-UI with custom themes