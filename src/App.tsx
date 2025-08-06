import React, { useState, useEffect, useRef } from 'react';
import { isSameDay, parse, subMinutes, subHours, subDays, format } from 'date-fns';
import Calendar from './components/Calendar';
import DailySchedule from './components/DailySchedule';
import AddTaskModal from './components/AddTaskModal';
import { Task } from './types';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [inAppReminders, setInAppReminders] = useState<string[]>([]);
  const notifiedTaskIds = useRef<Set<string>>(new Set());

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('dailyPlannerTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('dailyPlannerTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  // Reminder notification logic
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      tasks.forEach(task => {
        if (task.completed || !task.reminder || task.reminder === 'none') return;
        try {
          const taskDateTime = parse(`${task.date} ${task.time}`, 'yyyy-MM-dd HH:mm', new Date());
          let reminderTime = taskDateTime;
          switch (task.reminder) {
            case '5min': reminderTime = subMinutes(taskDateTime, 5); break;
            case '15min': reminderTime = subMinutes(taskDateTime, 15); break;
            case '30min': reminderTime = subMinutes(taskDateTime, 30); break;
            case '1hour': reminderTime = subHours(taskDateTime, 1); break;
            case '1day': reminderTime = subDays(taskDateTime, 1); break;
            default: return;
          }
          const timeDiff = Math.abs(now.getTime() - reminderTime.getTime());
          const isReminderDue = timeDiff <= 10000; // 10 seconds window
          if (isReminderDue && !notifiedTaskIds.current.has(task.id)) {
            if ('Notification' in window && notificationPermission === 'granted') {
              new Notification('Task Reminder', {
                body: `${task.title}\nTime: ${format(taskDateTime, 'hh:mm a')}${task.description ? `\n${task.description}` : ''}`,
                icon: '/favicon.ico',
                tag: task.id,
              });
            } else {
              setInAppReminders(reminders => [
                ...reminders,
                `${task.title} at ${format(taskDateTime, 'hh:mm a')}${task.description ? `: ${task.description}` : ''}`
              ]);
            }
            notifiedTaskIds.current.add(task.id);
          }
        } catch (error) {
          // Ignore parse errors
        }
      });
    };
    checkReminders();
    const interval = setInterval(checkReminders, 10000); // check every 10 seconds
    return () => clearInterval(interval);
  }, [tasks, notificationPermission]);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => isSameDay(new Date(task.date), date));
  };

  const requestNotificationPermission = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        setNotificationPermission(permission);
        if (permission === 'granted') {
          alert('Notifications enabled! You will now receive reminders for your tasks.');
        } else if (permission === 'denied') {
          alert('Notifications are blocked. Please enable them in your browser settings for this site.');
        }
      });
    }
  };

  const clearInAppReminder = (idx: number) => {
    setInAppReminders(reminders => reminders.filter((_, i) => i !== idx));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12 animate-fade-in-up">
          <div className="inline-block p-4 rounded-full bg-white/20 backdrop-blur-sm mb-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Daily Planner
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Organize your day with smart scheduling and beautiful reminders
          </p>
          {/* Notification Permission Status */}
          {notificationPermission !== 'granted' && (
            <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 rounded-lg max-w-md mx-auto">
              <p className="text-sm text-yellow-800 mb-2">
                {notificationPermission === 'denied'
                  ? 'Notifications are blocked. Please enable them in your browser settings for this site.'
                  : 'Enable notifications to get task reminders.'}
              </p>
              <button
                onClick={requestNotificationPermission}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded text-sm"
              >
                {notificationPermission === 'denied' ? 'Retry' : 'Enable Notifications'}
              </button>
            </div>
          )}
          {/* In-app Reminders */}
          {inAppReminders.length > 0 && (
            <div className="mt-4 max-w-md mx-auto">
              {inAppReminders.map((msg, idx) => (
                <div key={idx} className="mb-2 p-3 bg-blue-100 border border-blue-300 rounded flex items-center justify-between">
                  <span className="text-blue-900 text-sm">🔔 {msg}</span>
                  <button onClick={() => clearInAppReminder(idx)} className="ml-4 text-blue-700 hover:underline text-xs">Dismiss</button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6 flex justify-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <div className="w-3 h-3 rounded-full priority-high"></div>
              <span>High Priority</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <div className="w-3 h-3 rounded-full priority-medium"></div>
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <div className="w-3 h-3 rounded-full priority-low"></div>
              <span>Low Priority</span>
            </div>
          </div>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {/* Calendar Section */}
          <div className="lg:col-span-1">
            <Calendar
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              tasks={tasks}
            />
          </div>
          {/* Daily Schedule Section */}
          <div className="lg:col-span-2">
            <DailySchedule
              selectedDate={selectedDate}
              tasks={getTasksForDate(selectedDate)}
              onAddTask={() => setIsModalOpen(true)}
              onEditTask={openEditModal}
              onDeleteTask={deleteTask}
              onToggleComplete={toggleTaskComplete}
            />
          </div>
        </div>
        {/* Add/Edit Task Modal */}
        {isModalOpen && (
          <AddTaskModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setEditingTask(null);
            }}
            onAdd={addTask}
            onUpdate={updateTask}
            task={editingTask}
            selectedDate={selectedDate}
          />
        )}
      </div>
    </div>
  );
}

export default App; 