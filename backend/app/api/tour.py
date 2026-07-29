from fastapi import APIRouter, HTTPException
from app.database.database import get_db_connection
from app.database.models import TourBooking

router = APIRouter()

@router.post("/tour", status_code=201)
def submit_tour(tour: TourBooking):
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO tours (name, email, date) VALUES (?, ?, ?)",
                (tour.name, tour.email, tour.date)
            )
            conn.commit()
            return {"id": cursor.lastrowid, "message": "Campus tour booked successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to save tour booking")
