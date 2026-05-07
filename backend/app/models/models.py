from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Text, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="client") # admin, hcp, client
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Doctor(Base):
    __tablename__ = "doctors"
    
    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String, index=True)
    specialization = Column(String, index=True)
    hospital = Column(String)
    availability = Column(String)
    brochure_url = Column(String, nullable=True)

class Appointment(Base):
    __tablename__ = "appointments"
    
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("users.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    appointment_date = Column(DateTime(timezone=True))
    status = Column(String, default="scheduled") # scheduled, completed, cancelled
    
    patient = relationship("User", backref="appointments")
    doctor = relationship("Doctor", backref="appointments")

class Interaction(Base):
    __tablename__ = "interactions"
    
    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String, index=True)
    interaction_type = Column(String) # in-person, call, email
    notes = Column(Text)
    sentiment = Column(String)
    follow_up = Column(Text, nullable=True)
    ai_summary = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Brochure(Base):
    __tablename__ = "brochures"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    specialization = Column(String, index=True)
    file_url = Column(String)
    description = Column(Text)
