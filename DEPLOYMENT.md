# Deployment Guide

## Production Deployment

### Frontend Deployment (Vercel)

#### Option 1: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Go to [vercel.com](https://vercel.com) and Sign In**

3. **Import Project**
   - Click "New Project"
   - Select your repository
   - Choose "Frontend" folder as root

4. **Configure**
   - Framework: Vite
   - Build Command: `npm run build`
   - Install Command: `npm install`
   - Environment: Production

5. **Add Environment Variables**
   - Click "Environment Variables"
   - Add all variables from `frontend/.env.example`:
     ```
     VITE_FIREBASE_API_KEY
     VITE_FIREBASE_AUTH_DOMAIN
     VITE_FIREBASE_PROJECT_ID
     VITE_FIREBASE_STORAGE_BUCKET
     VITE_FIREBASE_MESSAGING_SENDER_ID
     VITE_FIREBASE_APP_ID
     VITE_BACKEND_URL=https://your-backend-url.onrender.com
     ```

6. **Deploy** - Click "Deploy"

#### Option 2: Deploy via CLI

```bash
cd frontend
npm install -g vercel
vercel --prod
```

---

### Backend Deployment (Render)

#### Step 1: Prepare Code

```bash
# Make sure .env is in .gitignore (not committed)
cat backend/.gitignore
# Should include: .env

# Commit code
cd backend
git add .
git commit -m "Backend deployment"
```

#### Step 2: Create Render Service

1. Go to [render.com](https://render.com) and Sign Up
2. Click "Create +" → "Web Service"
3. Select "Deploy an existing service from a repository"
4. Connect your GitHub account
5. Select the repository

#### Step 3: Configure Service

Fill in the following:

| Field | Value |
|-------|-------|
| Name | `task-manager-api` |
| Environment | `Node` |
| Region | `Oregon (us-west)` |
| Branch | `main` |
| Build Command | `npm install` |
| Start Command | `node index.js` |

#### Step 4: Add Environment Variables

Click "Environment" and add:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority
PORT=
NODE_ENV=production
FRONTEND_URL=https://your-vercel-app.vercel.app
```

#### Step 5: Deploy

- Click "Create Web Service"
- Render will deploy automatically
- Get your URL from the dashboard

---

### Firebase Configuration for Production

1. **Go to Firebase Console**
2. **Project Settings → General**
3. **Add your production domain to authorized domains:**
   - https://your-vercel-app.vercel.app
   - Add both www and non-www versions

4. **Authentication → Sign-in method**
   - Ensure Google is enabled
   - Add authorized redirect URIs

5. **CORS Configuration**
   - Update `backend/.env`:
     ```
     FRONTEND_URL=https://your-vercel-app.vercel.app
     ```
   - Update `frontend/.env`:
     ```
     VITE_BACKEND_URL=https://your-backend-url.onrender.com
     ```

---

### MongoDB Atlas for Production

1. **Create a dedicated production cluster**
   - Go to MongoDB Atlas Dashboard
   - Create new cluster with:
     - Cluster name: `task-manager-prod`
     - Tier: M0 (free) or M1+ for production
     - Region: Same as backend for performance

2. **Create production database user**
   - Go to Database Access
   - Click "Add New Database User"
   - Create strong password
   - Select "Read and write to any database"

3. **Get connection string**
   - Cluster → Connect → Drivers
   - Copy connection string
   - Replace username and password
   - Update `backend/.env`:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority
     ```

4. **Whitelist IP Addresses**
   - Go to Network Access
   - Add Render IP ranges (check Render docs for current IPs)
   - Or allow access from anywhere (0.0.0.0/0) for ease

---

### Testing Production Deployment

1. **Test Frontend**
   ```bash
   # Visit https://your-vercel-app.vercel.app
   # Test Google login
   # Create a task
   # Verify task appears in Kanban board
   ```

2. **Test Backend**
   ```bash
   curl https://your-backend-url.onrender.com/api/health
   # Should return: {"status":"Server is running"}
   ```

3. **End-to-End Test**
   - Sign in with Google
   - Create task
   - Update status
   - Search tasks
   - View timeline
   - Logout

---

### Environment Variables Checklist

#### Frontend (Vercel)
- [ ] VITE_FIREBASE_API_KEY
- [ ] VITE_FIREBASE_AUTH_DOMAIN
- [ ] VITE_FIREBASE_PROJECT_ID
- [ ] VITE_FIREBASE_STORAGE_BUCKET
- [ ] VITE_FIREBASE_MESSAGING_SENDER_ID
- [ ] VITE_FIREBASE_APP_ID
- [ ] VITE_BACKEND_URL (production backend URL)

#### Backend (Render)
- [ ] MONGODB_URI (production database)
- [ ] NODE_ENV=production
- [ ] FRONTEND_URL (production frontend URL)

#### Firebase Console
- [ ] Google authentication enabled
- [ ] Authorized domains updated
- [ ] Firebase config exported to .env

---

### Monitoring & Debugging

#### Vercel Dashboard
- **Deployments**: View deployment history
- **Logs**: Check real-time logs for errors
- **Metrics**: Monitor performance
- **Settings**: Manage environment variables

#### Render Dashboard
- **Logs**: View application and build logs
- **Metrics**: Monitor CPU, memory, bandwidth
- **Settings**: Update environment variables
- **Redirects**: Configure custom domains

#### Firebase Console
- **Authentication**: Monitor sign-in activity
- **Database**: View stored tasks
- **Rules**: Configure security (default is open for development)

---

### Production Security Checklist

- [ ] All `.env` files are in `.gitignore`
- [ ] No secrets committed to GitHub
- [ ] MongoDB user has limited permissions
- [ ] Firebase rules are reviewed (set to require auth)
- [ ] CORS only allows production domains
- [ ] HTTPS is enabled (automatic with Vercel/Render)
- [ ] Environment variables are secure and not exposed in frontend

---

### Rollback Procedure

#### Vercel Rollback
1. Go to Deployments
2. Find previous stable deployment
3. Click three dots → "Redeploy"

#### Render Rollback
1. Go to Deploy History
2. Select previous working deployment
3. Click "Rollback"

---

### Custom Domain Setup

#### Vercel
1. Go to Project Settings → Domains
2. Add your domain (e.g., tasks.mycompany.com)
3. Follow DNS configuration instructions
4. Wait for DNS propagation

#### Render
1. Go to Settings → Custom Domain
2. Add your domain
3. Follow DNS CNAME instructions
4. Point to Render's load balancer

---

### Performance Optimization

#### Frontend
```bash
# Analyze bundle size
npm run build
npm install -g serve
serve dist

# Check for unused code
npm install --save-dev bundle-analyzer
```

#### Backend
```bash
# Monitor performance
# Add APM (New Relic, DataDog) if needed

# Database optimization
# Create indexes on frequently queried fields
# Example: userId is already indexed via find()
```

---

### Troubleshooting Production Issues

| Issue | Solution |
|-------|----------|
| Firebase auth not working | Check authorized domains in Firebase |
| Tasks not loading | Verify MongoDB connection string |
| CORS errors | Update FRONTEND_URL in backend .env |
| 502 Bad Gateway | Check Render logs for backend errors |
| White screen | Check browser console for frontend errors |
| Slow loading | Optimize MongoDB queries, add caching |

---

## Cost Estimation (Monthly)

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel (Frontend) | Included | $0 |
| Render (Backend) | 750 hours/month | $0-7 |
| MongoDB Atlas | 512MB | $0-57 |
| Firebase | Auth free | $0 |
| **Total** | | **$0-64** |

---

**Deployment Complete!** Your app is now live in production. 🚀
