from fastapi import APIRouter, HTTPException
from app.database.database import get_db_connection
from app.database.models import Application

router = APIRouter()

@router.post("/apply", status_code=201)
def submit_application(application: Application):
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO applications (name, email, phone, course) VALUES (?, ?, ?, ?)",
                (application.name, application.email, application.phone, application.course)
            )
            conn.commit()
            return {"id": cursor.lastrowid, "message": "Application submitted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to save application")
