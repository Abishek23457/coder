#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "  ========================================"
echo "   🚀 The Code Learner - Quick Start"
echo "  ========================================"
echo -e "${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js found: $(node --version)${NC}"
echo

echo -e "${BLUE}🎯 Starting The Code Learner...${NC}"
echo "This will automatically install dependencies and start the server."
echo

# Run the universal startup script
node run.js

echo
echo -e "${GREEN}👋 Thanks for using The Code Learner!${NC}"