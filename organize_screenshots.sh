#!/bin/bash

# 📸 Screenshot Organization Script for React Native Dev Proxy
# This script helps you organize your screenshots for the documentation

echo "🎯 React Native Dev Proxy - Screenshot Organization"
echo "=================================================="
echo ""

# Check if docs/screenshots directory exists
if [ ! -d "docs/screenshots" ]; then
    echo "❌ docs/screenshots directory not found!"
    echo "Please run this script from the project root directory."
    exit 1
fi

echo "📁 Current screenshot files:"
echo "============================"
ls -la docs/screenshots/ | grep -E "\.(png|jpg|jpeg|gif)$"
echo ""

echo "📊 File sizes:"
echo "=============="
find docs/screenshots/ -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" -o -name "*.gif" | xargs ls -la | awk '$5 > 0 {print $5 " bytes - " $9}'
echo ""

echo "🔍 Files with content (non-zero size):"
echo "======================================"
find docs/screenshots/ -name "*.png" -o -name "*.jpg" -o -name "*.jpeg" -o -name "*.gif" | xargs ls -la | awk '$5 > 0 {print "✅ " $9 " (" $5 " bytes)"}'
echo ""

echo "📋 Required screenshots:"
echo "========================"
echo "1. ios-simulator.png      - iOS Simulator with API call"
echo "2. android-emulator.png   - Android Emulator with API call"
echo "3. physical-device.png    - Physical device with API call"
echo "4. console-logs.png       - Console with URL rewriting logs"
echo "5. patch-output.png       - Terminal with patch command output"
echo "6. code-editor.png        - Code editor with package usage"
echo "7. network-diagram.png   - Network architecture diagram"
echo "8. error-handling.png     - Error handling and debugging"
echo ""

echo "📝 Instructions:"
echo "================"
echo "1. Capture your screenshots following the SCREENSHOT_INSTRUCTIONS.md"
echo "2. Save them with the exact names listed above"
echo "3. Copy them to docs/screenshots/ directory"
echo "4. Run this script again to verify they're in place"
echo ""

echo "🚀 Next steps:"
echo "=============="
echo "1. Add your actual screenshots to docs/screenshots/"
echo "2. Update README.md if needed"
echo "3. Test the documentation"
echo "4. Publish to npm"
echo ""

echo "✅ Ready to add your screenshots!"
