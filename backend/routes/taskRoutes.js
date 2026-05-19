import express from 'express';
import * as taskController from '../controllers/taskController.js';

const router = express.Router();

// Create a new task
router.post('/', taskController.createTask);

// Get all tasks for a user
router.get('/', taskController.getUserTasks);

// get tasks by userId
router.get("/:userId", taskController.getUserTasks);

// Update task status
router.patch('/:taskId/status', taskController.updateTaskStatus);

// Delete a task
router.delete('/:taskId', taskController.deleteTask);

export default router;
