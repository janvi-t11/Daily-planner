export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: number; // in minutes
  priority: 'low' | 'medium' | 'high';
  category: string;
  completed: boolean;
  reminder: ReminderType;
  reminderTime?: string;
}

export type ReminderType = 'none' | '5min' | '15min' | '30min' | '1hour' | '1day';

export interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  tasks: Task[];
}

export interface DailyScheduleProps {
  selectedDate: Date;
  tasks: Task[];
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

export interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, 'id'>) => void;
  onUpdate: (task: Task) => void;
  task?: Task | null;
  selectedDate: Date;
} 