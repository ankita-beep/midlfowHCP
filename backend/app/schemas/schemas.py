from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# USER SCHEMAS
class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str = "client"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

# INTERACTION SCHEMAS
class InteractionBase(BaseModel):
    doctor_name: str
    interaction_type: str
    notes: str
    sentiment: Optional[str] = "neutral"
    follow_up: Optional[str] = None
    ai_summary: Optional[str] = None

class InteractionCreate(InteractionBase):
    pass

class InteractionResponse(InteractionBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

# APPOINTMENT SCHEMAS
class AppointmentBase(BaseModel):
    doctor_id: int
    appointment_date: datetime

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentResponse(AppointmentBase):
    id: int
    patient_id: int
    status: str
    class Config:
        from_attributes = True

# DOCTOR SCHEMAS
class DoctorBase(BaseModel):
    doctor_name: str
    specialization: str
    hospital: str
    availability: str
    brochure_url: Optional[str] = None

class DoctorCreate(DoctorBase):
    pass

class DoctorResponse(DoctorBase):
    id: int
    class Config:
        from_attributes = True

# BROCHURE SCHEMAS
class BrochureBase(BaseModel):
    title: str
    specialization: str
    file_url: str
    description: str

class BrochureResponse(BrochureBase):
    id: int
    class Config:
        from_attributes = True

# AI CHAT SCHEMA
class ChatRequest(BaseModel):
    message: str
    user_id: Optional[int] = None

class ChatResponse(BaseModel):
    response: str
    disclaimer: str = "Healthcare Disclaimer: This AI provides educational guidance only. It does not provide medical diagnosis, treatment advice, or replace professional consultation."
