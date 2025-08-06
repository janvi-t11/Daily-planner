import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { CalendarProps } from '../types';

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateSelect, tasks }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => isSameDay(new Date(task.date), date));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <CalendarIcon className="w-6 h-6 mr-3 text-blue-500" />
          Calendar
        </h2>
        <div className="flex items-center space-x-3">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-blue-50 rounded-full transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <span className="text-lg font-semibold text-gray-700 min-w-[120px] text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-blue-50 rounded-full transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-6">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-500 py-3">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map(day => {
          const dayTasks = getTasksForDate(day);
          const isSelected = isSameDay(day, selectedDate);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isToday = isSameDay(day, new Date());

          return (
            <button
              key={day.toString()}
              onClick={() => onDateSelect(day)}
              className={`
                relative p-3 h-14 text-sm rounded-xl transition-all duration-300 hover:scale-105
                ${isSelected 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-lg' 
                  : isToday 
                    ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 font-semibold border-2 border-blue-300' 
                    : isCurrentMonth 
                      ? 'hover:bg-blue-50 text-gray-800 hover:shadow-md' 
                      : 'text-gray-400 hover:bg-gray-50'
                }
              `}
            >
              <span className="block">{format(day, 'd')}</span>
              
              {/* Task indicators */}
              {dayTasks.length > 0 && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {dayTasks.slice(0, 3).map((task, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} shadow-sm`}
                    />
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="w-2 h-2 rounded-full bg-gray-400 text-xs flex items-center justify-center text-white text-[8px] font-bold">
                      +
                    </div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gradient-to-br from-red-50 to-pink-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {tasks.filter(t => t.priority === 'high').length}
            </div>
            <div className="text-xs text-gray-600">High Priority</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {tasks.filter(t => t.priority === 'medium').length}
            </div>
            <div className="text-xs text-gray-600">Medium Priority</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-3 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {tasks.filter(t => t.priority === 'low').length}
            </div>
            <div className="text-xs text-gray-600">Low Priority</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar; 