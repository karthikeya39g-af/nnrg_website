# NNRG Campus Navigator 🎓🚀

Welcome to the **NNRG Campus Navigator**, a next-generation, AI-powered interactive website built for the Nalla Narasimha Reddy Group of Institutions (NNRG). 

This platform replaces traditional static websites with an immersive 3D experience, smooth animations, and most importantly, an intelligent **AI Chatbot** that can answer natural language questions about the college, placements, and syllabus using RAG (Retrieval-Augmented Generation).

---

## 🌟 Key Features

1. **AI Chatbot (RAG System)**: An intelligent assistant that understands NNRG documents and answers student questions accurately.
2. **Interactive 3D UI**: Built using React Three Fiber to give users a premium, modern feel.
3. **Unified Backend**: A single, clean Python FastAPI server handles everything from AI generation to contact form submissions.
4. **Responsive Design**: Carefully crafted Tailwind CSS styles that look perfect on mobile devices and large desktop monitors alike.

---

## 🏗️ Project Architecture Overview

This project is a **Full-Stack Application** divided into two main parts:

### 1. The Frontend (Next.js)
Located in the root `src/` folder, the frontend is built using **Next.js 14** (App Router). It uses **React** for the UI, **Tailwind CSS** for styling, and **Framer Motion** for animations. The frontend is responsible for rendering the website and sending API requests to the backend.

### 2. The Backend (FastAPI)
Located entirely inside the `backend/` folder, this is a **Python FastAPI** server. It manages two main things:
- **The AI Chatbot**: Connects to an LLM (Ollama) and Vector Database (ChromaDB) to answer user questions.
- **The Database**: Manages an SQLite database that safely stores Contact forms, Applications, and Campus Tour bookings.

---

## 🚀 Getting Started (Step-by-Step Guide)

Follow these steps exactly to run the entire project on your local machine.

### Step 1: Prerequisites
Before you start, ensure you have the following installed on your computer:
- **Node.js** (v18 or higher) - Required for the frontend.
- **Python** (v3.10 or higher) - Required for the backend.
- **Ollama** - Required to run the local AI models (Download from ollama.com).

### Step 2: Clone and Configure Environment Variables
Open your terminal and create a `.env` file in the root directory:
```bash
# In the root folder of the project, create a file named .env
# Open it in VS Code and paste the following:

NEXT_PUBLIC_API_URL=http://127.0.0.1:8008
PORT=3000
```
*Note: `NEXT_PUBLIC_API_URL` tells the frontend exactly where to find the Python backend.*

### Step 3: Start the Backend (FastAPI)
The backend must be running for the chatbot and forms to work. Open a new terminal window:
```bash
cd backend

# Create a virtual environment to hold Python packages
python3 -m venv venv

# Activate the virtual environment
source venv/bin/activate  # (On Windows use: venv\Scripts\activate)

# Install required Python packages
pip install -r requirements.txt

# Start the server on port 8008
uvicorn app.main:app --host 127.0.0.1 --port 8008 --reload
```
You should see a message saying: `Uvicorn running on http://127.0.0.1:8008`.

### Step 4: Start the Frontend (Next.js)
Open a **second** terminal window in the root directory of the project (not the backend folder):
```bash
# Install all required Node.js packages
npm install

# Start the development server
npm run dev
```

### Step 5: View the Website
Open your web browser and navigate to: **[http://localhost:3000](http://localhost:3000)**. 
Congratulations! The NNRG Campus Navigator is now running.

---

## 📂 Project Structure Guide

For anyone looking to understand the code, here is where everything lives:

```text
nnrg-campus-navigator/
├── src/                      # 🎨 FRONTEND CODE LIVES HERE
│   ├── app/                  # Next.js Pages (e.g., page.tsx is the home page)
│   ├── components/           # Reusable UI parts (Header, Footer, Contact form)
│   ├── data/                 # Static TS files holding syllabus/placement info
│   └── services/             # Code that fetches data from our Python backend
│
├── backend/                  # 🧠 BACKEND CODE LIVES HERE (See backend/README.md)
│   ├── app/                  # FastAPI Application Logic
│   ├── data/                 # Raw text data and ChromaDB Vector Store
│   └── requirements.txt      # Python dependencies
│
├── .env                      # Global Environment Variables
├── render.yaml               # Deployment configuration for the backend
├── package.json              # List of frontend dependencies
└── tailwind.config.ts        # Tailwind styling rules and custom colors
```

---

## 📚 Further Reading

To understand specific parts of the project in depth, please read these dedicated guides:
- **[Backend Guide](backend/README.md)**: Deep dive into how the AI and Database work.
- **[API Documentation](API.md)**: Details on exactly what JSON data the backend expects.
- **[Deployment Guide](DEPLOYMENT.md)**: Instructions on how to put this website live on the internet using Vercel and Render.
