# Task Manager - Full Stack Application

## Project Overview

**Task Manager** is a clean, modern, and deployment-ready full-stack task management application built for efficient personal task organization. The app allows users to authenticate with Google, create tasks, organize them in a Kanban board, and track their progress with an activity timeline.

This is a production-ready application suitable for a 3-hour assessment round, featuring a responsive UI, secure authentication, and comprehensive task management features.

## Features

### Core Features ✅
- **Google Authentication**: Secure login using Firebase Google Sign-In
- **Task Management**: Create, view, update, and delete tasks
- **Task Status**: Three task states (Planned, In Progress, Complete)
- **Kanban Board**: Visual organization with three columns for different statuses
- **Search & Filter**: Search tasks by title/description and filter by status
- **Activity Timeline**: Track creation time, last update, and completion time for each task
- **User Privacy**: Each user only sees their own tasks
- **Responsive Design**: Clean UI that works on desktop, tablet, and mobile

### User Experience Features 🎨
- Clean and modern interface with Tailwind CSS
- Loading states for better UX
- Error handling and user feedback
- Empty states for guidance
- Activity timeline on each task card
- Quick status updates with dropdown selector
- Task deletion with confirmation

## Tech Stack

### Frontend
- **React.js** (v18.2.0) - UI library
- **Vite** (v4.3.9) - Fast build tool and dev server
- **Tailwind CSS** (v3.3.2) - Utility-first CSS framework
- **React Router DOM** (v6.13.0) - Client-side routing
- **Axios** (v1.4.0) - HTTP client for API calls
- **Firebase** (v9.22.0) - Authentication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** (v4.18.2) - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** (v7.0.0) - MongoDB ODM
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v16.0.3) - Environment variable management

### Authentication
- **Firebase Authentication** - Google Sign-In for frontend
- **Firebase User UID** - Sent to backend for user identification

## Project Structure

```
task-manager/
├── frontend/                    # React + Vite application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── CreateTaskForm.jsx
│   │   │   ├── KanbanBoard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SearchFilter.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskTimeline.jsx
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── firebase/           # Firebase setup
│   │   │   └── config.js
│   │   ├── hooks/              # Custom hooks
│   │   │   └── useAuth.js
│   │   ├── pages/              # Page components
│   │   │   ├── DashboardPage.jsx
│   │   │   └── LoginPage.jsx
│   │   ├── services/           # API services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── backend/                     # Node.js + Express application
    ├── models/
    │   └── Task.js             # MongoDB Task schema
    ├── routes/
    │   └── taskRoutes.js       # Task endpoints
    ├── controllers/
    │   └── taskController.js   # Business logic
    ├── index.js                # Express server
    ├── package.json
    ├── .env.example
    └── .gitignore
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase project with Google authentication enabled
- MongoDB Atlas account

### Backend Setup

#### 1. Navigate to Backend Directory
```bash
cd backend
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Create `.env` File
```bash
# Copy from .env.example
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### 4. Start the Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Or for production
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd frontend
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Create `.env` File
```bash
# Copy from .env.example
cp .env.example .env
```

Edit `.env` with your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-firebase-auth-domain
VITE_FIREBASE_PROJECT_ID=your-firebase-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-firebase-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-firebase-messaging-sender-id
VITE_FIREBASE_APP_ID=your-firebase-app-id
VITE_BACKEND_URL=http://localhost:5000
```

#### 4. Start the Frontend Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173`

#### 5. Build for Production
```bash
npm run build
```

## How to Use

### 1. Login
- Click "Sign in with Google" on the login page
- Authenticate with your Google account
- You'll be redirected to the dashboard

### 2. Create a Task
- Fill in the task title (required)
- Add a description (optional)
- Click "Create Task"
- New tasks appear with "Planned" status

### 3. Manage Tasks
- **View Timeline**: Click "Show Timeline" on any task to see creation, update, and completion dates
- **Change Status**: Use the dropdown on each task card to move it between:
  - Planned
  - In Progress
  - Complete
- **Search**: Use the search bar to find tasks by title or description
- **Filter**: Use the status dropdown to filter tasks by status
- **Delete**: Click the "×" button on a task card to delete it

