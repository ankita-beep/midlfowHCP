import datetime
import random
from app.database import SessionLocal
from app.models import models

def seed_database():
    db = SessionLocal()
    try:
        print("--- Starting Healthcare Data Seeding ---")

        # 2. Seed Brochures
        print("Seeding brochures...")
        brochures_data = [
            {"title": "Cardiovascular Health 2024", "specialization": "Cardiology", "description": "Latest guidelines for hypertension and lipid management.", "file_url": "https://example.com/cardio.pdf"},
            {"title": "Pediatric Vaccination Guide", "specialization": "Pediatrics", "description": "Updated 2024 vaccination schedules for infants and toddlers.", "file_url": "https://example.com/pediatrics.pdf"},
            {"title": "Dermatology: Eczema Care", "specialization": "Dermatology", "description": "Advanced topical treatments and skin care routines for chronic eczema.", "file_url": "https://example.com/skin.pdf"},
            {"title": "Neurology: Migraine Protocols", "specialization": "Neurology", "description": "New treatment protocols for chronic migraine management.", "file_url": "https://example.com/neuro.pdf"},
            {"title": "Orthopedic Recovery Roadmap", "specialization": "Orthopedics", "description": "Post-surgery physical therapy guidelines for joint replacement.", "file_url": "https://example.com/ortho.pdf"}
        ]
        
        for b_data in brochures_data:
            if not db.query(models.Brochure).filter(models.Brochure.title == b_data["title"]).first():
                db.add(models.Brochure(**b_data))
        
        # 3. Seed Doctors
        specializations = ["Cardiology", "Neurology", "Dermatology", "Pediatrics", "Orthopedics", "General Medicine", "Gynecology", "Psychiatry"]
        hospitals = ["Metro General Hospital", "City Medical Center", "St. Jude Hospital", "Global Health Institute", "Riverside Clinic"]
        
        doctors = []
        for i in range(20):
            doc = models.Doctor(
                doctor_name=f"Dr. {random.choice(['James', 'Sarah', 'Michael', 'Elena', 'Robert', 'Lisa', 'David', 'Emma'])} {random.choice(['Smith', 'Wilson', 'Chen', 'Rodriguez', 'Miller', 'Taylor', 'Anderson', 'Lee'])}",
                specialization=random.choice(specializations),
                hospital=random.choice(hospitals),
                availability="Mon-Fri, 9AM-5PM",
                brochure_url=f"https://example.com/brochure/dr{i+1}.pdf"
            )
            db.add(doc)
            doctors.append(doc)
        
        db.commit() # Commit doctors so we have IDs
        print(f"Added {len(doctors)} doctors.")

        # 4. Seed Appointments
        for _ in range(15):
            doc = random.choice(doctors)
            appointment = models.Appointment(
                doctor_id=doc.id,
                patient_id=random.randint(1, 100),
                appointment_date=datetime.datetime.now() + datetime.timedelta(days=random.randint(1, 30)),
                status=random.choice(["scheduled", "completed", "cancelled"])
            )
            db.add(appointment)
        
        # 5. Seed Interactions
        interaction_types = ["call", "meeting", "email"]
        sentiments = ["positive", "neutral", "negative"]
        topics = ["brochure discussion", "product overview", "follow-up call", "hospital visit"]
        
        for _ in range(25):
            doc = random.choice(doctors)
            interaction = models.Interaction(
                doctor_name=doc.doctor_name,
                interaction_type=random.choice(interaction_types),
                notes=f"Discussed {random.choice(topics)} regarding {doc.specialization}. {random.choice(['Doctor was very interested.', 'Follow-up requested next month.', 'Provided new educational materials.'])}",
                sentiment=random.choice(sentiments),
                follow_up="Next month",
                ai_summary="AI generated summary: Productive discussion about departmental needs."
            )
            db.add(interaction)

        db.commit()
        print("Successfully seeded all healthcare demo data.")

    except Exception as e:
        db.rollback()
        print(f"Error seeding data: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
