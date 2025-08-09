import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Calendar = ({ events, onDateClick, selectedDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };
  
  const formatDateKey = (year, month, day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  
  const getEventsForDate = (day) => {
    const dateKey = formatDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
    return events.filter(event => event.date === dateKey);
  };
  
  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };
  
  const isToday = (day) => {
    const today = new Date();
    return today.getFullYear() === currentDate.getFullYear() &&
           today.getMonth() === currentDate.getMonth() &&
           today.getDate() === day;
  };
  
  const isSelectedDate = (day) => {
    if (!selectedDate) return false;
    const dateKey = formatDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
    return selectedDate === dateKey;
  };
  
  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-16 sm:h-20 lg:h-24 border border-gray-200"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(day);
      const isCurrentDay = isToday(day);
      const isSelected = isSelectedDate(day);
      
      days.push(
        <div
          key={day}
          onClick={() => {
            const dateKey = formatDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
            onDateClick(dateKey);
          }}
          className={`h-16 sm:h-20 lg:h-24 border border-gray-200 p-0.5 sm:p-1 cursor-pointer hover:bg-blue-50 transition-colors ${
            isCurrentDay ? 'bg-blue-100 border-blue-300' : ''
          } ${
            isSelected ? 'bg-blue-200 border-blue-400' : ''
          }`}
        >
          <div className={`text-xs sm:text-sm font-medium ${
            isCurrentDay ? 'text-blue-600' : 'text-gray-700'
          }`}>
            {day}
          </div>
          <div className="mt-0.5 sm:mt-1 space-y-0.5 sm:space-y-1">
            {dayEvents.slice(0, window.innerWidth < 640 ? 1 : 2).map((event, index) => (
              <div
                key={index}
                className={`text-xs px-1 py-0.5 rounded truncate ${
                  event.priority === 'high' ? 'bg-red-200 text-red-800' :
                  event.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                  'bg-green-200 text-green-800'
                }`}
                title={event.title}
              >
                <span className="hidden sm:inline">{event.title}</span>
                <span className="sm:hidden">{event.title.slice(0, 8)}...</span>
              </div>
            ))}
            {dayEvents.length > (window.innerWidth < 640 ? 1 : 2) && (
              <div className="text-xs text-gray-500">+{dayEvents.length - (window.innerWidth < 640 ? 1 : 2)} more</div>
            )}
          </div>
        </div>
      );
    }
    
    return days;
  };
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 lg:p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <button
          onClick={() => navigateMonth(-1)}
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
        </button>
        
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        
        <button
          onClick={() => navigateMonth(1)}
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
        </button>
      </div>
      
      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-0 mb-2">
        {daysOfWeek.map(day => (
          <div key={day} className="h-8 sm:h-10 flex items-center justify-center text-xs sm:text-sm font-medium text-gray-600 border-b border-gray-200">
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.slice(0, 1)}</span>
          </div>
        ))}
      </div>
      
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0">
        {renderCalendarDays()}
      </div>
    </div>
  );
};

export default Calendar;