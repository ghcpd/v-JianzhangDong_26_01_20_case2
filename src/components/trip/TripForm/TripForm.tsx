/**
 * =============================================================================
 * TRIP FORM COMPONENT
 * =============================================================================
 * 
 * Modal form for creating and editing trips.
 * Handles validation and data submission.
 * 
 * Features:
 * - Create new trip with destination, dates, and description
 * - Edit existing trip details
 * - Form validation with error messages
 * - Responsive layout
 * 
 * =============================================================================
 */

import React, { useState, useEffect } from 'react';
import { Modal, Button, Input } from '../../common';
import { Trip, TripFormData } from '../../../types';
import { generateCoverImage, getCurrentDate, isValidDateRange } from '../../../utils';
import './TripForm.css';

interface TripFormProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Callback when form is submitted */
  onSubmit: (data: TripFormData) => void;
  /** Existing trip data for editing (optional) */
  trip?: Trip;
}

/**
 * Initial empty form state
 */
const initialFormState: TripFormData = {
  title: '',
  destination: '',
  startDate: '',
  endDate: '',
  description: '',
  coverImage: '',
};

/**
 * TripForm component for creating and editing trips
 */
export const TripForm: React.FC<TripFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  trip,
}) => {
  const [formData, setFormData] = useState<TripFormData>(initialFormState);
  const [errors, setErrors] = useState<Partial<TripFormData>>({});

  // Initialize form with trip data when editing
  useEffect(() => {
    if (trip) {
      setFormData({
        title: trip.title,
        destination: trip.destination,
        startDate: trip.startDate,
        endDate: trip.endDate,
        description: trip.description,
        coverImage: trip.coverImage,
      });
    } else {
      setFormData({
        ...initialFormState,
        startDate: getCurrentDate(),
      });
    }
    setErrors({});
  }, [trip, isOpen]);

  /**
   * Handle input field changes
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof TripFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  /**
   * Validate form data
   */
  const validateForm = (): boolean => {
    const newErrors: Partial<TripFormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Trip title is required';
    }

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate && !isValidDateRange(formData.startDate, formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const submitData: TripFormData = {
        ...formData,
        coverImage: formData.coverImage || generateCoverImage(formData.destination),
      };
      onSubmit(submitData);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={trip ? 'Edit Trip' : 'Create New Trip'}
      size="medium"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {trip ? 'Save Changes' : 'Create Trip'}
          </Button>
        </>
      }
    >
      <form className="trip-form" onSubmit={handleSubmit}>
        {/* Trip Title */}
        <Input
          label="Trip Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Summer Europe Adventure"
          error={errors.title}
          required
        />

        {/* Destination */}
        <Input
          label="Destination"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          placeholder="e.g., Paris, France"
          error={errors.destination}
          required
        />

        {/* Date Range */}
        <div className="trip-form__date-row">
          <Input
            label="Start Date"
            name="startDate"
            type="date"
            value={formData.startDate}
            onChange={handleChange}
            error={errors.startDate}
            required
          />
          <Input
            label="End Date"
            name="endDate"
            type="date"
            value={formData.endDate}
            onChange={handleChange}
            min={formData.startDate}
            error={errors.endDate}
            required
          />
        </div>

        {/* Description */}
        <Input
          label="Description (Optional)"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add a brief description of your trip..."
          multiline
          rows={3}
        />

        {/* Cover Image URL (Optional) */}
        <Input
          label="Cover Image URL (Optional)"
          name="coverImage"
          value={formData.coverImage}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          helperText="Leave blank for an automatic travel-themed image"
        />
      </form>
    </Modal>
  );
};
