/**
 * Main Application Component
 * 
 * This is the root component that manages the overall application state and routing.
 * It handles:
 * - Trip list display with filtering and sorting
 * - Creating new trips
 * - Viewing and editing trip details
 * - Viewing itinerary timeline
 * - Deleting trips with confirmation
 * 
 * State Management:
 * - Uses React hooks (useState, useEffect) for local state
 * - Persists data to localStorage for data persistence across sessions
 * 
 * View States:
 * - 'list': Main trip list view with filters
 * - 'create': Trip creation form
 * - 'details': Trip details with management options
 * - 'itinerary': Visual timeline view
 */

import { useState, useEffect } from 'react';
import { Trip, TripFilter, TripSort, ViewMode } from './types';
import { loadTrips, saveTrips, isPastDate, isUpcomingDate } from './utils/storage';
import TripCard from './components/TripCard';
import TripForm from './components/TripForm';
import TripDetails from './components/TripDetails';
import ItineraryTimeline from './components/ItineraryTimeline';
import TripFilters from './components/TripFilters';
import ConfirmDialog from './components/ConfirmDialog';
import './App.css';

function App() {
  // State management
  const [trips, setTrips] = useState<Trip[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<TripFilter>('all');
  const [sort, setSort] = useState<TripSort>('startDate-asc');
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    trip: Trip | null;
  }>({ isOpen: false, trip: null });

  // Load trips from localStorage on mount
  useEffect(() => {
    const loadedTrips = loadTrips();
    setTrips(loadedTrips);
  }, []);

  // Save trips to localStorage whenever they change
  useEffect(() => {
    saveTrips(trips);
  }, [trips]);

  // Trip CRUD operations
  const handleCreateTrip = (trip: Trip) => {
    setTrips([...trips, trip]);
    setViewMode('list');
    setEditingTrip(null);
  };

  const handleUpdateTrip = (updatedTrip: Trip) => {
    setTrips(trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
    setSelectedTrip(updatedTrip);
  };

  const handleDeleteTrip = (trip: Trip) => {
    setConfirmDialog({ isOpen: true, trip });
  };

  const confirmDelete = () => {
    if (confirmDialog.trip) {
      setTrips(trips.filter((t) => t.id !== confirmDialog.trip!.id));
      setConfirmDialog({ isOpen: false, trip: null });
      if (selectedTrip?.id === confirmDialog.trip.id) {
        setViewMode('list');
        setSelectedTrip(null);
      }
    }
  };

  const cancelDelete = () => {
    setConfirmDialog({ isOpen: false, trip: null });
  };

  // View navigation
  const handleViewTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    setViewMode('details');
  };

  const handleViewItinerary = () => {
    setViewMode('itinerary');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedTrip(null);
    setEditingTrip(null);
  };

  const handleBackToDetails = () => {
    setViewMode('details');
  };

  // Filter and sort trips
  const getFilteredAndSortedTrips = (): Trip[] => {
    let filtered = trips;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((trip) =>
        trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filter === 'upcoming') {
      filtered = filtered.filter((trip) => isUpcomingDate(trip.startDate));
    } else if (filter === 'past') {
      filtered = filtered.filter((trip) => isPastDate(trip.endDate));
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'startDate-asc':
          return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
        case 'startDate-desc':
          return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
        case 'createdAt-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return sorted;
  };

  const filteredTrips = getFilteredAndSortedTrips();

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">✈️ Travel Planner</h1>
          <p className="app-subtitle">Your Personal Trip Organizer</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="container">
          {viewMode === 'list' && (
            <>
              <div className="list-header">
                <h2 className="section-heading">My Trips</h2>
                <button
                  className="btn btn-primary btn-create"
                  onClick={() => setViewMode('create')}
                >
                  + Create New Trip
                </button>
              </div>

              <TripFilters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                filter={filter}
                onFilterChange={setFilter}
                sort={sort}
                onSortChange={setSort}
              />

              {filteredTrips.length === 0 ? (
                <div className="empty-state">
                  {trips.length === 0 ? (
                    <>
                      <div className="empty-icon">🌍</div>
                      <h3>No trips yet!</h3>
                      <p>Start planning your next adventure by creating your first trip.</p>
                      <button
                        className="btn btn-primary"
                        onClick={() => setViewMode('create')}
                      >
                        Create Your First Trip
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="empty-icon">🔍</div>
                      <h3>No trips found</h3>
                      <p>Try adjusting your filters or search query.</p>
                    </>
                  )}
                </div>
              ) : (
                <div className="trip-grid">
                  {filteredTrips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      onView={handleViewTrip}
                      onDelete={handleDeleteTrip}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {viewMode === 'create' && (
            <TripForm
              trip={editingTrip}
              onSave={handleCreateTrip}
              onCancel={handleBackToList}
            />
          )}

          {viewMode === 'details' && selectedTrip && (
            <TripDetails
              trip={selectedTrip}
              onUpdate={handleUpdateTrip}
              onBack={handleBackToList}
              onViewItinerary={handleViewItinerary}
            />
          )}

          {viewMode === 'itinerary' && selectedTrip && (
            <ItineraryTimeline
              trip={selectedTrip}
              onBack={handleBackToDetails}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React + TypeScript | Travel Planner © 2026</p>
      </footer>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title="Delete Trip"
        message={`Are you sure you want to delete the trip to ${confirmDialog.trip?.destination}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default App;
