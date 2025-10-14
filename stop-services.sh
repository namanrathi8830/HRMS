#!/bin/bash

echo "🛑 Stopping CoreShift HRMS Services"
echo "==================================="

# Stop backend processes
echo "🔧 Stopping Backend..."
pkill -f "tsx src/index.ts" 2>/dev/null || true
pkill -f "nodemon" 2>/dev/null || true

# Stop frontend processes
echo "🎨 Stopping Frontend..."
pkill -f "next dev" 2>/dev/null || true

# Clear ports
echo "🧹 Clearing ports..."
lsof -ti:5001 | xargs kill -9 2>/dev/null || true
lsof -ti:3002 | xargs kill -9 2>/dev/null || true

echo "✅ All services stopped"