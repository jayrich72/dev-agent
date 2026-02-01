#!/bin/bash

# Test script for the voice-controlled dev agent
# This script tests the agent without requiring Wispr Flow

set -e

echo "🧪 Testing Voice-Controlled Dev Agent"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test command file
TEST_FILE="/tmp/dev-agent-test-commands.txt"

echo -e "${BLUE}1. Building the project...${NC}"
npm run build
echo -e "${GREEN}✓ Build successful${NC}"
echo ""

echo -e "${BLUE}2. Testing help command...${NC}"
node dist/index.js --help > /dev/null
echo -e "${GREEN}✓ Help command works${NC}"
echo ""

echo -e "${BLUE}3. Testing list-voices command...${NC}"
node dist/index.js --list-voices > /dev/null
echo -e "${GREEN}✓ List-voices command works${NC}"
echo ""

echo -e "${BLUE}4. Creating test command file...${NC}"
echo "" > "$TEST_FILE"
echo -e "${GREEN}✓ Test file created: $TEST_FILE${NC}"
echo ""

echo -e "${YELLOW}5. Manual test (optional)${NC}"
echo -e "   To test the agent manually:"
echo -e "   ${BLUE}Terminal 1:${NC} node dist/index.js --file $TEST_FILE"
echo -e "   ${BLUE}Terminal 2:${NC} echo 'Your command here' >> $TEST_FILE"
echo ""

echo -e "${GREEN}✅ All basic tests passed!${NC}"
echo ""
echo "Next steps:"
echo "1. Start the agent: npm start"
echo "2. In another terminal: echo 'List files' >> ~/.wispr-commands.txt"
echo "3. Listen for voice feedback!"
echo ""
echo "Or follow the QUICKSTART.md guide for Wispr Flow integration."
