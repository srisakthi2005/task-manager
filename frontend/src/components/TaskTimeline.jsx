function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function TaskTimeline({ task }) {
  return (
    <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-600 space-y-2">
      <div className="flex items-center gap-2">
        <span className="font-medium">📅 Created:</span>
        <span>{formatDate(task.createdAt)}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="font-medium">✏️ Updated:</span>
        <span>{formatDate(task.updatedAt)}</span>
      </div>

      {task.completedAt && (
        <div className="flex items-center gap-2">
          <span className="font-medium">✅ Completed:</span>
          <span>{formatDate(task.completedAt)}</span>
        </div>
      )}
    </div>
  );
}
