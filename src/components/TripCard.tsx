/**
 * TripCard Component
 * 
 * Displays a single trip in a card format with key information.
 * Used in the trip list view to show a summary of each trip.
 * 
 * Design:
 * - Clean card layout with subtle shadow for depth
 * - Travel-themed accent colors for visual appeal
 * - Responsive hover effects for interactivity
 * - Clear visual hierarchy with destination as primary text
 */

import React from 'react';
import { Trip } from '../types';
import { formatDateRange, calculateDays, isPastDate } from '../utils/storage';

interface TripCardProps {
  trip: Trip;
  onView: (trip: Trip) => void;
  onDelete: (trip: Trip) => void;
}

const TripCard: React.FC<TripCardProps> = ({ trip, onView, onDelete }) => {
  const isPast = isPastDate(trip.endDate);
  const days = calculateDays(trip.startDate, trip.endDate);

  return (
    <div className="trip-card" data-status={isPast ? 'past' : 'upcoming'}>
      <div className="trip-card-header">
        <h3 className="trip-destination">{trip.destination}</h3>
        <span className={`trip-status ${isPast ? 'past' : 'upcoming'}`}>
          {isPast ? 'Past' : 'Upcoming'}
        </span>
      </div>

      <div className="trip-card-body">
        <div className="trip-info">
          <div className="info-item">
            <span className="info-icon">📅</span>
            <span className="info-text">{formatDateRange(trip.startDate, trip.endDate)}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">⏱️</span>
            <span className="info-text">{days} {days === 1 ? 'day' : 'days'}</span>
          </div>
        </div>

        {trip.description && (
          <p className="trip-description">{trip.description}</p>
        )}

        <div className="trip-stats">
          <span className="stat-item">🏨 {trip.accommodations.length}</span>
          <span className="stat-item">✈️ {trip.transportation.length}</span>
          <span className="stat-item">🎯 {trip.activities.length}</span>
        </div>
      </div>

      <div className="trip-card-actions">
        <button 
          className="btn btn-primary" 
          onClick={() => onView(trip)}
        >
          View Details
        </button>
        <button 
          className="btn btn-danger" 
          onClick={() => onDelete(trip)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TripCard;
