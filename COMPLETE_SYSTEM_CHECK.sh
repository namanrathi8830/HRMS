#!/bin/bash

echo "🔍 COMPLETE SYSTEM CHECK - Frontend + Backend Integration"
echo "=========================================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. CHECK FRONTEND
echo "📱 FRONTEND CHECK:"
echo "-------------------"

cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/frontend

# Check if frontend is running
if lsof -i :3001 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Frontend is running on port 3001${NC}"
else
    echo -e "${RED}❌ Frontend is NOT running${NC}"
fi

# Check for AI page
if [ -f "app/dashboard/admin/ai/page.tsx" ]; then
    echo -e "${GREEN}✅ AI Models page exists at: app/dashboard/admin/ai/page.tsx${NC}"
else
    echo -e "${RED}❌ AI Models page NOT found${NC}"
fi

# Check for missing UI components
echo ""
echo "📦 UI Components Check:"
MISSING_COMPONENTS=()
for comp in alert textarea; do
    if [ ! -f "components/ui/${comp}.tsx" ]; then
        MISSING_COMPONENTS+=("$comp")
    fi
done

if [ ${#MISSING_COMPONENTS[@]} -eq 0 ]; then
    echo -e "${GREEN}✅ All required UI components exist${NC}"
else
    echo -e "${RED}❌ Missing components: ${MISSING_COMPONENTS[*]}${NC}"
fi

echo ""
echo "-------------------"

# 2. CHECK BACKEND
echo ""
echo "⚙️  BACKEND CHECK:"
echo "-------------------"

cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/backend

# Check if backend is running
if lsof -i :5000 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend is running on port 5000${NC}"
else
    echo -e "${YELLOW}⚠️  Backend might not be running on port 5000${NC}"
fi

# Check for AI routes
if [ -f "src/routes/ai.routes.ts" ]; then
    echo -e "${GREEN}✅ AI routes file exists${NC}"
    
    # Check for key endpoints
    if grep -q "POST.*resume-evaluate" src/routes/ai.routes.ts; then
        echo -e "${GREEN}  ✅ Resume evaluation endpoint exists${NC}"
    else
        echo -e "${RED}  ❌ Resume evaluation endpoint missing${NC}"
    fi
    
    if grep -q "POST.*interview-analyze" src/routes/ai.routes.ts; then
        echo -e "${GREEN}  ✅ Interview analysis endpoint exists${NC}"
    else
        echo -e "${RED}  ❌ Interview analysis endpoint missing${NC}"
    fi
    
    if grep -q "POST.*sentiment-analyze" src/routes/ai.routes.ts; then
        echo -e "${GREEN}  ✅ Sentiment analysis endpoint exists${NC}"
    else
        echo -e "${RED}  ❌ Sentiment analysis endpoint missing${NC}"
    fi
else
    echo -e "${RED}❌ AI routes file NOT found${NC}"
fi

# Check for AI services
echo ""
echo "🤖 AI Services Check:"
SERVICES=("advancedRetrainingService" "aiLoggingService" "interviewAnalysisService" "alignmentAnalysisService" "sentimentAnalysisService" "hrChatbotService" "attritionPredictionService")

for service in "${SERVICES[@]}"; do
    if [ -f "src/services/${service}.ts" ]; then
        echo -e "${GREEN}  ✅ $service exists${NC}"
    else
        echo -e "${RED}  ❌ $service missing${NC}"
    fi
done

echo ""
echo "-------------------"

# 3. CHECK DATABASE
echo ""
echo "🗄️  DATABASE CHECK:"
echo "-------------------"

if [ -f "prisma/schema.prisma" ]; then
    echo -e "${GREEN}✅ Prisma schema exists${NC}"
    
    # Check for AI tables
    TABLES=("AIModel" "AIInferenceLog" "AITrainingData" "AITrainingJob" "AIModelMetrics")
    for table in "${TABLES[@]}"; do
        if grep -q "model $table" prisma/schema.prisma; then
            echo -e "${GREEN}  ✅ $table model exists${NC}"
        else
            echo -e "${RED}  ❌ $table model missing${NC}"
        fi
    done
else
    echo -e "${RED}❌ Prisma schema NOT found${NC}"
fi

echo ""
echo "-------------------"

# 4. CHECK ENV VARIABLES
echo ""
echo "🔐 ENVIRONMENT VARIABLES CHECK:"
echo "-------------------"

if [ -f ".env" ] || [ -f ".env.local" ]; then
    echo -e "${GREEN}✅ Environment file exists${NC}"
    
    # Check for critical variables (without showing values)
    if [ -f ".env" ]; then
        ENV_FILE=".env"
    else
        ENV_FILE=".env.local"
    fi
    
    REQUIRED_VARS=("DATABASE_URL" "JWT_SECRET" "OPENAI_API_KEY")
    for var in "${REQUIRED_VARS[@]}"; do
        if grep -q "^${var}=" "$ENV_FILE"; then
            echo -e "${GREEN}  ✅ $var is set${NC}"
        else
            echo -e "${YELLOW}  ⚠️  $var might not be set${NC}"
        fi
    done
else
    echo -e "${RED}❌ No environment file found${NC}"
fi

echo ""
echo "-------------------"

# 5. FRONTEND API ENDPOINTS CHECK
echo ""
echo "🌐 FRONTEND API CONFIGURATION:"
echo "-------------------"

cd /Users/namanrathi946/Downloads/FWC_HRMS/HRMS-/frontend

if [ -f "lib/api/ai.ts" ]; then
    echo -e "${GREEN}✅ Frontend AI API helper exists${NC}"
    
    # Check base URL configuration
    if grep -q "localhost:5000" lib/api/ai.ts || grep -q "NEXT_PUBLIC_API_URL" lib/api/ai.ts; then
        echo -e "${GREEN}  ✅ API URL configuration found${NC}"
    else
        echo -e "${YELLOW}  ⚠️  API URL configuration might need review${NC}"
    fi
else
    echo -e "${RED}❌ Frontend AI API helper NOT found${NC}"
fi

echo ""
echo "=========================================================="
echo "✅ SYSTEM CHECK COMPLETE"
echo "=========================================================="
echo ""
echo "📋 NEXT STEPS:"
echo "1. Fix any ❌ errors shown above"
echo "2. Ensure backend is running: cd backend && npm run dev"
echo "3. Ensure frontend is running: cd frontend && npm run dev"
echo "4. Run database migration: cd backend && npx prisma migrate dev"
echo "5. Access UI at: http://localhost:3001/dashboard/admin/ai"
echo ""
