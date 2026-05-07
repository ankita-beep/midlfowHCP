from app.database import SessionLocal
from app.models import models

def seed_test_user():
    db = SessionLocal()
    try:
        # Check if user already exists
        test_user = db.query(models.User).filter(models.User.email == "test@example.com").first()
        if not test_user:
            new_user = models.User(
                email="test@example.com",
                name="Test Manager",
                hashed_password="password123notreallyhashed",
                role="admin"
            )
            db.add(new_user)
            db.commit()
            print("Successfully created test user: test@example.com / password123")
        else:
            print("Test user already exists.")
    except Exception as e:
        print(f"Error seeding user: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_test_user()
