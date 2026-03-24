@echo off
echo Starting AntiGravity Backend (FastAPI)...
start cmd /k "python -m uvicorn api_server:app --reload --port 8000"

echo Starting AntiGravity Frontend (React Vite)...
cd frontend
start cmd /k "npm run dev"

echo Both servers are starting!
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
pause
