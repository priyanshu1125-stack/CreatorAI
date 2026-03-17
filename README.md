# CreatorAI - Social Media Content Automation Tool

CreatorAI is a production-ready web application that helps creators automatically generate social media content (posts, captions, hashtags, and images) using AI, and schedule those posts using a content calendar.

It features a modular Express backend built around Agentic UI patterns, and a sleek, fast React Vite frontend styled with TailwindCSS.

## Project Structure

This is a monorepo containing two main directories:
- `/frontend`: React + Vite + Tailwind application
- `/backend`: Node.js Express application utilizing OpenAI & Firebase Admin

## Agentic Workflow Architecture

The AI processing on the backend is broken up into modular agents:
1. **Content Agent**: Analyzes topic, platform, and tone to generate the core text content.
2. **Hashtag Agent**: Analyzes the generated text to find trending hashtags.
3. **Image Prompt Agent**: Converts the abstract post idea into a concrete visual prompt.
4. **Image Generation Agent**: Takes the prompt to DALL-E 3.
5. **Scheduler Agent**: Node Cron job that periodically verifies and publishes scheduled outputs.

## Setup Instructions

### Backend Setup

1. Navigation
   ```bash
   cd backend
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Configuration (`.env`)
   Create a `.env` file in the `backend/` directory:
   ```env
   PORT=3001
   OPENAI_API_KEY=your_openai_api_key
   FIREBASE_SERVICE_ACCOUNT_PATH=./path/to/firebase-adminsdk.json
   ```
   *Note: If these env variables are not provided, the backend falls back to a **Mock Mode** using in-memory databases and hardcoded AI responses.*

4. Run Server
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigation
   ```bash
   cd frontend
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Configuration (`.env`)
   Create a `.env` file in the `frontend/` directory if you want to connect to a real Firebase client block, else mock works out of the box.
   ```env
   VITE_API_URL=http://localhost:3001/api
   ```
4. Run Development Server
   ```bash
   npm run dev
   ```

## Design Aesthetics
The frontend uses a custom color scheme designed for SaaS platforms, emphasizing dark mode:
- `background`: #0a0a0a
- `surface`: #171717
- `primary`: #3b82f6
- `secondary`: #8b5cf6
- `accent`: #10b981
