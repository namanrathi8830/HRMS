#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🧹 Cleaning up old processes...${NC}"

# Kill any existing processes on ports 5001 and 3000
lsof -ti:5001 | xargs kill -9 2>/dev/null || true
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# Clean up any orphaned node processes from previous runs
pkill -f "tsx src/index.ts" 2>/dev/null || true
pkill -f "next dev" 2>/dev/null || true

echo -e "${GREEN}✅ Cleanup complete${NC}"
echo ""

# Clean frontend cache for faster subsequent loads
echo -e "${BLUE}🧹 Cleaning frontend cache...${NC}"
rm -rf frontend/.next 2>/dev/null || true
echo -e "${GREEN}✅ Frontend cache cleaned${NC}"
echo ""

# Start backend
echo -e "${BLUE}🚀 Starting Backend on port 5001...${NC}"
cd backend && npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✅ Backend started (PID: $BACKEND_PID)${NC}"
echo ""

# Wait for backend to be ready
echo -e "${YELLOW}⏳ Waiting for backend to initialize...${NC}"
sleep 3

# Start frontend with Turbo
echo -e "${BLUE}⚡ Starting Frontend with Turbo on port 3000...${NC}"
cd ../frontend && npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✅ Frontend started (PID: $FRONTEND_PID)${NC}"
echo ""

echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✨ HRMS Development Environment Ready!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${BLUE}📊 Backend:${NC}  http://localhost:5001"
echo -e "${BLUE}🎨 Frontend:${NC} http://localhost:3000"
echo ""
echo -e "${YELLOW}📝 Logs:${NC}"
echo -e "   Backend:  tail -f backend.log"
echo -e "   Frontend: tail -f frontend.log"
echo ""
echo -e "${YELLOW}🛑 To stop:${NC}"
echo -e "   kill $BACKEND_PID $FRONTEND_PID"
echo -e "   OR: lsof -ti:5001,3000 | xargs kill -9"
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Keep script running and show logs
tail -f backend.log frontend.log

