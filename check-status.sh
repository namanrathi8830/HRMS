#!/bin/bash

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}📊 HRMS Service Status${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check Backend (Port 5001)
if lsof -Pi :5001 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    PID=$(lsof -ti:5001)
    echo -e "${GREEN}✅ Backend:${NC}  Running on port 5001 (PID: $PID)"
    echo -e "   URL: http://localhost:5001"
else
    echo -e "${RED}❌ Backend:${NC}  Not running on port 5001"
fi

echo ""

# Check Frontend (Port 3000)
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    PID=$(lsof -ti:3000)
    echo -e "${GREEN}✅ Frontend:${NC} Running on port 3000 (PID: $PID)"
    echo -e "   URL: http://localhost:3000"
else
    echo -e "${RED}❌ Frontend:${NC} Not running on port 3000"
fi

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check for any nodemon processes
NODEMON_COUNT=$(ps aux | grep -v grep | grep -c nodemon)
if [ $NODEMON_COUNT -gt 0 ]; then
    echo -e "${BLUE}📝 Active nodemon processes: $NODEMON_COUNT${NC}"
fi

# Check for any next dev processes
NEXT_COUNT=$(ps aux | grep -v grep | grep -c "next dev")
if [ $NEXT_COUNT -gt 0 ]; then
    echo -e "${BLUE}⚡ Active Next.js processes: $NEXT_COUNT${NC}"
fi

echo ""

