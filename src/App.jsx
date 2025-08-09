import React, { useState } from 'react';
import Calendar from './components/Calendar';
import EventList from './components/EventList';
import EventModal from './components/EventModal';
import './App.css';

function App() {
  const [events, setEvents] = useState([
    {
      id: '1',
      title: 'Team Meeting',
      description: 'Weekly team sync and project updates',
      date: '2024-01-15',
      time: '10:00',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Doctor Appointment',
      description: 'Annual health checkup',
      date: '2024-01-15',
      time: '14:30',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Grocery Shopping',
      description: 'Buy weekly groceries',
      date: '2024-01-16',
      time: '18:00',
      priority: 'low'
    }
  ]);
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  
  const handleDateClick = (date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
    setEditingEvent(null);
  };
  
  const handleAddEvent = (eventData) => {
    setEvents(prev => [...prev, eventData]);
  };
  
  const handleEditEvent = (eventData) => {
    if (editingEvent) {
      setEvents(prev => prev.map(event => 
        event.id === eventData.id ? eventData : event
      ));
      setEditingEvent(null);
    } else {
      setEditingEvent(eventData);
    }
  };
  
  const handleDeleteEvent = (eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    setEditingEvent(null);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
    setEditingEvent(null);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-3 h-3 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Calendar Diary</h1>
                <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">Manage your events and schedule</p>
              </div>
            </div>
            <div className="text-xs sm:text-sm text-gray-500">
              {events.length} {events.length === 1 ? 'event' : 'events'}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Event List Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <EventList 
              events={events}
              onEditEvent={handleEditEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          </div>
          
          {/* Calendar */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Calendar 
              events={events}
              onDateClick={handleDateClick}
              selectedDate={selectedDate}
            />
          </div>
        </div>
      </main>
      
      {/* Event Modal */}
      <EventModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedDate={selectedDate}
        events={events}
        onAddEvent={handleAddEvent}
        onEditEvent={handleEditEvent}
        onDeleteEvent={handleDeleteEvent}
        editingEvent={editingEvent}
      />
    </div>
  );
}

export default App;
