from pydantic import BaseModel, EmailStr
from typing import Optional

class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

class ContactStatusUpdate(BaseModel):
    status: str

class Application(BaseModel):
    name: str
    email: str
    phone: str
    course: str

class TourBooking(BaseModel):
    name: str
    email: str
    date: str