### 4. Kanban Board
- Tasks are displayed in three columns based on their current status
- Drag-and-drop is not implemented to keep the app stable
- Use status dropdowns to move tasks between columns

### 5. Logout
- Click "Logout" button in the navbar to sign out

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Create Task
```
POST /tasks
Content-Type: application/json

Request Body:
{
  "title": "Task title",
  "description": "Task description",
  "userId": "firebase-user-uid",
  "userEmail": "user@example.com",
  "status": "Planned"
}

Response: 201 Created
{
  "_id": "mongo-object-id",
  "title": "Task title",
  "description": "Task description",
  "status": "Planned",
  "userId": "firebase-user-uid",
  "userEmail": "user@example.com",
  "completedAt": null,
  "createdAt": "2024-01-01T10:00:00.000Z",
  "updatedAt": "2024-01-01T10:00:00.000Z",
  "__v": 0
}
```

#### 2. Get User Tasks
```
GET /tasks/:userId

Response: 200 OK
[
  {
    "_id": "mongo-object-id",
    "title": "Task title",
    "description": "Task description",
    "status": "Planned",
    "userId": "firebase-user-uid",
    "userEmail": "user@example.com",
    "completedAt": null,
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
]
```

#### 3. Update Task Status
```
PATCH /tasks/:taskId/status
Content-Type: application/json

Request Body:
{
  "status": "In Progress"
}

Response: 200 OK
{
  "_id": "mongo-object-id",
  "title": "Task title",
  "description": "Task description",
  "status": "In Progress",
  "userId": "firebase-user-uid",
  "userEmail": "user@example.com",
  "completedAt": null,
  "createdAt": "2024-01-01T10:00:00.000Z",
  "updatedAt": "2024-01-01T10:05:00.000Z"
}
```

#### 4. Delete Task
```
DELETE /tasks/:taskId

Response: 200 OK
{
  "message": "Task deleted successfully"
}
```

## MongoDB Task Model

```javascript
{
  title: String (required),
  description: String,
  status: String (enum: ["Planned", "In Progress", "Complete"], default: "Planned"),
  userId: String (required),
  userEmail: String (required),
  completedAt: Date (null by default),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Important Assumptions

1. **User Privacy**: Each user can only view and manage their own tasks. The backend validates userId on all requests.

2. **Google Authentication Mandatory**: Users must sign in with Google. No email/password authentication is available.

3. **Assessment-Focused Scope**: The app focuses on core assessment requirements:
   - User authentication
   - Task CRUD operations
   - Status management
   - Search and filter
   - Activity timeline

4. **Features Not Included** (Intentionally Excluded):
   - Team collaboration or sharing
   - Due dates or reminders
   - Notifications or email alerts
   - File attachments or uploads
   - Drag-and-drop (kept simple with dropdowns)
   - Tags or categories
   - Subtasks or checklists
   - Comments or activity logs

5. **Status Updates**: When status changes:
   - "updatedAt" is always refreshed
   - "completedAt" is set only when status is "Complete"
   - "completedAt" is cleared if status changes away from "Complete"

6. **Frontend Storage**: Firebase auth state is stored in React Context, not localStorage (more secure for production).

## Known Limitations

1. **No Drag-and-Drop**: Status changes use dropdown selector for stability
2. **No Real-Time Updates**: Tasks require page refresh for changes by other sessions
3. **No Offline Support**: App requires internet connection
4. **No Email Notifications**: No automated email alerts for task updates
5. **Limited Time Zone Support**: Uses browser's local time zone
6. **No Task History**: Previous status changes are not logged in detail

## Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the repository
4. Set Framework to "Vite"
5. Add environment variables from `.env.example`
6. Deploy

```bash
# Or deploy directly via CLI
npm install -g vercel
vercel --prod
```

### Backend Deployment (Render)

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Create new Web Service
4. Connect GitHub repository (backend folder)
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`
7. Add environment variables:
   - MONGODB_URI
   - PORT (leave empty, Render assigns automatically)
   - NODE_ENV=production
   - FRONTEND_URL=your-vercel-frontend-url
8. Deploy

## Environment Variables

