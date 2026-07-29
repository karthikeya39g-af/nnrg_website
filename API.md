# NNRG API Documentation

The backend exposes several REST API endpoints through FastAPI.

## Base URL
All API requests should be prefixed with `/api`.
- Local Development: `http://127.0.0.1:8008/api`
- Production: (Your deployed Render URL)

---

## 1. Chatbot Endpoint
### `POST /api/chat`
Handles AI chat interactions via RAG.
- **Request Body**:
  ```json
  {
    "messages": [
      {
        "role": "user",
        "content": "Tell me about the CSE department."
      }
    ]
  }
  ```
- **Response**:
  ```json
  {
    "response": "The CSE department at NNRG..."
  }
  ```

---

## 2. Forms Endpoints

### `POST /api/contact`
Submits a query from the Contact page.
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "I have a question about admissions."
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "id": 1,
    "message": "Message sent successfully"
  }
  ```

### `POST /api/apply`
Submits an application for a course.
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "9876543210",
    "course": "Data Science"
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "id": 2,
    "message": "Application submitted successfully"
  }
  ```

### `POST /api/tour`
Books a campus tour.
- **Request Body**:
  ```json
  {
    "name": "Alice Smith",
    "email": "alice@example.com",
    "date": "2026-08-15"
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "id": 3,
    "message": "Campus tour booked successfully"
  }
  ```

---

## 3. Health Endpoint
### `GET /health`
Checks the server status. (Note: No `/api` prefix)
- **Response**: `200 OK`
  ```json
  {
    "status": "healthy",
    "service": "NNRG Backend",
    "version": "1.0.0"
  }
  ```
