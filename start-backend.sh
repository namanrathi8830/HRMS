#!/bin/bash

echo "🔄 Stopping any existing backend processes..."

# Kill any processes using port 5001
lsof -ti:5001 | xargs kill -9 2>/dev/null || true

# Kill any nodemon or tsx processes
pkill -f "nodemon" 2>/dev/null || true
pkill -f "tsx src/index.ts" 2>/dev/null || true

echo "✅ Cleared port 5001"

# Wait a moment for processes to fully stop
sleep 2

echo "🚀 Starting backend server..."

# Navigate to backend directory and start
cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/backend
npm run dev
