# Deployment Guide

This guide explains how to deploy the NNRG Campus Navigator frontend and unified FastAPI backend.

## 1. Backend Deployment (Render)

The backend is configured to be deployed on Render using the provided `render.yaml`.

### Steps:
1. Connect your GitHub repository to Render.
2. In the Render Dashboard, create a new "Blueprint Instance" and select this repository.
3. Render will automatically read the `render.yaml` file and set up a **Python Web Service** named `nnrg-fastapi-backend`.
4. Render will automatically attach a persistent disk (`sqlite-data`) to store the SQLite database (`messages.db`) securely across deployments.
5. Set any necessary environment variables in the Render Dashboard (e.g., `HF_TOKEN`).

### Production Considerations:
- Ensure CORS in `backend/app/main.py` is updated to include only the production frontend URL (`https://nnrg-campus-navigator.vercel.app`) instead of `*` for security.
- The SQLite database is lightweight and suitable for the current load. For high traffic, consider migrating to PostgreSQL.

---

## 2. Frontend Deployment (Vercel)

The frontend is built with Next.js and is optimized for deployment on Vercel.

### Steps:
1. Push your code to GitHub.
2. Log into Vercel and click "Add New Project".
3. Import the repository. Vercel will automatically detect the Next.js framework.
4. **Environment Variables**:
   In the Vercel deployment settings, add the following environment variable:
   - `NEXT_PUBLIC_API_URL`: Set this to your deployed Render backend URL (e.g., `https://nnrg-fastapi-backend.onrender.com`).
5. Click **Deploy**.

Vercel will handle the build process, and your frontend will be live shortly!
