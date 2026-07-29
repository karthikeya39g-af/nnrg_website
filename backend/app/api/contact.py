from fastapi import APIRouter, HTTPException
from app.database.database import get_db_connection
from app.database.models import ContactMessage, ContactStatusUpdate

router = APIRouter()

@router.post("/contact", status_code=201)
def submit_contact(contact: ContactMessage):
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
                (contact.name, contact.email, contact.message)
            )
            conn.commit()
            return {"id": cursor.lastrowid, "message": "Message sent successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to save message")

@router.get("/contact")
def get_contacts():
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM messages ORDER BY created_at DESC")
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to retrieve messages")

@router.put("/contact/{msg_id}")
def update_contact_status(msg_id: int, status_update: ContactStatusUpdate):
    try:
        with get_db_connection() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "UPDATE messages SET status = ? WHERE id = ?",
                (status_update.status, msg_id)
            )
            conn.commit()
            if cursor.rowcount == 0:
                raise HTTPException(status_code=404, detail="Message not found")
            return {"message": "Message updated successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to update message")
