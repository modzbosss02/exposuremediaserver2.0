#!/bin/bash

# Shoot Tracker Pro - Deployment Script
# This script helps deploy the enhanced PWA to Netlify

echo "🎥 Shoot Tracker Pro - Deployment Script"
echo "========================================"

# Check if Netlify CLI is installed
if ! command -v netlify &> /dev/null; then
    echo "❌ Netlify CLI not found. Installing..."
    npm install -g netlify-cli
fi

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Enhanced PWA with modern features"
fi

# Check if netlify.toml exists
if [ ! -f "netlify.toml" ]; then
    echo "❌ netlify.toml not found. Please ensure all files are present."
    exit 1
fi

# Check if all required files exist
required_files=("index.html" "styles.css" "app.js" "manifest.json" "sw.js")
for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ Required file $file not found."
        exit 1
    fi
done

echo "✅ All required files found."

# Deploy to Netlify
echo "🚀 Deploying to Netlify..."
netlify deploy --prod

if [ $? -eq 0 ]; then
    echo "🎉 Deployment successful!"
    echo "📱 Your PWA is now live and installable!"
    echo "🔗 Check the deployment URL above."
    echo ""
    echo "Next steps:"
    echo "1. Test the PWA on different devices"
    echo "2. Customize branding and colors"
    echo "3. Add your first prospects"
    echo "4. Use email templates for outreach"
    echo "5. Monitor analytics and conversions"
else
    echo "❌ Deployment failed. Please check the error messages above."
    exit 1
fi
