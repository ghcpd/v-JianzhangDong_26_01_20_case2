/**
 * =============================================================================
 * TRIP CARD COMPONENT
 * =============================================================================
 * 
 * Displays a trip summary in a visually appealing card format.
 * Shows destination, dates, status, and key trip information.
 * 
 * Features:
 * - Cover image with gradient overlay for readability
 * - Status badge (upcoming, ongoing, past)
 * - Quick actions (view, delete)
 * - Responsive design
 * 
 * =============================================================================
 */

import React from 'react';
import { Trip } from '../../../types';
import { formatDate, calculateTripDuration, getTripStatus, getTripStatusLabel } from '../../../utils';
import './TripCard.css';

interface TripCardProps {
  /** Trip data to display */
  trip: Trip;
  /** Click handler to view trip details */
  onView: (trip: Trip) => void;
  /** Click handler to delete trip */
  onDelete: (trip: Trip) => void;
}

/**
 * TripCard displays a summary of a trip with cover image and key details
 */
export const TripCard: React.FC<TripCardProps> = ({ trip, onView, onDelete }) => {
  const status = getTripStatus(trip.startDate, trip.endDate);
  const statusLabel = getTripStatusLabel(trip.startDate, trip.endDate);
  const duration = calculateTripDuration(trip.startDate, trip.endDate);
  
  /**
   * Handle delete button click
   * Prevents event propagation to avoid triggering card click
   */
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(trip);
  };

  return (
    <article className="trip-card" onClick={() => onView(trip)}>
      {/* Cover Image with Gradient Overlay */}
      <div className="trip-card__image-container">
        <img
          src={trip.coverImage}
          alt={trip.destination}
          className="trip-card__image"
          loading="lazy"
        />
        <div className="trip-card__image-overlay" />
        
        {/* Status Badge */}
        <span className={`trip-card__status trip-card__status--${status}`}>
          {statusLabel}
        </span>
        
        {/* Delete Button */}
        <button
          className="trip-card__delete"
          onClick={handleDeleteClick}
          aria-label={`Delete ${trip.title}`}
          title="Delete trip"
        >
          🗑️
        </button>
      </div>

      {/* Card Content */}
      <div className="trip-card__content">
        {/* Destination & Title */}
        <h3 className="trip-card__title">{trip.title}</h3>
        <p className="trip-card__destination">
          <span className="trip-card__icon">📍</span>
          {trip.destination}
        </p>

        {/* Date Range */}
        <div className="trip-card__dates">
          <span className="trip-card__icon">📅</span>
          <span>
            {formatDate(trip.startDate, 'MMM d')} - {formatDate(trip.endDate, 'MMM d, yyyy')}
          </span>
        </div>

        {/* Trip Stats */}
        <div className="trip-card__stats">
          <div className="trip-card__stat">
            <span className="trip-card__stat-value">{duration}</span>
            <span className="trip-card__stat-label">Days</span>
          </div>
          <div className="trip-card__stat">
            <span className="trip-card__stat-value">{trip.activities.length}</span>
            <span className="trip-card__stat-label">Activities</span>
          </div>
          <div className="trip-card__stat">
            <span className="trip-card__stat-value">{trip.accommodations.length}</span>
            <span className="trip-card__stat-label">Stays</span>
          </div>
        </div>

        {/* Description Preview */}
        {trip.description && (
          <p className="trip-card__description">{trip.description}</p>
        )}
      </div>
    </article>
  );
};
