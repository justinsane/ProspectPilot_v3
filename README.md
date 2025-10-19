# RIA Lead Scorer MVP

A FastAPI + React web application that scores Registered Investment Advisors (RIAs) as sales leads by analyzing their 13-F holdings and ADV Part 2A brochures using Perplexity API with SEC search mode.

## Quick Start

### One-Command Setup (Recommended)
```bash
./start.sh
```
This will automatically:
- Set up the Python virtual environment (if needed)
- Install backend dependencies
- Install frontend dependencies  
- Start both servers concurrently

### Manual Setup
If you prefer to set up each service manually:

#### Backend Setup
```bash
cd backend
./setup.sh
./run.sh
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Features

- **RIA Analysis**: Enter RIA name with optional location
- **Dual Analysis**: Combines 13-F holdings and ADV Part 2A brochure analysis
- **SEC Search Mode**: Uses Perplexity API with `search_mode: "sec"` for accurate regulatory data
- **Structured Results**: Tabbed interface showing combined, holdings, ADV, and raw analysis
- **Modern UI**: React + TypeScript + Tailwind CSS v4

## API Endpoints

- `POST /api/score-ria`: Analyze an RIA
  - Body: `{ "name": "string", "city": "string?", "state": "string?" }`

## Development

- Backend runs on `http://localhost:8000`
- Frontend runs on `http://localhost:5173`
- API documentation available at `http://localhost:8000/docs`
