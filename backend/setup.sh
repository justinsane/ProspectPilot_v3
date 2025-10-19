#!/bin/bash

# Create virtual environment with Python 3.11 or 3.12
if command -v python3.12 &> /dev/null; then
    python3.12 -m venv venv
elif command -v python3.11 &> /dev/null; then
    python3.11 -m venv venv
else
    echo "Python 3.11 or 3.12 not found. Using system Python 3..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install dependencies
pip install -r requirements.txt

echo "Backend setup complete!"
echo "Run './run.sh' to start the server"
