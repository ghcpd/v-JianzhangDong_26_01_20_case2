/**
 * TripForm Component
 * 
 * Form for creating and editing trips.
 * Provides input fields for all basic trip information.
 * 
 * Design:
 * - Clean form layout with labeled inputs
 * - Date inputs for easy selection
 * - Validation feedback
 * - Clear action buttons
 */

import React, { useState } from 'react';
import { Trip } from '../types';
import { generateId } from '../utils/storage';

interface TripFormProps {
  trip?: Trip | null;
  onSave: (trip: Trip) => void;
  onCancel: () => void;
}

const TripForm: React.FC<TripFormProps> = ({ trip, onSave, onCancel }) => {
  const [destination, setDestination] = useState(trip?.destination || '');
  const [startDate, setStartDate] = useState(trip?.startDate || '');
  const [endDate, setEndDate] = useState(trip?.endDate || '');
  const [description, setDescription] = useState(trip?.description || '');
  const [errors, setErrors] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    if (!destination.trim()) {
      newErrors.push('Destination is required');
    }
    if (!startDate) {
      newErrors.push('Start date is required');
    }
    if (!endDate) {
      newErrors.push('End date is required');
    }
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      newErrors.push('End date must be after start date');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const now = new Date().toISOString();
    const newTrip: Trip = {
      id: trip?.id || generateId(),
      destination: destination.trim(),
      startDate,
      endDate,
      description: description.trim(),
      activities: trip?.activities || [],
      accommodations: trip?.accommodations || [],
      transportation: trip?.transportation || [],
      createdAt: trip?.createdAt || now,
      updatedAt: now,
    };

    onSave(newTrip);
  };

  return (
    <div className="trip-form-container">
      <h2 className="form-title">{trip ? 'Edit Trip' : 'Create New Trip'}</h2>

      {errors.length > 0 && (
        <div className="form-errors">
          {errors.map((error, index) => (
            <p key={index} className="error-message">⚠️ {error}</p>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="trip-form">
        <div className="form-group">
          <label htmlFor="destination" className="form-label">
            Destination *
          </label>
          <input
            id="destination"
            type="text"
            className="form-input"
            placeholder="e.g., Paris, France"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="start-date" className="form-label">
              Start Date *
            </label>
            <input
              id="start-date"
              type="date"
              className="form-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="end-date" className="form-label">
              End Date *
            </label>
            <input
              id="end-date"
              type="date"
              className="form-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description (Optional)
          </label>
          <textarea
            id="description"
            className="form-textarea"
            placeholder="Add notes about your trip..."
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {trip ? 'Save Changes' : 'Create Trip'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TripForm;
