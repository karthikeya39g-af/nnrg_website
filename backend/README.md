# 🧠 NNRG Backend Architecture Guide

Welcome to the backend documentation! This guide is written so that any developer, regardless of experience, can understand exactly how the NNRG AI Backend works.

## What is this backend?

This backend is a **Python FastAPI** application. It serves two main purposes:
1. **AI Brain**: It acts as the "brain" for the NNRG chatbot. When a user asks a question on the website, this server searches through NNRG documents (using ChromaDB), passes the relevant info to a local AI model (using Ollama), and streams the answer back to the user. This process is called **RAG (Retrieval-Augmented Generation)**.
2. **Database Manager**: It handles all form submissions from the website (Contact us, Apply for a course, Book a Campus Tour). It receives this data and permanently saves it into an **SQLite Database**.

---

## 📂 Understanding the Code Structure

If you open the `backend/app/` folder, you will see how cleanly the code is organized:

```text
backend/app/
├── api/                  # 🚪 THE DOORS (Endpoints)
│   ├── chat.py           # Handles POST /api/chat (receives questions from users)
│   ├── contact.py        # Handles POST /api/contact (receives contact form data)
│   ├── apply.py          # Handles POST /api/apply (receives admission applications)
│   └── tour.py           # Handles POST /api/tour (receives campus tour bookings)
│
├── database/             # 🗄️ THE FILING CABINET (Storage)
│   ├── database.py       # Connects to SQLite and automatically creates tables
│   └── models.py         # Pydantic models that ensure the incoming data is valid
│
├── services/             # ⚙️ THE ENGINE (Business Logic)
│   └── chat_service.py   # Complex AI logic (Langchain, RAG, ChromaDB connections)
│
└── main.py               # 🚦 THE TRAFFIC COP
                          # The main entry point. It registers all the API doors and 
                          # starts the database when you run the server.
```

---

## 🛠️ How to Setup and Run the Backend

You must run the backend in a "Virtual Environment". This keeps all the Python packages required for this project separate from your computer's global Python packages.

### 1. Open your terminal in the backend folder
```bash
cd backend
```

### 2. Create and Activate the Virtual Environment
```bash
python3 -m venv venv
source venv/bin/activate  # Mac/Linux
# venv\Scripts\activate   # Windows
```
*(You will know it worked if you see `(venv)` at the start of your terminal prompt).*

### 3. Install Required Packages
This will read the `requirements.txt` file and install FastAPI, Uvicorn, Langchain, and everything else needed.
```bash
pip install -r requirements.txt
```

### 4. Start the Server
```bash
# Make sure you are in the backend folder!
cd backend
uvicorn app.main:app --host 127.0.0.1 --port 8008 --reload
```
- `app.main:app`: Tells Uvicorn to look in `app/main.py` for the FastAPI application.
- `--port 8008`: Runs the server on port 8008. (This must match `NEXT_PUBLIC_API_URL` in the frontend `.env`).
- `--reload`: Automatically restarts the server if you change any Python code.

---

## 🗃️ How the Database Works

We use **SQLite**, which is a built-in Python database. You do not need to install MySQL or PostgreSQL! 
When you run the server for the very first time, the code inside `backend/app/database/database.py` will automatically create a file called `messages.db` inside the `backend/` folder.

This file holds three tables:
- `messages`: Stores "Contact Us" submissions.
- `applications`: Stores student applications.
- `tours`: Stores campus tour bookings.

If you ever want to view the data inside `messages.db`, you can use the free **DB Browser for SQLite** software or standard SQLite terminal commands.

---

## 🤖 How the AI RAG System Works

1. **Loading Data**: First, PDF documents and website data about NNRG were processed and converted into mathematical numbers called "Embeddings".
2. **ChromaDB**: These embeddings are stored locally in the `backend/chroma_db/` folder. 
3. **Answering Questions**: When a user asks "Who is the principal?", the `chat_service.py` searches `chroma_db` for text related to "principal", grabs that text, and hands it to the **Ollama** LLM to generate a natural, conversational reply.

---

## 💡 Troubleshooting

- **"Address already in use" Error**: This means another program is already using port 8008. To fix this, you can forcefully stop the process using the port by running this command in a new terminal window:
  ```bash
  lsof -ti:8008 | xargs kill -9
  ```
  After running that, try starting the server again!
- **"ModuleNotFoundError: No module named 'fastapi'"**: You forgot to activate your virtual environment before running the server! Run `source venv/bin/activate`.
- **AI Chatbot is very slow**: The first time you ask a question, the Ollama AI model has to load into your computer's RAM/GPU. Subsequent questions will be much faster. Ensure you have a strong GPU if you are running large LLMs.
- **Automatic Documentation**: Did you know FastAPI generates documentation for you? While the server is running, visit `http://127.0.0.1:8008/docs` in your browser to see a beautiful interface where you can test all APIs visually!
