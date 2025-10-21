#!/bin/bash

# CoreShift HRMS - Vercel Deployment Script
# This script deploys the HRMS system to Vercel

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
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
    echo -e "${PURPLE}================================${NC}"
    echo -e "${PURPLE}$1${NC}"
    echo -e "${PURPLE}================================${NC}"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Main execution
main() {
    print_header "🚀 Deploying CoreShift HRMS to Vercel"
    
    # Check prerequisites
    print_status "Checking prerequisites..."
    
    if ! command_exists vercel; then
        print_error "Vercel CLI is not installed. Please install it first:"
        print_error "npm install -g vercel"
        exit 1
    fi
    
    if ! command_exists node; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    print_success "Prerequisites check passed"
    
    # Navigate to project directory
    cd "$(dirname "$0")/HRMS-"
    
    # Deploy Frontend
    print_header "🎨 Deploying Frontend"
    
    cd frontend
    
    # Install dependencies
    print_status "Installing frontend dependencies..."
    npm install --silent
    
    # Create production build
    print_status "Creating production build..."
    npm run build
    
    # Deploy to Vercel
    print_status "Deploying frontend to Vercel..."
    vercel --prod --yes
    
    print_success "Frontend deployed successfully!"
    
    # Get frontend URL
    FRONTEND_URL=$(vercel ls | grep frontend | awk '{print $2}' | head -1)
    print_success "Frontend URL: https://$FRONTEND_URL"
    
    # Deploy Backend
    print_header "🔧 Deploying Backend"
    
    cd ../backend
    
    # Install dependencies
    print_status "Installing backend dependencies..."
    npm install --silent
    
    # Deploy to Vercel
    print_status "Deploying backend to Vercel..."
    vercel --prod --yes
    
    print_success "Backend deployed successfully!"
    
    # Get backend URL
    BACKEND_URL=$(vercel ls | grep backend | awk '{print $2}' | head -1)
    print_success "Backend URL: https://$BACKEND_URL"
    
    # Update frontend environment variables
    print_header "🔧 Updating Environment Variables"
    
    print_status "Updating frontend environment variables..."
    cd ../frontend
    
    # Update .env.local with production URLs
    cat > .env.local << EOF
# Production API Configuration
NEXT_PUBLIC_API_URL="https://$BACKEND_URL"
NEXT_PUBLIC_SOCKET_URL="https://$BACKEND_URL"

# Application Configuration
NEXT_PUBLIC_APP_NAME="CoreShift HRMS"
NEXT_PUBLIC_APP_VERSION="1.0.0"

# Production Configuration
NODE_ENV="production"
EOF
    
    print_success "Environment variables updated"
    
    # Redeploy frontend with updated environment
    print_status "Redeploying frontend with updated environment..."
    vercel --prod --yes
    
    print_success "Frontend redeployed with updated environment!"
    
    # Final deployment summary
    print_header "🎉 Deployment Complete!"
    
    print_success "CoreShift HRMS has been successfully deployed to Vercel!"
    echo ""
    echo -e "${CYAN}📱 Frontend:${NC} https://$FRONTEND_URL"
    echo -e "${CYAN}🔌 Backend API:${NC} https://$BACKEND_URL"
    echo -e "${CYAN}📊 API Health:${NC} https://$BACKEND_URL/api/health"
    echo ""
    echo -e "${YELLOW}🔑 Default Login Credentials:${NC}"
    echo -e "${CYAN}Admin:${NC} admin@coreshift.com / admin123"
    echo -e "${CYAN}HR:${NC} hr@coreshift.com / hr123"
    echo -e "${CYAN}Manager:${NC} manager@coreshift.com / manager123"
    echo -e "${CYAN}Employee:${NC} employee@coreshift.com / employee123"
    echo ""
    echo -e "${GREEN}🚀 Your HRMS is now live and ready to use!${NC}"
    
    # Save deployment info
    cat > ../deployment-info.txt << EOF
CoreShift HRMS - Deployment Information
=====================================

Frontend URL: https://$FRONTEND_URL
Backend URL: https://$BACKEND_URL

Deployment Date: $(date)
Deployment Status: SUCCESS

Default Login Credentials:
- Admin: admin@coreshift.com / admin123
- HR: hr@coreshift.com / hr123
- Manager: manager@coreshift.com / manager123
- Employee: employee@coreshift.com / employee123

Environment Variables:
- NEXT_PUBLIC_API_URL: https://$BACKEND_URL
- NEXT_PUBLIC_SOCKET_URL: https://$BACKEND_URL
EOF
    
    print_success "Deployment information saved to deployment-info.txt"
}

# Run main function
main "$@"

