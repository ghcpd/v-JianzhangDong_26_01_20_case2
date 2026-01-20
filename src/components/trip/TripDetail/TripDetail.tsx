/**
 * =============================================================================
 * TRIP DETAIL COMPONENT
 * =============================================================================
 * 
 * Full trip detail view with all information including accommodations,
 * transportation, activities, and itinerary timeline.
 * 
 * Features:
 * - Trip overview with cover image
 * - Tabs for different sections (overview, stays, transport, activities)
 * - Add/Edit/Delete operations for all sub-entities
 * - Itinerary timeline view
 * 
 * =============================================================================
 */

import React, { useState } from 'react';
import { Trip, Accommodation, Transportation, Activity } from '../../../types';
import { Button, Modal, Input, Select, Card } from '../../common';
import { ItineraryTimeline } from '../ItineraryTimeline/ItineraryTimeline';
import { formatDate, calculateTripDuration, getTripStatus, getTripStatusLabel } from '../../../utils';
import { ACCOMMODATION_ICONS, TRANSPORTATION_ICONS, ACTIVITY_CATEGORY_COLORS } from '../../../types';
import './TripDetail.css';

interface TripDetailProps {
  /** Trip to display */
  trip: Trip;
  /** Callback to go back to trip list */
  onBack: () => void;
  /** Callback to edit the trip */
  onEdit: (trip: Trip) => void;
  /** Callback to add accommodation */
  onAddAccommodation: (tripId: string, accommodation: Omit<Accommodation, 'id'>) => void;
  /** Callback to update accommodation */
  onUpdateAccommodation: (tripId: string, accommodation: Accommodation) => void;
  /** Callback to delete accommodation */
  onDeleteAccommodation: (tripId: string, accommodationId: string) => void;
  /** Callback to add transportation */
  onAddTransportation: (tripId: string, transportation: Omit<Transportation, 'id'>) => void;
  /** Callback to update transportation */
  onUpdateTransportation: (tripId: string, transportation: Transportation) => void;
  /** Callback to delete transportation */
  onDeleteTransportation: (tripId: string, transportationId: string) => void;
  /** Callback to add activity */
  onAddActivity: (tripId: string, activity: Omit<Activity, 'id'>) => void;
  /** Callback to update activity */
  onUpdateActivity: (tripId: string, activity: Activity) => void;
  /** Callback to delete activity */
  onDeleteActivity: (tripId: string, activityId: string) => void;
}

type TabType = 'itinerary' | 'accommodations' | 'transportation' | 'activities';

/**
 * TripDetail component - full trip view with all details
 */
