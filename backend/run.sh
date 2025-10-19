#!/bin/bash

# Activate virtual environment
source venv/bin/activate

# Start the server
uvicorn main:app --reload --port 8000
