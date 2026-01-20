/**
 * =============================================================================
 * ITINERARY TIMELINE COMPONENT
 * =============================================================================
 * 
 * Visual timeline showing the day-by-day breakdown of a trip.
 * Displays activities, accommodations, and transportation for each day.
 * 
 * Features:
 * - Day-by-day vertical timeline
 * - Visual indicators for travel days
 * - Activity cards with category colors
 * - Accommodation and transport highlights
 * 
 * =============================================================================
 */

import React from 'react';
import { Trip, ItineraryDay } from '../../../types';
import { generateItinerary, formatDate, formatTime } from '../../../utils';
import { ACTIVITY_CATEGORY_COLORS, TRANSPORTATION_ICONS, ACCOMMODATION_ICONS } from '../../../types';
import './ItineraryTimeline.css';

interface ItineraryTimelineProps {
  /** Trip to generate itinerary for */
  trip: Trip;
}

/**
 * ItineraryTimeline component - Visual day-by-day trip breakdown
 */
export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ trip }) => {
  const itinerary: ItineraryDay[] = generateItinerary(trip);

  if (itinerary.length === 0) {
    return (
      <div className="itinerary-timeline__empty">
        <span className="itinerary-timeline__empty-icon">📅</span>
        <p>No itinerary to display</p>
      </div>
    );
  }

  return (
    <div className="itinerary-timeline">
      <h2 className="itinerary-timeline__title">Your Trip Itinerary</h2>
      <p className="itinerary-timeline__subtitle">
        {itinerary.length} days of adventure from {formatDate(trip.startDate, 'MMM d')} to {formatDate(trip.endDate, 'MMM d, yyyy')}
      </p>

      <div className="itinerary-timeline__days">
        {itinerary.map((day, index) => (
          <div 
            key={day.date} 
            className={`itinerary-day ${day.isTravelDay ? 'itinerary-day--travel' : ''}`}
          >
            {/* Day Header */}
            <div className="itinerary-day__header">
              <div className="itinerary-day__marker">
                <span className="itinerary-day__number">{day.dayNumber}</span>
                {index < itinerary.length - 1 && <div className="itinerary-day__line" />}
              </div>
              <div className="itinerary-day__date">
                <h3>{formatDate(day.date, 'EEEE')}</h3>
                <span>{formatDate(day.date, 'MMMM d, yyyy')}</span>
                {day.isTravelDay && <span className="itinerary-day__badge">✈️ Travel Day</span>}
              </div>
            </div>

            {/* Day Content */}
            <div className="itinerary-day__content">
              {/* Transportation */}
              {day.transportation.length > 0 && (
                <div className="itinerary-day__section">
                  {day.transportation.map(trans => (
                    <div key={trans.id} className="itinerary-event itinerary-event--transport">
                      <span className="itinerary-event__icon">{TRANSPORTATION_ICONS[trans.type]}</span>
                      <div className="itinerary-event__details">
                        <h4>{trans.from} → {trans.to}</h4>
                        <p>
                          {trans.departureDate === day.date && (
                            <>Departs {formatTime(trans.departureTime)}</>
                          )}
                          {trans.arrivalDate === day.date && trans.departureDate !== day.date && (
                            <>Arrives {formatTime(trans.arrivalTime)}</>
                          )}
                          {trans.departureDate === day.date && trans.arrivalDate === day.date && (
                            <> • Arrives {formatTime(trans.arrivalTime)}</>
                          )}
                        </p>
                        {trans.notes && <p className="itinerary-event__notes">{trans.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Activities */}
              {day.activities.length > 0 ? (
                <div className="itinerary-day__section">
                  {day.activities.map(activity => (
                    <div key={activity.id} className="itinerary-event itinerary-event--activity">
                      <div 
                        className="itinerary-event__time-badge"
                        style={{ backgroundColor: ACTIVITY_CATEGORY_COLORS[activity.category] }}
                      >
                        {formatTime(activity.startTime)}
                      </div>
                      <div className="itinerary-event__details">
                        <h4>{activity.name}</h4>
                        <p className="itinerary-event__meta">
                          <span className="itinerary-event__category" style={{ color: ACTIVITY_CATEGORY_COLORS[activity.category] }}>
                            {activity.category}
                          </span>
                          <span>•</span>
                          <span>{formatTime(activity.startTime)} - {formatTime(activity.endTime)}</span>
                        </p>
                        <p className="itinerary-event__location">📍 {activity.location}</p>
                        {activity.notes && <p className="itinerary-event__notes">{activity.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="itinerary-day__no-activities">
                  <p>No activities planned for this day</p>
                </div>
              )}

              {/* Accommodation */}
              {day.accommodation && (
                <div className="itinerary-day__accommodation">
                  <span className="itinerary-day__accommodation-icon">
                    {ACCOMMODATION_ICONS[day.accommodation.type]}
                  </span>
                  <div className="itinerary-day__accommodation-info">
                    <span className="itinerary-day__accommodation-label">Staying at</span>
                    <span className="itinerary-day__accommodation-name">{day.accommodation.name}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
