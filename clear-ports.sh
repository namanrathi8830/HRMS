#!/bin/bash

echo "🧹 Clearing ports 5001 and 3002..."

# Kill processes on port 5001
lsof -ti:5001 | xargs kill -9 2>/dev/null || true

# Kill processes on port 3002  
lsof -ti:3002 | xargs kill -9 2>/dev/null || true

# Kill any related processes
pkill -f "tsx src/index.ts" 2>/dev/null || true
pkill -f "nodemon" 2>/dev/null || true
pkill -f "next dev" 2>/dev/null || true

echo "✅ Ports cleared successfully"
