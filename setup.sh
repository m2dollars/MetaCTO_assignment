#!/bin/bash

echo "🚀 Setting up Feature Voting System..."

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    echo "   Windows: Download from https://www.postgresql.org/download/windows/"
    echo "   macOS: brew install postgresql"
    echo "   Linux: sudo apt-get install postgresql postgresql-contrib"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup database
echo "📊 Setting up database..."
cd database
if psql -U postgres -f schema.sql; then
    echo "✅ Database setup completed"
else
    echo "❌ Database setup failed. Please check your PostgreSQL installation and credentials."
    exit 1
fi
cd ..

# Setup backend
echo "🔧 Setting up backend..."
cd backend
npm install
echo "✅ Backend dependencies installed"

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
    echo "⚠️  Please update the .env file with your database credentials"
fi
cd ..

# Setup frontend
echo "📱 Setting up frontend..."
cd frontend
npm install
echo "✅ Frontend dependencies installed"
cd ..

echo ""
echo "🎉 Setup completed!"
echo ""
echo "📋 Next steps:"
echo "1. Update backend/.env with your database credentials"
echo "2. Start the backend: cd backend && npm start"
echo "3. Start the frontend: cd frontend && npm start"
echo "4. Run the mobile app: cd frontend && npm run android (or npm run ios)"
echo ""
echo "📚 Documentation:"
echo "- README.md - Project overview"
echo "- database/README.md - Database setup"
echo "- docs/API_DOCUMENTATION.md - API reference"
echo "- prompts.txt - Development process" 