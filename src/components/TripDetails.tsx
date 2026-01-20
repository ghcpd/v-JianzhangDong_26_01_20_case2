/**
 * TripDetails Component
 * 
 * Displays complete trip information with tabs for different sections.
 * Allows users to manage activities, accommodations, and transportation.
 * 
 * Design:
 * - Tabbed interface for organized content
 * - Add/Edit/Delete functionality for each section
 * - Form inputs inline with list items for quick editing
 */

import React, { useState } from 'react';
import { Trip, Activity, Accommodation, Transportation } from '../types';
import { generateId, formatDate } from '../utils/storage';

interface TripDetailsProps {
  trip: Trip;
  onUpdate: (trip: Trip) => void;
  onBack: () => void;
  onViewItinerary: () => void;
}

type TabType = 'activities' | 'accommodations' | 'transportation';

const TripDetails: React.FC<TripDetailsProps> = ({ trip, onUpdate, onBack, onViewItinerary }) => {
  const [activeTab, setActiveTab] = useState<TabType>('activities');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Activity state
  const [activityForm, setActivityForm] = useState({
    name: '',
    date: '',
    time: '',
    description: '',
    location: '',
  });

  // Accommodation state
  const [accommodationForm, setAccommodationForm] = useState({
    name: '',
    checkIn: '',
    checkOut: '',
    address: '',
    type: 'hotel' as const,
    notes: '',
  });

  // Transportation state
  const [transportationForm, setTransportationForm] = useState({
    type: 'flight' as const,
    from: '',
    to: '',
    departureDate: '',
    departureTime: '',
    arrivalDate: '',
    arrivalTime: '',
    confirmationNumber: '',
    notes: '',
  });

  // Activity handlers
  const handleAddActivity = () => {
    if (!activityForm.name.trim() || !activityForm.date) return;

    const newActivity: Activity = {
      id: generateId(),
      ...activityForm,
    };

    onUpdate({
      ...trip,
      activities: [...trip.activities, newActivity],
      updatedAt: new Date().toISOString(),
    });

    setActivityForm({ name: '', date: '', time: '', description: '', location: '' });
  };

  const handleDeleteActivity = (id: string) => {
    onUpdate({
      ...trip,
      activities: trip.activities.filter((a) => a.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  // Accommodation handlers
  const handleAddAccommodation = () => {
    if (!accommodationForm.name.trim() || !accommodationForm.checkIn || !accommodationForm.checkOut) return;

    const newAccommodation: Accommodation = {
      id: generateId(),
      ...accommodationForm,
    };

    onUpdate({
      ...trip,
      accommodations: [...trip.accommodations, newAccommodation],
      updatedAt: new Date().toISOString(),
    });

    setAccommodationForm({ name: '', checkIn: '', checkOut: '', address: '', type: 'hotel', notes: '' });
  };

  const handleDeleteAccommodation = (id: string) => {
    onUpdate({
      ...trip,
      accommodations: trip.accommodations.filter((a) => a.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  // Transportation handlers
  const handleAddTransportation = () => {
    if (!transportationForm.from.trim() || !transportationForm.to.trim() || !transportationForm.departureDate) return;

    const newTransportation: Transportation = {
      id: generateId(),
      ...transportationForm,
    };

    onUpdate({
      ...trip,
      transportation: [...trip.transportation, newTransportation],
      updatedAt: new Date().toISOString(),
    });

    setTransportationForm({
      type: 'flight',
      from: '',
      to: '',
      departureDate: '',
      departureTime: '',
      arrivalDate: '',
      arrivalTime: '',
      confirmationNumber: '',
      notes: '',
    });
  };

  const handleDeleteTransportation = (id: string) => {
    onUpdate({
      ...trip,
      transportation: trip.transportation.filter((t) => t.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="trip-details">
      <div className="details-header">
        <button className="btn btn-back" onClick={onBack}>
          ← Back to List
        </button>
        <h2 className="details-title">{trip.destination}</h2>
        <button className="btn btn-primary" onClick={onViewItinerary}>
          View Itinerary
        </button>
      </div>

      <div className="trip-meta">
        <p className="meta-item">📅 {formatDate(trip.startDate)} - {formatDate(trip.endDate)}</p>
        {trip.description && <p className="meta-description">{trip.description}</p>}
      </div>

      <div className="details-tabs">
        <button
          className={`tab ${activeTab === 'activities' ? 'active' : ''}`}
          onClick={() => setActiveTab('activities')}
        >
          🎯 Activities ({trip.activities.length})
        </button>
        <button
          className={`tab ${activeTab === 'accommodations' ? 'active' : ''}`}
          onClick={() => setActiveTab('accommodations')}
        >
          🏨 Accommodations ({trip.accommodations.length})
        </button>
        <button
          className={`tab ${activeTab === 'transportation' ? 'active' : ''}`}
          onClick={() => setActiveTab('transportation')}
        >
          ✈️ Transportation ({trip.transportation.length})
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'activities' && (
          <div className="section">
            <h3 className="section-title">Add Activity</h3>
            <div className="add-form">
              <input
                type="text"
                placeholder="Activity name *"
                className="form-input"
                value={activityForm.name}
                onChange={(e) => setActivityForm({ ...activityForm, name: e.target.value })}
              />
              <input
                type="date"
                className="form-input"
                value={activityForm.date}
                onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
              />
              <input
                type="time"
                placeholder="Time (optional)"
                className="form-input"
                value={activityForm.time}
                onChange={(e) => setActivityForm({ ...activityForm, time: e.target.value })}
              />
              <input
                type="text"
                placeholder="Location (optional)"
                className="form-input"
                value={activityForm.location}
                onChange={(e) => setActivityForm({ ...activityForm, location: e.target.value })}
              />
              <button className="btn btn-primary" onClick={handleAddActivity}>
                Add Activity
              </button>
            </div>

            <div className="items-list">
              {trip.activities.length === 0 ? (
                <p className="empty-message">No activities added yet. Start planning your trip!</p>
              ) : (
                trip.activities.map((activity) => (
                  <div key={activity.id} className="list-item">
                    <div className="item-content">
                      <h4 className="item-title">{activity.name}</h4>
                      <p className="item-detail">📅 {formatDate(activity.date)} {activity.time && `at ${activity.time}`}</p>
                      {activity.location && <p className="item-detail">📍 {activity.location}</p>}
                      {activity.description && <p className="item-description">{activity.description}</p>}
                    </div>
                    <button className="btn-icon btn-delete" onClick={() => handleDeleteActivity(activity.id)}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'accommodations' && (
          <div className="section">
            <h3 className="section-title">Add Accommodation</h3>
            <div className="add-form">
              <input
                type="text"
                placeholder="Hotel/Accommodation name *"
                className="form-input"
                value={accommodationForm.name}
                onChange={(e) => setAccommodationForm({ ...accommodationForm, name: e.target.value })}
              />
              <select
                className="form-input"
                value={accommodationForm.type}
                onChange={(e) => setAccommodationForm({ ...accommodationForm, type: e.target.value as any })}
              >
                <option value="hotel">Hotel</option>
                <option value="hostel">Hostel</option>
                <option value="airbnb">Airbnb</option>
                <option value="resort">Resort</option>
                <option value="other">Other</option>
              </select>
              <input
                type="date"
                placeholder="Check-in *"
                className="form-input"
                value={accommodationForm.checkIn}
                onChange={(e) => setAccommodationForm({ ...accommodationForm, checkIn: e.target.value })}
              />
              <input
                type="date"
                placeholder="Check-out *"
                className="form-input"
                value={accommodationForm.checkOut}
                onChange={(e) => setAccommodationForm({ ...accommodationForm, checkOut: e.target.value })}
              />
              <input
                type="text"
                placeholder="Address (optional)"
                className="form-input"
                value={accommodationForm.address}
                onChange={(e) => setAccommodationForm({ ...accommodationForm, address: e.target.value })}
              />
              <button className="btn btn-primary" onClick={handleAddAccommodation}>
                Add Accommodation
              </button>
            </div>

            <div className="items-list">
              {trip.accommodations.length === 0 ? (
                <p className="empty-message">No accommodations added yet.</p>
              ) : (
                trip.accommodations.map((accommodation) => (
                  <div key={accommodation.id} className="list-item">
                    <div className="item-content">
                      <h4 className="item-title">{accommodation.name}</h4>
                      <p className="item-detail">🏷️ {accommodation.type}</p>
                      <p className="item-detail">
                        📅 {formatDate(accommodation.checkIn)} - {formatDate(accommodation.checkOut)}
                      </p>
                      {accommodation.address && <p className="item-detail">📍 {accommodation.address}</p>}
                      {accommodation.notes && <p className="item-description">{accommodation.notes}</p>}
                    </div>
                    <button className="btn-icon btn-delete" onClick={() => handleDeleteAccommodation(accommodation.id)}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'transportation' && (
          <div className="section">
            <h3 className="section-title">Add Transportation</h3>
            <div className="add-form">
              <select
                className="form-input"
                value={transportationForm.type}
                onChange={(e) => setTransportationForm({ ...transportationForm, type: e.target.value as any })}
              >
                <option value="flight">Flight</option>
                <option value="train">Train</option>
                <option value="bus">Bus</option>
                <option value="car">Car</option>
                <option value="boat">Boat</option>
                <option value="other">Other</option>
              </select>
              <input
                type="text"
                placeholder="From *"
                className="form-input"
                value={transportationForm.from}
                onChange={(e) => setTransportationForm({ ...transportationForm, from: e.target.value })}
              />
              <input
                type="text"
                placeholder="To *"
                className="form-input"
                value={transportationForm.to}
                onChange={(e) => setTransportationForm({ ...transportationForm, to: e.target.value })}
              />
              <input
                type="date"
                placeholder="Departure Date *"
                className="form-input"
                value={transportationForm.departureDate}
                onChange={(e) => setTransportationForm({ ...transportationForm, departureDate: e.target.value })}
              />
              <input
                type="time"
                placeholder="Departure Time"
                className="form-input"
                value={transportationForm.departureTime}
                onChange={(e) => setTransportationForm({ ...transportationForm, departureTime: e.target.value })}
              />
              <button className="btn btn-primary" onClick={handleAddTransportation}>
                Add Transportation
              </button>
            </div>

            <div className="items-list">
              {trip.transportation.length === 0 ? (
                <p className="empty-message">No transportation added yet.</p>
              ) : (
                trip.transportation.map((transport) => (
                  <div key={transport.id} className="list-item">
                    <div className="item-content">
                      <h4 className="item-title">
                        {transport.type.charAt(0).toUpperCase() + transport.type.slice(1)}: {transport.from} → {transport.to}
                      </h4>
                      <p className="item-detail">
                        📅 {formatDate(transport.departureDate)} {transport.departureTime && `at ${transport.departureTime}`}
                      </p>
                      {transport.confirmationNumber && (
                        <p className="item-detail">🎫 Confirmation: {transport.confirmationNumber}</p>
                      )}
                      {transport.notes && <p className="item-description">{transport.notes}</p>}
                    </div>
                    <button className="btn-icon btn-delete" onClick={() => handleDeleteTransportation(transport.id)}>
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripDetails;
