#!/bin/bash

echo "🚀 Starting CoreShift HRMS - Simple Mode"
echo "========================================"

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  Port $1 is already in use. Stopping existing process..."
        lsof -ti:$1 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
}

# Check and clear ports
check_port 5001
check_port 3002

echo "✅ Ports cleared"

# Start Backend
echo "🔧 Starting Backend..."
cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/backend
npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 5

# Start Frontend
echo "🎨 Starting Frontend..."
cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/frontend
NEXT_TELEMETRY_DISABLED=1 npx next dev --port 3002 &
FRONTEND_PID=$!

echo ""
echo "🎉 Services Started Successfully!"
echo "================================="
echo "📊 Backend:  http://localhost:5001"
echo "🎨 Frontend: http://localhost:3002"
echo ""
echo "🔑 Login Credentials:"
echo "   HR:       e@company.com / 12345678"
echo "   Manager:  b@company.com / 12345678"
echo "   Employee: c@company.com / 12345678"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
wait
