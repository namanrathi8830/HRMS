#!/bin/bash

# CoreShift HRMS - Stop Services Script
# This script stops all running HRMS services

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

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
    echo -e "${BLUE}================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}================================${NC}"
}

# Function to kill process by PID
kill_process() {
    local pid=$1
    local name=$2
    
    if [ ! -z "$pid" ] && kill -0 "$pid" 2>/dev/null; then
        print_status "Stopping $name (PID: $pid)..."
        kill "$pid" 2>/dev/null
        sleep 2
        
        # Force kill if still running
        if kill -0 "$pid" 2>/dev/null; then
            print_warning "Force killing $name..."
            kill -9 "$pid" 2>/dev/null
        fi
        
        print_success "$name stopped"
    else
        print_warning "$name is not running"
    fi
}

# Function to kill process by port
kill_port() {
    local port=$1
    local name=$2
    
    if lsof -i :$port >/dev/null 2>&1; then
        print_status "Stopping $name on port $port..."
        lsof -ti :$port | xargs kill -9 2>/dev/null
        sleep 2
        print_success "$name stopped"
    else
        print_warning "$name is not running on port $port"
    fi
}

# Main execution
main() {
    print_header "🛑 Stopping CoreShift HRMS Services"
    
    # Change to project directory
    cd "$(dirname "$0")"
    
    # Stop services by PID if available
    if [ -f "backend.pid" ]; then
        BACKEND_PID=$(cat backend.pid)
        kill_process "$BACKEND_PID" "Backend Server"
        rm -f backend.pid
    fi
    
    if [ -f "frontend.pid" ]; then
        FRONTEND_PID=$(cat frontend.pid)
        kill_process "$FRONTEND_PID" "Frontend Server"
        rm -f frontend.pid
    fi
    
    if [ -f "ai-services.pid" ]; then
        AI_PID=$(cat ai-services.pid)
        kill_process "$AI_PID" "AI Services"
        rm -f ai-services.pid
    fi
    
    # Stop services by port (fallback)
    print_status "Checking for services running on ports..."
    kill_port 3000 "Frontend Server"
    kill_port 5001 "Backend Server"
    kill_port 8000 "AI Services"
    
    # Clean up log files
    print_status "Cleaning up log files..."
    rm -f backend.log frontend.log ai-services.log
    
    print_success "All services stopped successfully!"
    print_status "CoreShift HRMS has been shut down."
}

# Run main function
main "$@"

