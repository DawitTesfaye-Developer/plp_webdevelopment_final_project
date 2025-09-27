#!/bin/bash

# FlavorFusion Deployment Script
# This script helps deploy the website to various platforms

echo "🚀 FlavorFusion Deployment Script"
echo "================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not initialized. Please run 'git init' first."
    exit 1
fi

# Function to deploy to GitHub Pages
deploy_github() {
    echo "📦 Deploying to GitHub Pages..."
    
    # Check if remote origin exists
    if ! git remote get-url origin > /dev/null 2>&1; then
        echo "❌ No remote origin found. Please add your GitHub repository:"
        echo "   git remote add origin https://github.com/yourusername/flavorfusion.git"
        exit 1
    fi
    
    # Push to GitHub
    git push -u origin master
    
    echo "✅ Code pushed to GitHub!"
    echo "🔗 Enable GitHub Pages in your repository settings:"
    echo "   Settings > Pages > Source: Deploy from a branch > master > / (root)"
    echo "   Your site will be available at: https://yourusername.github.io/flavorfusion"
}

# Function to deploy to Netlify
deploy_netlify() {
    echo "📦 Deploying to Netlify..."
    
    # Check if Netlify CLI is installed
    if ! command -v netlify &> /dev/null; then
        echo "❌ Netlify CLI not found. Installing..."
        npm install -g netlify-cli
    fi
    
    # Deploy to Netlify
    netlify deploy --prod --dir .
    
    echo "✅ Deployed to Netlify!"
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "📦 Deploying to Vercel..."
    
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        echo "❌ Vercel CLI not found. Installing..."
        npm install -g vercel
    fi
    
    # Deploy to Vercel
    vercel --prod
    
    echo "✅ Deployed to Vercel!"
}

# Function to test locally
test_local() {
    echo "🧪 Testing locally..."
    
    # Check if Python is available
    if command -v python3 &> /dev/null; then
        echo "🌐 Starting local server on http://localhost:8000"
        echo "   Press Ctrl+C to stop the server"
        python3 -m http.server 8000
    elif command -v python &> /dev/null; then
        echo "🌐 Starting local server on http://localhost:8000"
        echo "   Press Ctrl+C to stop the server"
        python -m http.server 8000
    else
        echo "❌ Python not found. Please install Python to test locally."
        exit 1
    fi
}

# Function to validate HTML/CSS
validate() {
    echo "🔍 Validating HTML and CSS..."
    
    # Check if curl is available
    if ! command -v curl &> /dev/null; then
        echo "❌ curl not found. Please install curl to validate files."
        exit 1
    fi
    
    echo "📄 Validating HTML files..."
    for file in *.html; do
        if [ -f "$file" ]; then
            echo "   Checking $file..."
            curl -s "https://validator.w3.org/nu/?out=json" -F "file=@$file" | grep -q "success" && echo "   ✅ $file is valid" || echo "   ❌ $file has errors"
        fi
    done
    
    echo "🎨 Validating CSS..."
    curl -s "https://jigsaw.w3.org/css-validator/validator" -F "file=@css/styles.css" | grep -q "Valid CSS" && echo "   ✅ CSS is valid" || echo "   ❌ CSS has errors"
}

# Main menu
echo ""
echo "Select deployment option:"
echo "1) Test locally"
echo "2) Deploy to GitHub Pages"
echo "3) Deploy to Netlify"
echo "4) Deploy to Vercel"
echo "5) Validate HTML/CSS"
echo "6) Exit"
echo ""

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        test_local
        ;;
    2)
        deploy_github
        ;;
    3)
        deploy_netlify
        ;;
    4)
        deploy_vercel
        ;;
    5)
        validate
        ;;
    6)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo "📖 Check README.md and DEPLOYMENT.md for more information."
