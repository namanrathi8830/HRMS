#!/bin/bash

# CoreShift HRMS - Production Ready Start Script
# This script sets up and starts the complete HRMS system

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${PURPLE}================================${NC}"
    echo -e "${PURPLE}$1${NC}"
    echo -e "${PURPLE}================================${NC}"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if port is in use
port_in_use() {
    lsof -i :$1 >/dev/null 2>&1
}

# Function to kill process on port
kill_port() {
    if port_in_use $1; then
        print_warning "Port $1 is in use. Attempting to free it..."
        lsof -ti :$1 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
}

# Function to wait for service
wait_for_service() {
    local url=$1
    local service_name=$2
    local max_attempts=30
    local attempt=1
    
    print_status "Waiting for $service_name to start..."
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s "$url" >/dev/null 2>&1; then
            print_success "$service_name is ready!"
            return 0
        fi
        
        echo -n "."
        sleep 2
        attempt=$((attempt + 1))
    done
    
    print_error "$service_name failed to start after $max_attempts attempts"
    return 1
}

# Main execution
main() {
    print_header "🚀 CoreShift HRMS - Production Setup"
    
    # Check prerequisites
    print_status "Checking prerequisites..."
    
    if ! command_exists node; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    if ! command_exists npm; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    # Check Node.js version
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node -v)"
        exit 1
    fi
    
    print_success "Prerequisites check passed"
    
    # Clean up any existing processes
    print_status "Cleaning up existing processes..."
    kill_port 3000  # Frontend
    kill_port 5001  # Backend
    kill_port 8000  # AI Services
    
    # Navigate to project directory
    cd "$(dirname "$0")/HRMS-"
    
    # Backend setup
    print_header "🔧 Setting up Backend"
    
    cd backend
    
    # Install dependencies
    print_status "Installing backend dependencies..."
    npm install --silent
    
    # Setup environment variables
    if [ ! -f .env ]; then
        print_status "Creating backend environment file..."
        cat > .env << EOF
# Database
DATABASE_URL="file:./dev.db"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"

# Server Configuration
PORT=5001
NODE_ENV=development

# AI Service Configuration
AI_SERVICE_URL="https://your-ai-service.onrender.com"

# CORS Configuration
CORS_ORIGIN="http://localhost:3000,http://localhost:3002"

# Logging
LOG_LEVEL="info"
EOF
        print_success "Backend environment file created"
    fi
    
    # Database setup
    print_status "Setting up database..."
    npx prisma generate
    npx prisma migrate dev --name init
    npx prisma db seed
    
    print_success "Backend setup completed"
    
    # Start backend in background
    print_status "Starting backend server..."
    npm run dev > ../backend.log 2>&1 &
    BACKEND_PID=$!
    
    # Wait for backend to start
    if wait_for_service "http://localhost:5001/api/health" "Backend API"; then
        print_success "Backend server started successfully (PID: $BACKEND_PID)"
    else
        print_error "Failed to start backend server"
        exit 1
    fi
    
    # Frontend setup
    print_header "🎨 Setting up Frontend"
    
    cd ../frontend
    
    # Install dependencies
    print_status "Installing frontend dependencies..."
    npm install --silent
    
    # Setup environment variables
    if [ ! -f .env.local ]; then
        print_status "Creating frontend environment file..."
        cat > .env.local << EOF
# API Configuration
NEXT_PUBLIC_API_URL="http://localhost:5001"
NEXT_PUBLIC_SOCKET_URL="http://localhost:5001"

# Application Configuration
NEXT_PUBLIC_APP_NAME="CoreShift HRMS"
NEXT_PUBLIC_APP_VERSION="1.0.0"

# Development Configuration
NODE_ENV="development"
EOF
        print_success "Frontend environment file created"
    fi
    
    print_success "Frontend setup completed"
    
    # Start frontend in background
    print_status "Starting frontend server..."
    npm run dev > ../frontend.log 2>&1 &
    FRONTEND_PID=$!
    
    # Wait for frontend to start
    if wait_for_service "http://localhost:3000" "Frontend Application"; then
        print_success "Frontend server started successfully (PID: $FRONTEND_PID)"
    else
        print_error "Failed to start frontend server"
        exit 1
    fi
    
    # AI Services setup (optional)
    print_header "🤖 Setting up AI Services (Optional)"
    
    if [ -d "../ai-services" ]; then
        cd ../ai-services
        
        if command_exists python3; then
            print_status "Installing AI services dependencies..."
            pip3 install -r requirements.txt --quiet
            
            print_status "Starting AI services..."
            python3 main.py > ../ai-services.log 2>&1 &
            AI_PID=$!
            
            print_success "AI services started (PID: $AI_PID)"
        else
            print_warning "Python3 not found. AI services will not be started."
            print_warning "Please install Python3 to use AI features."
        fi
    else
        print_warning "AI services directory not found. Skipping AI services setup."
    fi
    
    # Final setup
    print_header "🎉 Setup Complete!"
    
    print_success "CoreShift HRMS is now running!"
    echo ""
    echo -e "${CYAN}📱 Frontend:${NC} http://localhost:3000"
    echo -e "${CYAN}🔌 Backend API:${NC} http://localhost:5001"
    echo -e "${CYAN}📊 API Health:${NC} http://localhost:5001/api/health"
    echo ""
    echo -e "${YELLOW}🔑 Default Login Credentials:${NC}"
    echo -e "${CYAN}Admin:${NC} admin@coreshift.com / admin123"
    echo -e "${CYAN}HR:${NC} hr@coreshift.com / hr123"
    echo -e "${CYAN}Manager:${NC} manager@coreshift.com / manager123"
    echo -e "${CYAN}Employee:${NC} employee@coreshift.com / employee123"
    echo ""
    echo -e "${GREEN}🚀 Opening application in browser...${NC}"
    
    # Open browser
    if command_exists open; then
        open "http://localhost:3000"
    elif command_exists xdg-open; then
        xdg-open "http://localhost:3000"
    else
        print_warning "Could not automatically open browser. Please visit http://localhost:3000"
    fi
    
    # Save PIDs for cleanup
    echo "$BACKEND_PID" > ../backend.pid
    echo "$FRONTEND_PID" > ../frontend.pid
    if [ ! -z "$AI_PID" ]; then
        echo "$AI_PID" > ../ai-services.pid
    fi
    
    print_success "Setup completed successfully!"
    print_status "To stop the services, run: ./stop-services.sh"
    print_status "Logs are available in: backend.log, frontend.log, ai-services.log"
    
    # Keep script running
    print_status "Press Ctrl+C to stop all services..."
    
    # Trap Ctrl+C to cleanup
    trap 'print_status "Stopping services..."; kill $BACKEND_PID $FRONTEND_PID $AI_PID 2>/dev/null; exit 0' INT
    
    # Wait for user interrupt
    wait
}

# Run main function
main "$@"

