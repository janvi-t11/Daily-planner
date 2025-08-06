import React from 'react';
import { format } from 'date-fns';
import { Plus, Edit, Trash2, Clock, Tag, Bell, CheckCircle, Circle } from 'lucide-react';
import { DailyScheduleProps } from '../types';

const DailySchedule: React.FC<DailyScheduleProps> = ({
  selectedDate,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleComplete,
}) => {
  const sortedTasks = [...tasks].sort((a, b) => a.time.localeCompare(b.time));

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'High Priority';
      case 'medium': return 'Medium Priority';
      case 'low': return 'Low Priority';
      default: return 'Priority';
    }
  };

  const getReminderText = (reminder: string) => {
    switch (reminder) {
      case 'none': return 'No reminder';
      case '5min': return '5 minutes before';
      case '15min': return '15 minutes before';
      case '30min': return '30 minutes before';
      case '1hour': return '1 hour before';
      case '1day': return '1 day before';
      default: return 'No reminder';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Schedule for {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </h2>
          <p className="text-gray-600 text-sm">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} scheduled
          </p>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {sortedTasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">No tasks scheduled</h3>
          <p className="text-gray-500 mb-4">
            Click "Add Task" to start planning your day
          </p>
          <button
            onClick={onAddTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Add Your First Task
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`border-l-4 rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getPriorityColor(task.priority)} ${
                task.completed ? 'opacity-75' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <button
                      onClick={() => onToggleComplete(task.id)}
                      className="flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400 hover:text-green-500" />
                      )}
                    </button>
                    <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                      {task.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.priority === 'high' ? 'bg-red-100 text-red-800' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {getPriorityText(task.priority)}
                    </span>
                  </div>
                  
                  {task.description && (
                    <p className={`text-sm mb-3 ml-8 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                      {task.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 ml-8">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{task.time} ({task.duration} min)</span>
                    </div>
                    
                    {task.category && (
                      <div className="flex items-center space-x-1">
                        <Tag className="w-4 h-4" />
                        <span>{task.category}</span>
                      </div>
                    )}
                    
                    {task.reminder !== 'none' && (
                      <div className="flex items-center space-x-1">
                        <Bell className="w-4 h-4" />
                        <span>{getReminderText(task.reminder)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => onEditTask(task)}
                    className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                    title="Edit task"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DailySchedule; 