import Task from '../models/Task.js';

// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, userId, userEmail, status } = req.body;

    if (!title || !userId || !userEmail) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const task = new Task({
      title,
      description,
      userId,
      userEmail,
      status: status || 'Planned'
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
};



export const getUserTasks = async (req, res) => {
  try {
    const { userId } = req.params;

    const tasks = userId
      ? await Task.find({ userId }).sort({ createdAt: -1 })
      : await Task.find().sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};


// Update task status
export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!['Planned', 'In Progress', 'Complete'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    task.status = status;

    // Set completedAt when status is Complete
    if (status === 'Complete') {
      task.completedAt = new Date();
    }
    // Clear completedAt if status changes from Complete to another state
    else if (task.completedAt && status !== 'Complete') {
      task.completedAt = null;
    }

    // Update updatedAt timestamp
    task.updatedAt = new Date();

    await task.save();
    res.json(task);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// Delete a task
export const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findByIdAndDelete(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};