export const TripDetail: React.FC<TripDetailProps> = ({
  trip,
  onBack,
  onEdit,
  onAddAccommodation,
  onUpdateAccommodation,
  onDeleteAccommodation,
  onAddTransportation,
  onUpdateTransportation,
  onDeleteTransportation,
  onAddActivity,
  onUpdateActivity,
  onDeleteActivity,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('itinerary');
  
  // Modal states
  const [showAccommodationModal, setShowAccommodationModal] = useState(false);
  const [showTransportModal, setShowTransportModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Edit states
  const [editingAccommodation, setEditingAccommodation] = useState<Accommodation | null>(null);
  const [editingTransport, setEditingTransport] = useState<Transportation | null>(null);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: string; id: string; name: string } | null>(null);

  // Form states
  const [accommodationForm, setAccommodationForm] = useState<Omit<Accommodation, 'id'>>({
    name: '', type: 'hotel', address: '', checkIn: trip.startDate, checkOut: trip.endDate, confirmationNumber: '', notes: ''
  });
  const [transportForm, setTransportForm] = useState<Omit<Transportation, 'id'>>({
    type: 'flight', from: '', to: '', departureDate: trip.startDate, departureTime: '09:00', arrivalDate: trip.startDate, arrivalTime: '12:00', bookingReference: '', notes: ''
  });
  const [activityForm, setActivityForm] = useState<Omit<Activity, 'id'>>({
    name: '', date: trip.startDate, startTime: '09:00', endTime: '12:00', location: '', notes: '', category: 'sightseeing'
  });

  const status = getTripStatus(trip.startDate, trip.endDate);
  const statusLabel = getTripStatusLabel(trip.startDate, trip.endDate);
  const duration = calculateTripDuration(trip.startDate, trip.endDate);

  const tabs: { key: TabType; label: string; count?: number }[] = [
    { key: 'itinerary', label: 'Itinerary' },
    { key: 'accommodations', label: 'Stays', count: trip.accommodations.length },
    { key: 'transportation', label: 'Transport', count: trip.transportation.length },
    { key: 'activities', label: 'Activities', count: trip.activities.length },
  ];

  // Accommodation handlers
  const openAccommodationModal = (accommodation?: Accommodation) => {
    if (accommodation) {
      setEditingAccommodation(accommodation);
      setAccommodationForm(accommodation);
    } else {
      setEditingAccommodation(null);
      setAccommodationForm({
        name: '', type: 'hotel', address: '', checkIn: trip.startDate, checkOut: trip.endDate, confirmationNumber: '', notes: ''
      });
    }
    setShowAccommodationModal(true);
  };

  const handleAccommodationSubmit = () => {
    if (editingAccommodation) {
      onUpdateAccommodation(trip.id, { ...accommodationForm, id: editingAccommodation.id });
    } else {
      onAddAccommodation(trip.id, accommodationForm);
    }
    setShowAccommodationModal(false);
  };

  // Transport handlers
  const openTransportModal = (transport?: Transportation) => {
    if (transport) {
      setEditingTransport(transport);
      setTransportForm(transport);
    } else {
      setEditingTransport(null);
      setTransportForm({
        type: 'flight', from: '', to: '', departureDate: trip.startDate, departureTime: '09:00', arrivalDate: trip.startDate, arrivalTime: '12:00', bookingReference: '', notes: ''
      });
    }
    setShowTransportModal(true);
  };

  const handleTransportSubmit = () => {
    if (editingTransport) {
      onUpdateTransportation(trip.id, { ...transportForm, id: editingTransport.id });
    } else {
      onAddTransportation(trip.id, transportForm);
    }
    setShowTransportModal(false);
  };

  // Activity handlers
  const openActivityModal = (activity?: Activity) => {
    if (activity) {
      setEditingActivity(activity);
      setActivityForm(activity);
    } else {
      setEditingActivity(null);
      setActivityForm({
        name: '', date: trip.startDate, startTime: '09:00', endTime: '12:00', location: '', notes: '', category: 'sightseeing'
      });
    }
    setShowActivityModal(true);
  };

  const handleActivitySubmit = () => {
    if (editingActivity) {
      onUpdateActivity(trip.id, { ...activityForm, id: editingActivity.id });
    } else {
      onAddActivity(trip.id, activityForm);
    }
    setShowActivityModal(false);
  };

  // Delete handlers
  const confirmDelete = (type: string, id: string, name: string) => {
    setDeleteTarget({ type, id, name });
    setShowDeleteConfirm(true);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      switch (deleteTarget.type) {
        case 'accommodation':
          onDeleteAccommodation(trip.id, deleteTarget.id);
          break;
        case 'transportation':
          onDeleteTransportation(trip.id, deleteTarget.id);
          break;
        case 'activity':
          onDeleteActivity(trip.id, deleteTarget.id);
          break;
      }
    }
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  };

  return (
    <div className="trip-detail">
      {/* Hero Section */}
      <div className="trip-detail__hero" style={{ backgroundImage: `url(${trip.coverImage})` }}>
        <div className="trip-detail__hero-overlay">
          <button className="trip-detail__back" onClick={onBack}>
            ← Back to Trips
          </button>
          <div className="trip-detail__hero-content">
            <span className={`trip-detail__status trip-detail__status--${status}`}>
              {statusLabel}
            </span>
            <h1 className="trip-detail__title">{trip.title}</h1>
            <p className="trip-detail__destination">📍 {trip.destination}</p>
            <div className="trip-detail__dates">
              <span>{formatDate(trip.startDate, 'EEEE, MMMM d, yyyy')}</span>
              <span className="trip-detail__dates-separator">→</span>
              <span>{formatDate(trip.endDate, 'EEEE, MMMM d, yyyy')}</span>
            </div>
            <div className="trip-detail__stats">
              <div className="trip-detail__stat">
                <span className="trip-detail__stat-value">{duration}</span>
                <span className="trip-detail__stat-label">Days</span>
              </div>
              <div className="trip-detail__stat">
                <span className="trip-detail__stat-value">{trip.activities.length}</span>
                <span className="trip-detail__stat-label">Activities</span>
              </div>
              <div className="trip-detail__stat">
                <span className="trip-detail__stat-value">{trip.accommodations.length}</span>
                <span className="trip-detail__stat-label">Stays</span>
              </div>
              <div className="trip-detail__stat">
                <span className="trip-detail__stat-value">{trip.transportation.length}</span>
                <span className="trip-detail__stat-label">Transports</span>
              </div>
            </div>
          </div>
          <Button variant="secondary" onClick={() => onEdit(trip)}>
            Edit Trip
          </Button>
        </div>
      </div>

      {/* Description */}
      {trip.description && (
        <div className="trip-detail__description">
          <p>{trip.description}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="trip-detail__tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`trip-detail__tab ${activeTab === tab.key ? 'trip-detail__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            {tab.count !== undefined && <span className="trip-detail__tab-count">{tab.count}</span>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="trip-detail__content">
        {/* Itinerary Tab */}
        {activeTab === 'itinerary' && (
          <ItineraryTimeline trip={trip} />
        )}

        {/* Accommodations Tab */}
        {activeTab === 'accommodations' && (
          <div className="trip-detail__section">
            <div className="trip-detail__section-header">
              <h2>Accommodations</h2>
              <Button size="small" onClick={() => openAccommodationModal()}>
                + Add Stay
              </Button>
            </div>
            {trip.accommodations.length === 0 ? (
              <div className="trip-detail__empty">
                <span className="trip-detail__empty-icon">🏨</span>
                <p>No accommodations added yet</p>
                <Button size="small" onClick={() => openAccommodationModal()}>
                  Add Your First Stay
                </Button>
              </div>
            ) : (
              <div className="trip-detail__list">
                {trip.accommodations.map(acc => (
                  <Card key={acc.id} className="trip-detail__item">
                    <div className="trip-detail__item-header">
                      <span className="trip-detail__item-icon">{ACCOMMODATION_ICONS[acc.type]}</span>
                      <div className="trip-detail__item-info">
                        <h3>{acc.name}</h3>
                        <p className="trip-detail__item-type">{acc.type.charAt(0).toUpperCase() + acc.type.slice(1)}</p>
                      </div>
                      <div className="trip-detail__item-actions">
                        <button onClick={() => openAccommodationModal(acc)}>✏️</button>
                        <button onClick={() => confirmDelete('accommodation', acc.id, acc.name)}>🗑️</button>
                      </div>
                    </div>
                    <div className="trip-detail__item-details">
                      <p><strong>📍</strong> {acc.address}</p>
                      <p><strong>📅</strong> {formatDate(acc.checkIn)} - {formatDate(acc.checkOut)}</p>
                      {acc.confirmationNumber && <p><strong>🔖</strong> {acc.confirmationNumber}</p>}
                      {acc.notes && <p className="trip-detail__item-notes">{acc.notes}</p>}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Transportation Tab */}
        {activeTab === 'transportation' && (
          <div className="trip-detail__section">
            <div className="trip-detail__section-header">
              <h2>Transportation</h2>
              <Button size="small" onClick={() => openTransportModal()}>
                + Add Transport
              </Button>
            </div>
            {trip.transportation.length === 0 ? (
              <div className="trip-detail__empty">
                <span className="trip-detail__empty-icon">✈️</span>
                <p>No transportation added yet</p>
                <Button size="small" onClick={() => openTransportModal()}>
                  Add Your First Transport
                </Button>
              </div>
            ) : (
              <div className="trip-detail__list">
                {trip.transportation.map(trans => (
                  <Card key={trans.id} className="trip-detail__item trip-detail__item--transport">
                    <div className="trip-detail__item-header">
                      <span className="trip-detail__item-icon">{TRANSPORTATION_ICONS[trans.type]}</span>
                      <div className="trip-detail__item-info">
                        <h3>{trans.from} → {trans.to}</h3>
                        <p className="trip-detail__item-type">{trans.type.charAt(0).toUpperCase() + trans.type.slice(1)}</p>
                      </div>
                      <div className="trip-detail__item-actions">
                        <button onClick={() => openTransportModal(trans)}>✏️</button>
                        <button onClick={() => confirmDelete('transportation', trans.id, `${trans.from} → ${trans.to}`)}>🗑️</button>
                      </div>
                    </div>
                    <div className="trip-detail__item-details trip-detail__transport-times">
                      <div className="trip-detail__transport-point">
                        <span className="trip-detail__transport-time">{trans.departureTime}</span>
                        <span className="trip-detail__transport-date">{formatDate(trans.departureDate, 'MMM d')}</span>
                        <span className="trip-detail__transport-location">{trans.from}</span>
                      </div>
                      <div className="trip-detail__transport-line">
                        <span>→</span>
                      </div>
                      <div className="trip-detail__transport-point">
                        <span className="trip-detail__transport-time">{trans.arrivalTime}</span>
                        <span className="trip-detail__transport-date">{formatDate(trans.arrivalDate, 'MMM d')}</span>
                        <span className="trip-detail__transport-location">{trans.to}</span>
                      </div>
                    </div>
                    {trans.bookingReference && <p><strong>🔖</strong> {trans.bookingReference}</p>}
                    {trans.notes && <p className="trip-detail__item-notes">{trans.notes}</p>}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="trip-detail__section">
            <div className="trip-detail__section-header">
              <h2>Activities</h2>
              <Button size="small" onClick={() => openActivityModal()}>
                + Add Activity
              </Button>
            </div>
            {trip.activities.length === 0 ? (
              <div className="trip-detail__empty">
                <span className="trip-detail__empty-icon">🎯</span>
                <p>No activities planned yet</p>
                <Button size="small" onClick={() => openActivityModal()}>
                  Plan Your First Activity
                </Button>
              </div>
            ) : (
              <div className="trip-detail__list">
                {trip.activities.sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime)).map(activity => (
                  <Card key={activity.id} className="trip-detail__item">
                    <div className="trip-detail__item-header">
                      <span 
                        className="trip-detail__activity-badge" 
                        style={{ backgroundColor: ACTIVITY_CATEGORY_COLORS[activity.category] }}
                      >
                        {activity.category}
                      </span>
                      <div className="trip-detail__item-info">
                        <h3>{activity.name}</h3>
                        <p className="trip-detail__item-type">{formatDate(activity.date, 'EEEE, MMM d')}</p>
                      </div>
                      <div className="trip-detail__item-actions">
                        <button onClick={() => openActivityModal(activity)}>✏️</button>
                        <button onClick={() => confirmDelete('activity', activity.id, activity.name)}>🗑️</button>
                      </div>
                    </div>
                    <div className="trip-detail__item-details">
                      <p><strong>⏰</strong> {activity.startTime} - {activity.endTime}</p>
                      <p><strong>📍</strong> {activity.location}</p>
                      {activity.notes && <p className="trip-detail__item-notes">{activity.notes}</p>}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Accommodation Modal */}
      <Modal
        isOpen={showAccommodationModal}
        onClose={() => setShowAccommodationModal(false)}
        title={editingAccommodation ? 'Edit Accommodation' : 'Add Accommodation'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAccommodationModal(false)}>Cancel</Button>
            <Button onClick={handleAccommodationSubmit}>{editingAccommodation ? 'Save' : 'Add'}</Button>
          </>
        }
      >
        <div className="trip-detail__form">
          <Input
            label="Name"
            value={accommodationForm.name}
            onChange={e => setAccommodationForm(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Hotel name"
            required
          />
          <Select
            label="Type"
            options={[
              { value: 'hotel', label: '🏨 Hotel' },
              { value: 'hostel', label: '🏠 Hostel' },
              { value: 'airbnb', label: '🏡 Airbnb' },
              { value: 'resort', label: '🏖️ Resort' },
              { value: 'camping', label: '⛺ Camping' },
              { value: 'other', label: '🏘️ Other' },
            ]}
            value={accommodationForm.type}
            onChange={e => setAccommodationForm(prev => ({ ...prev, type: e.target.value as Accommodation['type'] }))}
          />
          <Input
            label="Address"
            value={accommodationForm.address}
            onChange={e => setAccommodationForm(prev => ({ ...prev, address: e.target.value }))}
            placeholder="Full address"
          />
          <div className="trip-detail__form-row">
            <Input
              label="Check-in"
              type="date"
              value={accommodationForm.checkIn}
              onChange={e => setAccommodationForm(prev => ({ ...prev, checkIn: e.target.value }))}
              min={trip.startDate}
              max={trip.endDate}
            />
            <Input
              label="Check-out"
              type="date"
              value={accommodationForm.checkOut}
              onChange={e => setAccommodationForm(prev => ({ ...prev, checkOut: e.target.value }))}
              min={accommodationForm.checkIn}
              max={trip.endDate}
            />
          </div>
          <Input
            label="Confirmation Number"
            value={accommodationForm.confirmationNumber}
            onChange={e => setAccommodationForm(prev => ({ ...prev, confirmationNumber: e.target.value }))}
            placeholder="Booking reference"
          />
          <Input
            label="Notes"
            value={accommodationForm.notes}
            onChange={e => setAccommodationForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Additional notes"
            multiline
          />
        </div>
      </Modal>

      {/* Transportation Modal */}
      <Modal
        isOpen={showTransportModal}
        onClose={() => setShowTransportModal(false)}
        title={editingTransport ? 'Edit Transportation' : 'Add Transportation'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowTransportModal(false)}>Cancel</Button>
            <Button onClick={handleTransportSubmit}>{editingTransport ? 'Save' : 'Add'}</Button>
          </>
        }
      >
        <div className="trip-detail__form">
          <Select
            label="Type"
            options={[
              { value: 'flight', label: '✈️ Flight' },
              { value: 'train', label: '🚂 Train' },
              { value: 'bus', label: '🚌 Bus' },
              { value: 'car', label: '🚗 Car' },
              { value: 'ferry', label: '⛴️ Ferry' },
              { value: 'other', label: '🚐 Other' },
            ]}
            value={transportForm.type}
            onChange={e => setTransportForm(prev => ({ ...prev, type: e.target.value as Transportation['type'] }))}
          />
          <div className="trip-detail__form-row">
            <Input
              label="From"
              value={transportForm.from}
              onChange={e => setTransportForm(prev => ({ ...prev, from: e.target.value }))}
              placeholder="Departure location"
              required
            />
            <Input
              label="To"
              value={transportForm.to}
              onChange={e => setTransportForm(prev => ({ ...prev, to: e.target.value }))}
              placeholder="Arrival location"
              required
            />
          </div>
          <div className="trip-detail__form-row">
            <Input
              label="Departure Date"
              type="date"
              value={transportForm.departureDate}
              onChange={e => setTransportForm(prev => ({ ...prev, departureDate: e.target.value }))}
            />
            <Input
              label="Departure Time"
              type="time"
              value={transportForm.departureTime}
              onChange={e => setTransportForm(prev => ({ ...prev, departureTime: e.target.value }))}
            />
          </div>
          <div className="trip-detail__form-row">
            <Input
              label="Arrival Date"
              type="date"
              value={transportForm.arrivalDate}
              onChange={e => setTransportForm(prev => ({ ...prev, arrivalDate: e.target.value }))}
            />
            <Input
              label="Arrival Time"
              type="time"
              value={transportForm.arrivalTime}
              onChange={e => setTransportForm(prev => ({ ...prev, arrivalTime: e.target.value }))}
            />
          </div>
          <Input
            label="Booking Reference"
            value={transportForm.bookingReference}
            onChange={e => setTransportForm(prev => ({ ...prev, bookingReference: e.target.value }))}
            placeholder="Confirmation number"
          />
          <Input
            label="Notes"
            value={transportForm.notes}
            onChange={e => setTransportForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Additional notes"
            multiline
          />
        </div>
      </Modal>

      {/* Activity Modal */}
      <Modal
        isOpen={showActivityModal}
        onClose={() => setShowActivityModal(false)}
        title={editingActivity ? 'Edit Activity' : 'Add Activity'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowActivityModal(false)}>Cancel</Button>
            <Button onClick={handleActivitySubmit}>{editingActivity ? 'Save' : 'Add'}</Button>
          </>
        }
      >
        <div className="trip-detail__form">
          <Input
            label="Activity Name"
            value={activityForm.name}
            onChange={e => setActivityForm(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Visit Eiffel Tower"
            required
          />
          <Select
            label="Category"
            options={[
              { value: 'sightseeing', label: '🏛️ Sightseeing' },
              { value: 'dining', label: '🍽️ Dining' },
              { value: 'adventure', label: '🏔️ Adventure' },
              { value: 'relaxation', label: '🧘 Relaxation' },
              { value: 'culture', label: '🎭 Culture' },
              { value: 'shopping', label: '🛍️ Shopping' },
              { value: 'other', label: '📌 Other' },
            ]}
            value={activityForm.category}
            onChange={e => setActivityForm(prev => ({ ...prev, category: e.target.value as Activity['category'] }))}
          />
          <Input
            label="Date"
            type="date"
            value={activityForm.date}
            onChange={e => setActivityForm(prev => ({ ...prev, date: e.target.value }))}
            min={trip.startDate}
            max={trip.endDate}
          />
          <div className="trip-detail__form-row">
            <Input
              label="Start Time"
              type="time"
              value={activityForm.startTime}
              onChange={e => setActivityForm(prev => ({ ...prev, startTime: e.target.value }))}
            />
            <Input
              label="End Time"
              type="time"
              value={activityForm.endTime}
              onChange={e => setActivityForm(prev => ({ ...prev, endTime: e.target.value }))}
            />
          </div>
          <Input
            label="Location"
            value={activityForm.location}
            onChange={e => setActivityForm(prev => ({ ...prev, location: e.target.value }))}
            placeholder="Address or location name"
          />
          <Input
            label="Notes"
            value={activityForm.notes}
            onChange={e => setActivityForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Additional notes or tips"
            multiline
          />
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Confirm Delete"
        size="small"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p>Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.</p>
      </Modal>
    </div>
  );
};
