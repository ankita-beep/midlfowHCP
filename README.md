# MediFlow AI CRM

## Overview
MediFlow AI CRM is a production-level AI-first Healthcare CRM platform. It facilitates managing relationships between patients/clients, doctors (HCPs), and healthcare representatives.

## Architecture

### Frontend
- React.js (Vite)
- Redux Toolkit for state management
- Tailwind CSS for styling
- Framer Motion for animations
- React Router DOM for routing

### Backend
- FastAPI (Python)
- SQLAlchemy ORM
- PostgreSQL (via Supabase)
- LangGraph & LangChain for AI workflows

## Setup Instructions

### Environment Variables (.env)
Create a `.env` file in the `backend` directory:
```env
DATABASE_URL=postgresql://user:password@aws-0-region.pooler.supabase.com:5432/postgres
GROQ_API_KEY=your_groq_api_key
SECRET_KEY=your_jwt_secret_key
```

### Running Locally

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Deployment

**Frontend (Vercel):**
1. Connect GitHub repository to Vercel.
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables if necessary.

**Backend (Render/Railway):**
1. Connect GitHub repository.
2. Set build command: `pip install -r requirements.txt`
3. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add `.env` variables (DATABASE_URL, GROQ_API_KEY).
