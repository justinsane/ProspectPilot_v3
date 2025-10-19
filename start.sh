#!/bin/bash

# RIA Lead Scorer - Startup Script
# This script sets up and starts both backend and frontend servers

set -e  # Exit on any error

echo "🚀 Starting RIA Lead Scorer..."

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if virtual environment exists
venv_exists() {
    [ -d "backend/venv" ] && [ -f "backend/venv/bin/activate" ]
}

# Function to check if node_modules exists
node_modules_exists() {
    [ -d "frontend/node_modules" ]
}

# Navigate to project root
cd "$(dirname "$0")"

echo "📁 Working directory: $(pwd)"

# Backend Setup
echo "🐍 Setting up backend..."

# Check if virtual environment exists
if venv_exists; then
    echo "✅ Virtual environment already exists"
else
    echo "📦 Creating virtual environment..."
    cd backend
    
    # Create virtual environment with Python 3.11 or 3.12
    if command_exists python3.12; then
        python3.12 -m venv venv
    elif command_exists python3.11; then
        python3.11 -m venv venv
    else
        echo "⚠️  Python 3.11 or 3.12 not found. Using system Python 3..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    source venv/bin/activate
    
    # Upgrade pip
    pip install --upgrade pip
    
    # Install dependencies
    pip install -r requirements.txt
    
    echo "✅ Backend virtual environment created and dependencies installed"
    cd ..
fi

# Frontend Setup
echo "⚛️  Setting up frontend..."

if node_modules_exists; then
    echo "✅ Node modules already exist"
else
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    echo "✅ Frontend dependencies installed"
    cd ..
fi

# Start servers
echo "🚀 Starting servers..."

# Start backend in background
echo "🐍 Starting backend server on http://localhost:8000..."
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 2

# Start frontend
echo "⚛️  Starting frontend server on http://localhost:5173..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "🎉 Both servers are starting up!"
echo "📊 Backend API: http://localhost:8000"
echo "📊 API Docs: http://localhost:8000/docs"
echo "🌐 Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    echo "✅ Servers stopped"
    exit 0
}

# Set up signal handlers for cleanup
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
