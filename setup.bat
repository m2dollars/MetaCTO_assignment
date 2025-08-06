@echo off
echo 🚀 Setting up Feature Voting System...

REM Check if PostgreSQL is installed
where psql >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL is not installed. Please install PostgreSQL first.
    echo    Download from https://www.postgresql.org/download/windows/
    pause
    exit /b 1
)

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Download from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Setup database
echo 📊 Setting up database...
cd database
psql -U postgres -f schema.sql
if %errorlevel% neq 0 (
    echo ❌ Database setup failed. Please check your PostgreSQL installation and credentials.
    pause
    exit /b 1
)
echo ✅ Database setup completed
cd ..

REM Setup backend
echo 🔧 Setting up backend...
cd backend
npm install
echo ✅ Backend dependencies installed

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy env.example .env
    echo ⚠️  Please update the .env file with your database credentials
)
cd ..

REM Setup frontend
echo 📱 Setting up frontend...
cd frontend
npm install
echo ✅ Frontend dependencies installed
cd ..

echo.
echo 🎉 Setup completed!
echo.
echo 📋 Next steps:
echo 1. Update backend/.env with your database credentials
echo 2. Start the backend: cd backend ^&^& npm start
echo 3. Start the frontend: cd frontend ^&^& npm start
echo 4. Run the mobile app: cd frontend ^&^& npm run android
echo.
echo 📚 Documentation:
echo - README.md - Project overview
echo - database/README.md - Database setup
echo - docs/API_DOCUMENTATION.md - API reference
echo - prompts.txt - Development process
pause 