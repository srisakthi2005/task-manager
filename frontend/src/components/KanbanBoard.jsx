import TaskCard from './TaskCard';

export default function KanbanBoard({ tasks, onStatusChange, onTaskDelete }) {
  const columns = [
    { title: 'Planned', status: 'Planned', bgColor: 'bg-gray-50', borderColor: 'border-gray-300' },
    { title: 'In Progress', status: 'In Progress', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-300' },
    { title: 'Complete', status: 'Complete', bgColor: 'bg-green-50', borderColor: 'border-green-300' }
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map(column => (
        <div key={column.status} className={`${column.bgColor} rounded-lg border-2 ${column.borderColor} p-4 min-h-96`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{column.title}</h3>
          <div className="space-y-3">
            {getTasksByStatus(column.status).length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">No tasks</p>
              </div>
            ) : (
              getTasksByStatus(column.status).map(task => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusChange={onStatusChange}
                  onTaskDelete={onTaskDelete}
                />
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
