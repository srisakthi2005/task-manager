import { useState } from 'react';
import * as api from '../services/api';
import TaskTimeline from './TaskTimeline';

export default function TaskCard({ task, onStatusChange, onTaskDelete }) {
  const [showTimeline, setShowTimeline] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (newStatus) => {
    try {
      await onStatusChange(task._id, newStatus);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      setDeleting(true);
      await api.deleteTask(task._id);
      onTaskDelete(task._id);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start gap-2 mb-2">
        <h4 className="font-semibold text-gray-800 flex-1 text-sm break-words">{task.title}</h4>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="text-red-500 hover:text-red-700 text-lg flex-shrink-0"
          title="Delete task"
        >
          ×
        </button>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="mb-3">
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 outline-none bg-white"
        >
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Complete">Complete</option>
        </select>
      </div>

      <button
        onClick={() => setShowTimeline(!showTimeline)}
        className="text-xs text-blue-600 hover:text-blue-800 font-medium mb-2"
      >
        {showTimeline ? 'Hide' : 'Show'} Timeline
      </button>

      {showTimeline && <TaskTimeline task={task} />}
    </div>
  );
}
