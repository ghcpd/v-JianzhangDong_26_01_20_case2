/**
 * ItineraryTimeline Component
 * 
 * Displays a visual timeline/daily breakdown of the trip.
 * Shows all activities, accommodations, and transportation organized by date.
 * 
 * Design:
 * - Timeline layout with date markers
 * - Color-coded items by type
 * - Chronological ordering for easy reading
 */

import React from 'react';
import { Trip } from '../types';
import { formatDate } from '../utils/storage';

interface ItineraryTimelineProps {
  trip: Trip;
  onBack: () => void;
}

interface TimelineItem {
  date: string;
  items: {
    type: 'activity' | 'accommodation' | 'transportation';
    time?: string;
    title: string;
    details?: string;
  }[];
}

const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ trip, onBack }) => {
  // Build timeline data structure
  const buildTimeline = (): TimelineItem[] => {
    const timelineMap = new Map<string, TimelineItem['items']>();

    // Add activities
    trip.activities.forEach((activity) => {
      if (!timelineMap.has(activity.date)) {
        timelineMap.set(activity.date, []);
      }
      timelineMap.get(activity.date)!.push({
        type: 'activity',
        time: activity.time,
        title: activity.name,
        details: activity.location ? `📍 ${activity.location}` : undefined,
      });
    });

    // Add accommodations (check-in dates)
    trip.accommodations.forEach((accommodation) => {
      if (!timelineMap.has(accommodation.checkIn)) {
        timelineMap.set(accommodation.checkIn, []);
      }
      timelineMap.get(accommodation.checkIn)!.push({
        type: 'accommodation',
        title: `Check-in: ${accommodation.name}`,
        details: accommodation.address,
      });

      if (!timelineMap.has(accommodation.checkOut)) {
        timelineMap.set(accommodation.checkOut, []);
      }
      timelineMap.get(accommodation.checkOut)!.push({
        type: 'accommodation',
        title: `Check-out: ${accommodation.name}`,
      });
    });

    // Add transportation
    trip.transportation.forEach((transport) => {
      if (!timelineMap.has(transport.departureDate)) {
        timelineMap.set(transport.departureDate, []);
      }
      timelineMap.get(transport.departureDate)!.push({
        type: 'transportation',
        time: transport.departureTime,
        title: `${transport.type.charAt(0).toUpperCase() + transport.type.slice(1)}: ${transport.from} → ${transport.to}`,
        details: transport.confirmationNumber ? `🎫 ${transport.confirmationNumber}` : undefined,
      });
    });

    // Convert to sorted array
    const timeline: TimelineItem[] = Array.from(timelineMap.entries())
      .map(([date, items]) => ({
        date,
        items: items.sort((a, b) => {
          if (a.time && b.time) return a.time.localeCompare(b.time);
          if (a.time) return -1;
          if (b.time) return 1;
          return 0;
        }),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return timeline;
  };

  const timeline = buildTimeline();

  const getItemIcon = (type: 'activity' | 'accommodation' | 'transportation'): string => {
    switch (type) {
      case 'activity':
        return '🎯';
      case 'accommodation':
        return '🏨';
      case 'transportation':
        return '✈️';
    }
  };

  return (
    <div className="itinerary-timeline">
      <div className="timeline-header">
        <button className="btn btn-back" onClick={onBack}>
          ← Back to Details
        </button>
        <h2 className="timeline-title">Itinerary: {trip.destination}</h2>
      </div>

      <div className="timeline-meta">
        <p className="meta-item">📅 {formatDate(trip.startDate)} - {formatDate(trip.endDate)}</p>
      </div>

      {timeline.length === 0 ? (
        <div className="empty-timeline">
          <p>No itinerary items yet. Add activities, accommodations, or transportation to see your timeline!</p>
        </div>
      ) : (
        <div className="timeline">
          {timeline.map((day, index) => (
            <div key={day.date} className="timeline-day">
              <div className="day-marker">
                <div className="day-date">
                  <span className="day-label">Day {index + 1}</span>
                  <span className="date-label">{formatDate(day.date)}</span>
                </div>
              </div>

              <div className="day-items">
                {day.items.map((item, itemIndex) => (
                  <div key={itemIndex} className={`timeline-item item-${item.type}`}>
                    <div className="item-marker">
                      <span className="item-icon">{getItemIcon(item.type)}</span>
                    </div>
                    <div className="item-content">
                      {item.time && <span className="item-time">{item.time}</span>}
                      <h4 className="item-title">{item.title}</h4>
                      {item.details && <p className="item-details">{item.details}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItineraryTimeline;