### Frontend (.env)
```env
VITE_FIREBASE_API_KEY=              # Firebase API Key
VITE_FIREBASE_AUTH_DOMAIN=          # Firebase Auth Domain
VITE_FIREBASE_PROJECT_ID=           # Firebase Project ID
VITE_FIREBASE_STORAGE_BUCKET=       # Firebase Storage Bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=  # Firebase Messaging Sender ID
VITE_FIREBASE_APP_ID=               # Firebase App ID
VITE_BACKEND_URL=                   # Backend API URL
```

### Backend (.env)
```env
MONGODB_URI=                        # MongoDB Atlas Connection String
PORT=5000                           # Express Server Port
NODE_ENV=development                # Environment (development/production)
FRONTEND_URL=http://localhost:5173  # Frontend URL for CORS
```

## AI Usage Summary

### How AI Was Used
- **Architecture Planning**: Structured the full-stack application with clear separation of concerns
- **Code Generation**: Generated component templates, API routes, and database models
- **Debugging Support**: Helped resolve Firebase configuration and MongoDB connection issues
- **UI/UX Suggestions**: Recommended Tailwind CSS patterns and component structure
- **README Documentation**: Drafted comprehensive setup and deployment instructions

### Manual Review & Corrections
All generated code was manually reviewed and corrected for:
- API route validation and error handling
- Firebase authentication flow and security
- MongoDB connection and schema design
- Status update logic (especially completedAt handling)
- React component lifecycle and state management
- Tailwind CSS styling and responsiveness
- CORS configuration and headers

## Development Notes

### Running Both Services Locally
1. Open two terminal windows
2. In terminal 1: `cd backend && npm run dev`
3. In terminal 2: `cd frontend && npm run dev`
4. Access frontend at `http://localhost:5173`

### Testing the App
1. Sign in with a Google test account
2. Create a task with title "Test Task"
3. Verify task appears with "Planned" status
4. Change status to "In Progress" and verify update
5. Test search by typing in search box
6. Test filter by selecting different statuses
7. Click "Show Timeline" to verify timestamps
8. Mark task as complete and verify completedAt timestamp

### Debugging
- **Frontend**: Open browser DevTools (F12) to see console logs
- **Backend**: Check terminal output for Express and MongoDB logs
- **Firebase**: Verify credentials in Firebase Console
- **MongoDB**: Use MongoDB Atlas UI to verify data

## Performance Considerations

1. **Frontend Optimization**:
   - React components are functional components (modern approach)
   - No unnecessary re-renders with proper state management
   - Tailwind CSS purges unused styles in production

2. **Backend Optimization**:
   - MongoDB queries use userId index for fast lookups
   - CORS only allows specified frontend origin
   - Error handling prevents server crashes

3. **Scalability**:
   - Backend is stateless (can be scaled horizontally)
   - MongoDB Atlas handles database scaling
   - Vercel and Render auto-scale with load

## Security Notes

1. **Authentication**: Firebase handles secure token generation
2. **Authorization**: Backend validates userId on all requests
3. **CORS**: Only allows requests from specified frontend URL
4. **Passwords**: Not stored (Google OAuth handles this)
5. **Environment Variables**: Never commit `.env` files
6. **HTTPS**: Required for production (Vercel and Render enforce this)

## Troubleshooting

### Backend Connection Issues
```bash
# Test MongoDB connection
node -e "console.log(require('mongoose').version)"

# Check if port is in use
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows
```

### Frontend Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Firebase Configuration Issues
- Verify all environment variables are correct
- Check Firebase Console for enabled Google sign-in
- Ensure app domain is whitelisted in Firebase settings

### CORS Errors
- Verify FRONTEND_URL matches actual frontend URL
- Check backend is running before starting frontend

## Future Enhancements (If Time Permits)

1. Task priorities (High, Medium, Low)
2. Due date warnings
3. Recurring tasks
4. Task categories/tags
5. Bulk operations (mark multiple as complete)
6. Export tasks to CSV
7. Dark mode
8. Keyboard shortcuts
9. Undo/Redo functionality
10. Activity log per task

## License

This project is created for assessment purposes.

## Support

For issues or questions:
1. Check this README first
2. Review the code comments
3. Check browser console for error messages
4. Review backend terminal logs

---

**Last Updated**: May 2024  
**Version**: 1.0.0  
**Assessment Ready**: ✅ Yes
