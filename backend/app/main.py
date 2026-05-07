from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from app.database import engine, Base, get_db
from app.models import models
from app.schemas import schemas
from app.core.config import settings

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to MediFlow AI CRM API"}

# Auth / Users
@app.post("/signup", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    # simplified password for now
    fake_hashed_password = user.password + "notreallyhashed"
    new_user = models.User(email=user.email, name=user.name, hashed_password=fake_hashed_password, role=user.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/login")
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    # Simple check for our fake hash (password + "notreallyhashed")
    if db_user.hashed_password != user.password + "notreallyhashed":
        raise HTTPException(status_code=400, detail="Incorrect email or password")

    return {"access_token": db_user.email, "token_type": "bearer", "user": {"email": db_user.email, "name": db_user.name, "role": db_user.role}}

# Interactions
@app.post("/interactions", response_model=schemas.InteractionResponse)
def create_interaction(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = models.Interaction(**interaction.model_dump())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

@app.get("/interactions", response_model=List[schemas.InteractionResponse])
def read_interactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    interactions = db.query(models.Interaction).offset(skip).limit(limit).all()
    return interactions

@app.put("/interactions/{interaction_id}", response_model=schemas.InteractionResponse)
def update_interaction(interaction_id: int, interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = db.query(models.Interaction).filter(models.Interaction.id == interaction_id).first()
    if db_interaction is None:
        raise HTTPException(status_code=404, detail="Interaction not found")
    
    for key, value in interaction.model_dump().items():
        setattr(db_interaction, key, value)
        
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

# Appointments
@app.post("/appointments", response_model=schemas.AppointmentResponse)
def create_appointment(appointment: schemas.AppointmentCreate, db: Session = Depends(get_db)):
    db_appointment = models.Appointment(**appointment.model_dump(), patient_id=1) # hardcoded patient_id for demo
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@app.get("/appointments", response_model=List[schemas.AppointmentResponse])
def read_appointments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    appointments = db.query(models.Appointment).offset(skip).limit(limit).all()
    return appointments

# Brochures
@app.get("/brochures", response_model=List[schemas.BrochureResponse])
def read_brochures(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    brochures = db.query(models.Brochure).offset(skip).limit(limit).all()
    return brochures

from app.agent.graph import app_graph
from langchain_core.messages import HumanMessage

# AI Endpoint (Connected with LangGraph)
@app.post("/ai/chat", response_model=schemas.ChatResponse)
def ai_chat(request: schemas.ChatRequest):
    try:
        # Initialize state with the user message
        initial_state = {"messages": [HumanMessage(content=request.message)]}
        
        # Run the graph
        final_state = app_graph.invoke(initial_state)
        
        # Get the last message from the agent
        ai_response = final_state["messages"][-1].content
        
        return schemas.ChatResponse(response=ai_response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Agent Error: {str(e)}")
