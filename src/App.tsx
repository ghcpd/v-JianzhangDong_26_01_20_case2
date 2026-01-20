/**
 * =============================================================================
 * APP COMPONENT
 * =============================================================================
 * 
 * Main application component that orchestrates the Travel Planner.
 * Handles routing between trip list and trip detail views.
 * 
 * Layout Structure:
 * - Header: Logo, tagline, and create trip button
 * - Main Content: Trip list or trip detail view
 * - Footer: Credits and copyright
 * 
 * State Management:
 * - Uses TripContext for global trip state
 * - Local state for view management and modals
 * 
 * =============================================================================
 */

import React, { useState, useEffect } from 'react';
import { TripProvider, useTrips } from './context/TripContext';
import { Trip, TripFormData } from './types';
import { filterAndSortTrips, generateCoverImage } from './utils';
import { Button } from './components/common';
import { TripCard, TripForm, TripFilters, TripDetail, DeleteConfirmDialog } from './components/trip';
import './App.css';

/**
 * Main App Content (must be inside TripProvider)
 */
const AppContent: React.FC = () => {
  // Get trip context
  const {
    state,
    addTrip,
    updateTrip,
    deleteTrip,
    selectTrip,
    setFilters,
    resetFilters,
    addAccommodation,
    updateAccommodation,
    deleteAccommodation,
    addTransportation,
    updateTransportation,
    deleteTransportation,
    addActivity,
    updateActivity,
    deleteActivity,
  } = useTrips();

  // Local UI state
  const [showTripForm, setShowTripForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [tripToEdit, setTripToEdit] = useState<Trip | undefined>(undefined);
  const [tripToDelete, setTripToDelete] = useState<Trip | null>(null);
  const [selectedTripView, setSelectedTripView] = useState<Trip | null>(null);

  // Get filtered and sorted trips
  const filteredTrips = filterAndSortTrips(state.trips, state.filters);

  // Sync selectedTripView with state.trips when trips are updated
  useEffect(() => {
    if (selectedTripView) {
      const updatedTrip = state.trips.find(t => t.id === selectedTripView.id);
      if (updatedTrip) {
        setSelectedTripView(updatedTrip);
      }
    }
  }, [state.trips, selectedTripView]);

  /**
   * Handle creating a new trip
   */
  const handleCreateTrip = () => {
    setTripToEdit(undefined);
    setShowTripForm(true);
  };

  /**
   * Handle editing a trip
   */
  const handleEditTrip = (trip: Trip) => {
    setTripToEdit(trip);
    setShowTripForm(true);
  };

  /**
   * Handle trip form submission
   */
  const handleTripFormSubmit = (data: TripFormData) => {
    if (tripToEdit) {
      updateTrip({
        ...tripToEdit,
        ...data,
        coverImage: data.coverImage || tripToEdit.coverImage || generateCoverImage(data.destination),
      });
    } else {
      addTrip({
        ...data,
        coverImage: data.coverImage || generateCoverImage(data.destination),
      });
    }
    setShowTripForm(false);
    setTripToEdit(undefined);
  };

  /**
   * Handle viewing trip details
   */
  const handleViewTrip = (trip: Trip) => {
    setSelectedTripView(trip);
  };

  /**
   * Handle going back to trip list
   */
  const handleBackToList = () => {
    setSelectedTripView(null);
  };

  /**
   * Handle requesting trip deletion
   */
  const handleRequestDelete = (trip: Trip) => {
    setTripToDelete(trip);
    setShowDeleteConfirm(true);
  };

  /**
   * Handle confirming trip deletion
   */
  const handleConfirmDelete = () => {
    if (tripToDelete) {
      deleteTrip(tripToDelete.id);
      if (selectedTripView?.id === tripToDelete.id) {
        setSelectedTripView(null);
      }
    }
    setShowDeleteConfirm(false);
    setTripToDelete(null);
  };

  // Render trip detail view if a trip is selected
  if (selectedTripView) {
    return (
      <div className="app">
        <TripDetail
          trip={selectedTripView}
          onBack={handleBackToList}
          onEdit={handleEditTrip}
          onAddAccommodation={addAccommodation}
          onUpdateAccommodation={updateAccommodation}
          onDeleteAccommodation={deleteAccommodation}
          onAddTransportation={addTransportation}
          onUpdateTransportation={updateTransportation}
          onDeleteTransportation={deleteTransportation}
          onAddActivity={addActivity}
          onUpdateActivity={updateActivity}
          onDeleteActivity={deleteActivity}
        />
        
        {/* Trip Edit Form */}
        <TripForm
          isOpen={showTripForm}
          onClose={() => setShowTripForm(false)}
          onSubmit={handleTripFormSubmit}
          trip={tripToEdit}
        />
      </div>
    );
  }

  // Render trip list view
  return (
    <div className="app">
      {/* Header */}
      <header className="app__header">
        <div className="app__header-content">
          <div className="app__brand">
            <h1 className="app__logo">
              <span className="app__logo-icon">✈️</span>
              Travel Planner
            </h1>
            <p className="app__tagline">Plan your perfect journey</p>
          </div>
          <Button onClick={handleCreateTrip} icon="➕">
            New Trip
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app__main">
        <div className="app__container">
          {/* Filters */}
          <TripFilters
            filters={state.filters}
            onFiltersChange={setFilters}
            onReset={resetFilters}
          />

          {/* Trip Grid or Empty State */}
          {filteredTrips.length > 0 ? (
            <>
              <div className="app__results-count">
                Showing {filteredTrips.length} {filteredTrips.length === 1 ? 'trip' : 'trips'}
              </div>
              <div className="app__trip-grid">
                {filteredTrips.map(trip => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    onView={handleViewTrip}
                    onDelete={handleRequestDelete}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="app__empty">
              {state.trips.length === 0 ? (
                <>
                  <span className="app__empty-icon">🌍</span>
                  <h2>Start Planning Your Adventure</h2>
                  <p>Create your first trip to begin organizing destinations, accommodations, and activities.</p>
                  <Button onClick={handleCreateTrip} size="large">
                    Create Your First Trip
                  </Button>
                </>
              ) : (
                <>
                  <span className="app__empty-icon">🔍</span>
                  <h2>No trips found</h2>
                  <p>Try adjusting your filters or search query.</p>
                  <Button variant="secondary" onClick={resetFilters}>
                    Clear Filters
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app__footer">
        <div className="app__footer-content">
          <p>✈️ Travel Planner - Plan, Organize, Explore</p>
          <p className="app__copyright">© 2026 Travel Planner. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals */}
      <TripForm
        isOpen={showTripForm}
        onClose={() => setShowTripForm(false)}
        onSubmit={handleTripFormSubmit}
        trip={tripToEdit}
      />

      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleConfirmDelete}
        trip={tripToDelete}
      />
    </div>
  );
};

/**
 * Root App component with provider
 */
const App: React.FC = () => {
  return (
    <TripProvider>
      <AppContent />
    </TripProvider>
  );
};

export default App;
