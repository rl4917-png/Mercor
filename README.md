# AI Talent Marketplace

A platform connecting AI labs with domain experts for model evaluation, data labeling, and AI training projects.

## Overview

**Clients:** OpenAI-type labs, AI startups, teams building AI agents

**Supply:** Domain experts – engineers, lawyers, bankers, doctors, analysts, etc.

**Platform Features:**
- Browse and apply to AI projects
- Expert screening and evaluation
- Project management for AI labs
- Expert ranking and review systems

## Tech Stack

**Frontend:**
- React with TypeScript
- Tailwind CSS
- React Router

**Backend:**
- Node.js with Express
- TypeScript
- Prisma ORM
- PostgreSQL

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your database credentials
```

3. Set up the database:
```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

4. Start the development servers:
```bash
npm run dev
```

The frontend will run on http://localhost:5173
The backend will run on http://localhost:3000

## Project Structure

```
ai-talent-marketplace/
├── frontend/          # React frontend application
├── backend/           # Express backend API
└── package.json       # Root package configuration
```
