# API Testing Guide

## Using Postman or curl

### Prerequisites
- Backend running on http://localhost:5000
- MongoDB connected
- A valid Firebase user ID

---

## Test Cases

### 1. Health Check

**Endpoint:** `GET /api/health`

```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "Server is running"
}
```

---

### 2. Create Task

**Endpoint:** `POST /api/tasks`

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn React",
    "description": "Complete React tutorial and build a sample app",
    "userId": "user-123",
    "userEmail": "user@example.com",
    "status": "Planned"
  }'
```

**Expected Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn React",
  "description": "Complete React tutorial and build a sample app",
  "status": "Planned",
  "userId": "user-123",
  "userEmail": "user@example.com",
  "completedAt": null,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z",
  "__v": 0
}
```

---

### 3. Get All Tasks for a User

**Endpoint:** `GET /api/tasks/:userId`

```bash
curl http://localhost:5000/api/tasks/user-123
```

**Expected Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Learn React",
    "description": "Complete React tutorial and build a sample app",
    "status": "Planned",
    "userId": "user-123",
    "userEmail": "user@example.com",
    "completedAt": null,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Build Task Manager",
    "description": "Create a full-stack task management application",
    "status": "In Progress",
    "userId": "user-123",
    "userEmail": "user@example.com",
    "completedAt": null,
    "createdAt": "2024-01-15T11:00:00.000Z",
    "updatedAt": "2024-01-15T11:15:00.000Z"
  }
]
```

---

### 4. Update Task Status

**Endpoint:** `PATCH /api/tasks/:taskId/status`

#### Update to "In Progress"
```bash
curl -X PATCH http://localhost:5000/api/tasks/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -d '{"status": "In Progress"}'
```

**Expected Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn React",
  "description": "Complete React tutorial and build a sample app",
  "status": "In Progress",
  "userId": "user-123",
  "userEmail": "user@example.com",
  "completedAt": null,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z"
}
```

#### Update to "Complete"
```bash
curl -X PATCH http://localhost:5000/api/tasks/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Complete"}'
```

**Expected Response:** `200 OK` (Note: completedAt is now set)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Learn React",
  "description": "Complete React tutorial and build a sample app",
  "status": "Complete",
  "userId": "user-123",
  "userEmail": "user@example.com",
  "completedAt": "2024-01-15T12:00:00.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T12:00:00.000Z"
}
```

---

### 5. Delete Task

**Endpoint:** `DELETE /api/tasks/:taskId`

```bash
curl -X DELETE http://localhost:5000/api/tasks/507f1f77bcf86cd799439011
```

**Expected Response:** `200 OK`
```json
{
  "message": "Task deleted successfully"
}
```

---

## Error Test Cases

### Invalid Status Update

```bash
curl -X PATCH http://localhost:5000/api/tasks/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Invalid"}'
```

**Expected Response:** `400 Bad Request`
```json
{
  "error": "Invalid status"
}
```

### Missing Required Field

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Task without title"
  }'
```

**Expected Response:** `400 Bad Request`
```json
{
  "error": "Missing required fields"
}
```

### Task Not Found

```bash
curl -X PATCH http://localhost:5000/api/tasks/invalid-id/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Complete"}'
```

**Expected Response:** `404 Not Found`
```json
{
  "error": "Task not found"
}
```

---

## Postman Collection

Create a Postman collection with these requests:

### Environment Variables
```json
{
  "base_url": "http://localhost:5000/api",
  "user_id": "user-123",
  "user_email": "user@example.com",
  "task_id": "507f1f77bcf86cd799439011"
}
```

### Requests

1. **Health Check**
   - Method: GET
   - URL: `{{base_url}}/health`

2. **Create Task**
   - Method: POST
   - URL: `{{base_url}}/tasks`
   - Body:
     ```json
     {
       "title": "New Task",
       "description": "Task description",
       "userId": "{{user_id}}",
       "userEmail": "{{user_email}}",
       "status": "Planned"
     }
     ```

3. **Get User Tasks**
   - Method: GET
   - URL: `{{base_url}}/tasks/{{user_id}}`

4. **Update Status to In Progress**
   - Method: PATCH
   - URL: `{{base_url}}/tasks/{{task_id}}/status`
   - Body:
     ```json
     {
       "status": "In Progress"
     }
     ```

5. **Update Status to Complete**
   - Method: PATCH
   - URL: `{{base_url}}/tasks/{{task_id}}/status`
   - Body:
     ```json
     {
       "status": "Complete"
     }
     ```

6. **Delete Task**
   - Method: DELETE
   - URL: `{{base_url}}/tasks/{{task_id}}`

---

## Frontend Integration Testing

### Manual Testing Checklist

- [ ] **Login**
  - [ ] Click "Sign in with Google"
  - [ ] Successfully authenticate
  - [ ] Redirected to dashboard

- [ ] **Create Task**
  - [ ] Fill task title
  - [ ] Add description (optional)
  - [ ] Click "Create Task"
  - [ ] New task appears in Planned column
  - [ ] Check browser network tab for POST request

- [ ] **View Tasks**
  - [ ] Load dashboard
  - [ ] All tasks appear in correct columns
  - [ ] Tasks filtered by userId
  - [ ] Check network tab for GET request

- [ ] **Update Status**
  - [ ] Change task status via dropdown
  - [ ] Task moves to correct column
  - [ ] updatedAt timestamp updates
  - [ ] Check network tab for PATCH request

- [ ] **Complete Task**
  - [ ] Move task to Complete
  - [ ] Click "Show Timeline"
  - [ ] Verify completedAt timestamp appears
  - [ ] Move back to Planned
  - [ ] Verify completedAt clears

- [ ] **Search & Filter**
  - [ ] Search by task title
  - [ ] Search by description
  - [ ] Filter by status
  - [ ] Combine search + filter

- [ ] **Delete Task**
  - [ ] Click delete button (×)
  - [ ] Confirm deletion
  - [ ] Task removed from list
  - [ ] Check network tab for DELETE request

- [ ] **Logout**
  - [ ] Click "Logout" button
  - [ ] Redirected to login page
  - [ ] Cannot access dashboard without login

---

## Performance Testing

### Backend Response Times

```bash
# Measure response time for creating a task
time curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","userId":"user-123","userEmail":"user@example.com"}'

# Measure response time for fetching tasks (1000 tasks)
time curl http://localhost:5000/api/tasks/user-123
```

**Expected Results:**
- Create task: < 500ms
- Fetch tasks: < 1000ms (with 1000 tasks)

---

## Database Verification

### Check MongoDB Data

Using MongoDB Compass or Atlas:

```javascript
// View all tasks for a user
db.tasks.find({ userId: "user-123" })

// Count tasks by status
db.tasks.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Find completed tasks
db.tasks.find({ completedAt: { $exists: true, $ne: null } })
```

---

## Debugging Tips

### Frontend Console
- Check for JavaScript errors
- Verify Firebase auth token in localStorage
- Monitor network requests (DevTools → Network tab)

### Backend Console
- Check for MongoDB connection errors
- Monitor API request logs
- Verify CORS headers

### MongoDB Atlas
- Monitor query performance
- Check for connection issues
- Review data storage

---

**All tests passing?** Your app is ready for deployment! 🎉
