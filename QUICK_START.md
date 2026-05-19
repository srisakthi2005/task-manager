# Quick Start Guide

## 5-Minute Setup (Local Development)

### Step 1: Clone/Extract the Project
```bash
cd task-manager
```

### Step 2: Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB Atlas credentials
npm run dev
# Server runs on http://localhost:5000
```

### Step 3: Frontend Setup (New Terminal)
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your Firebase credentials
npm run dev
# App runs on http://localhost:5173
```

### Step 4: Get Firebase Credentials
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Enable Google Authentication
4. Create a web app
5. Copy the config to `frontend/.env`

### Step 5: Setup MongoDB
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Add database user
4. Get connection string
5. Add to `backend/.env` as MONGODB_URI

### Step 6: Login & Test
1. Visit http://localhost:5173
2. Click "Sign in with Google"
3. Create a task
4. Update its status
5. View the timeline

---

## Environment Variables Quick Reference

### Frontend `.env`
```env
# Get from Firebase Console > Project Settings
VITE_FIREBASE_API_KEY=ABC123...
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project-id
VITE_FIREBASE_STORAGE_BUCKET=project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123...
VITE_BACKEND_URL=http://localhost:5000
```

### Backend `.env`
```env
# Get from MongoDB Atlas > Connect > Connection String
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5000 already in use | Change PORT in backend/.env |
| Firebase auth not working | Verify credentials in .env |
| MongoDB connection fails | Check connection string in .env |
| CORS errors | Ensure FRONTEND_URL matches in backend/.env |
| Vite port conflict | Change port in frontend/vite.config.js |

---

## File Structure Overview

```
task-manager/
├── README.md                 ← Full documentation
├── QUICK_START.md           ← This file
├── DEPLOYMENT.md            ← Deployment guide
├── frontend/                ← React + Vite app
│   ├── src/
│   ├── package.json
│   └── .env.example
└── backend/                 ← Express + MongoDB
    ├── models/Task.js
    ├── routes/taskRoutes.js
    ├── controllers/taskController.js
    ├── index.js
    ├── package.json
    └── .env.example
```

---

## Deployment Checklist

- [ ] Frontend built with `npm run build`
- [ ] Backend tested locally with sample data
- [ ] Firebase project created and configured
- [ ] MongoDB Atlas cluster running
- [ ] Environment variables saved securely
- [ ] CORS configured for production domains
- [ ] All tests passed locally
- [ ] README reviewed by assessors

---

**Ready to Start?** Follow the 5 steps above! 🚀
