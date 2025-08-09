import React from 'react';
import { PencilIcon, TrashIcon, CalendarIcon } from '@heroicons/react/24/outline';

const EventList = ({ events, onEditEvent, onDeleteEvent }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };
  
  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
        colors[priority] || 'bg-gray-100 text-gray-800'
      }`}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </span>
    );
  };
  
  const sortedEvents = [...events].sort((a, b) => {
    const dateA = new Date(a.date + ' ' + (a.time || '00:00'));
    const dateB = new Date(b.date + ' ' + (b.time || '00:00'));
    return dateA - dateB;
  });
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 lg:p-6 h-full">
      <div className="flex items-center mb-4 sm:mb-6">
        <CalendarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 mr-2" />
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Scheduled Events</h2>
      </div>
      
      {events.length === 0 ? (
        <div className="text-center py-8 sm:py-12">
          <CalendarIcon className="h-8 w-8 sm:h-12 sm:w-12 text-gray-300 mx-auto mb-3 sm:mb-4" />
          <p className="text-gray-500 text-base sm:text-lg">No events scheduled</p>
          <p className="text-gray-400 text-xs sm:text-sm mt-2">Click on a date to add your first event</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4 max-h-[calc(100vh-180px)] sm:max-h-[calc(100vh-200px)] overflow-y-auto">
          {sortedEvents.map((event) => (
            <div
              key={event.id}
              className={`border-l-4 rounded-lg p-3 sm:p-4 transition-all hover:shadow-md ${
                getPriorityColor(event.priority)
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="font-semibold text-gray-800 text-base sm:text-lg truncate">{event.title}</h3>
                    {getPriorityBadge(event.priority)}
                  </div>
                  
                  {event.description && (
                    <p className="text-gray-600 mb-2 sm:mb-3 text-xs sm:text-sm leading-relaxed">
                      {event.description}
                    </p>
                  )}
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="truncate">{formatDate(event.date)}</span>
                    </div>
                    {event.time && (
                      <div className="flex items-center gap-1">
                        <svg className="h-3 w-3 sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{formatTime(event.time)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 sm:gap-2 ml-2 sm:ml-4 flex-shrink-0">
                  <button
                    onClick={() => onEditEvent(event)}
                    className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit event"
                  >
                    <PencilIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteEvent(event.id)}
                    className="p-1.5 sm:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete event"
                  >
                    <TrashIcon className="h-3 w-3 sm:h-4 sm:w-4" />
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

export default EventList;