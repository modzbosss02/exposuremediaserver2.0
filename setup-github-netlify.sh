#!/bin/bash

# 🎥 Shoot Tracker Pro - GitHub & Netlify Setup Script
# This script will guide you through the deployment process

echo "🎥 Shoot Tracker Pro - GitHub & Netlify Setup"
echo "=============================================="
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ] || [ ! -f "manifest.json" ]; then
    echo "❌ Error: Please run this script from the project directory"
    echo "   Make sure index.html and manifest.json are present"
    exit 1
fi

echo "✅ Project files found!"
echo ""

# Step 1: GitHub Setup
echo "📁 STEP 1: GitHub Repository Setup"
echo "=================================="
echo ""
echo "1. Go to https://github.com/new"
echo "2. Create a new repository named 'shoot-tracker-pro'"
echo "3. Make it PUBLIC (required for free Netlify deployment)"
echo "4. DON'T initialize with README, .gitignore, or license"
echo "5. Click 'Create repository'"
echo ""
echo "After creating the repository, GitHub will show you commands like:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/shoot-tracker-pro.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "Copy the commands and run them in this terminal."
echo ""
read -p "Press Enter when you've created the GitHub repository and are ready to push..."

# Step 2: Push to GitHub
echo ""
echo "🚀 STEP 2: Pushing to GitHub"
echo "============================="
echo ""
echo "Now let's push your code to GitHub..."
echo ""

# Check if remote is already set
if git remote -v | grep -q "origin"; then
    echo "✅ Remote origin already configured"
else
    echo "Please run these commands (replace YOUR_USERNAME with your GitHub username):"
    echo ""
    echo "git remote add origin https://github.com/YOUR_USERNAME/shoot-tracker-pro.git"
    echo "git branch -M main"
    echo "git push -u origin main"
    echo ""
    read -p "Press Enter when you've run these commands..."
fi

# Step 3: Netlify Deployment
echo ""
echo "🌐 STEP 3: Netlify Deployment"
echo "=============================="
echo ""
echo "1. Go to https://netlify.com"
echo "2. Sign up/Login with your GitHub account"
echo "3. Click 'New site from Git'"
echo "4. Choose 'GitHub' as your Git provider"
echo "5. Select your 'shoot-tracker-pro' repository"
echo "6. Use these build settings:"
echo "   - Build command: (leave empty)"
echo "   - Publish directory: . (dot)"
echo "7. Click 'Deploy site'"
echo ""
echo "Netlify will automatically:"
echo "✅ Detect it's a static site"
echo "✅ Use the netlify.toml configuration"
echo "✅ Enable HTTPS"
echo "✅ Set up the PWA"
echo ""
echo "Your PWA will be live at: https://your-random-name.netlify.app"
echo ""

# Step 4: Custom Domain (Optional)
echo ""
echo "🎯 STEP 4: Custom Domain (Optional)"
echo "===================================="
echo ""
echo "After deployment, you can:"
echo "1. Go to Site settings > Domain management"
echo "2. Add your custom domain"
echo "3. Configure DNS settings"
echo "4. Enable HTTPS (automatic with Netlify)"
echo ""

# Step 5: Test the PWA
echo ""
echo "📱 STEP 5: Test Your PWA"
echo "========================"
echo ""
echo "After deployment, test your PWA:"
echo "✅ Open the site in Chrome/Edge"
echo "✅ Look for the install button in the address bar"
echo "✅ Test offline functionality"
echo "✅ Check mobile responsiveness"
echo "✅ Verify all features work"
echo ""

echo "🎉 CONGRATULATIONS!"
echo "==================="
echo ""
echo "Your enhanced PWA is now live with:"
echo "✨ Modern glassmorphism design"
echo "✨ Smooth animations and transitions"
echo "✨ Offline functionality"
echo "✨ Mobile-optimized experience"
echo "✨ Professional analytics"
echo "✨ AI-powered email templates"
echo ""
echo "Ready to scale your videography business! 🚀"
echo ""
