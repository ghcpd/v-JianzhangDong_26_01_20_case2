import { FormEvent, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Timeline } from './Timeline';
import { Trip, TripDetail, TripDetailKind } from '../types';

interface TripCardProps {
  trip: Trip;
  onUpdate: (trip: Trip) => void;
  onDelete: (id: string) => void;
}

const defaultDetail = (trip: Trip): TripDetail => ({
  id: '',
  type: 'activity',
  title: '',
  date: trip.startDate,
  time: '',
  location: '',
  notes: ''
});

export function TripCard({ trip, onUpdate, onDelete }: TripCardProps) {
  const [draft, setDraft] = useState<TripDetail>(defaultDetail(trip));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const durationDays = useMemo(() => {
    const start = dayjs(trip.startDate);
    const end = dayjs(trip.endDate);
    return end.diff(start, 'day') + 1;
  }, [trip.startDate, trip.endDate]);

  const withinRange = (date: string) => {
    const value = dayjs(date);
    return value.isAfter(dayjs(trip.endDate)) || value.isBefore(dayjs(trip.startDate))
      ? false
      : true;
  };

  const handleDetailSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!draft.title.trim()) {
      setError('Title is required for any item.');
      return;
    }
    if (!withinRange(draft.date)) {
      setError('Choose a date within the trip window.');
      return;
    }

    if (editingId) {
      const updated = trip.details.map((d) => (d.id === editingId ? { ...draft, id: editingId } : d));
      onUpdate({ ...trip, details: updated });
      setEditingId(null);
    } else {
      const newDetail: TripDetail = { ...draft, id: crypto.randomUUID() };
      onUpdate({ ...trip, details: [...trip.details, newDetail] });
    }

    setDraft(defaultDetail(trip));
  };

  const handleDeleteDetail = (id: string) => {
    const filtered = trip.details.filter((d) => d.id !== id);
    onUpdate({ ...trip, details: filtered });
  };

  const handleEditDetail = (detail: TripDetail) => {
    setEditingId(detail.id);
    setDraft(detail);
  };

  const sortedDetails = useMemo(
    () =>
      [...trip.details].sort((a, b) => {
        const dateDiff = a.date.localeCompare(b.date);
        if (dateDiff !== 0) return dateDiff;
        return (a.time || '').localeCompare(b.time || '');
      }),
    [trip.details]
  );

  const statusLabel = dayjs(trip.endDate).isBefore(dayjs(), 'day') ? 'Past trip' : 'Upcoming trip';

  return (
    <div className="card">
      <div className="card__header">
        <div>
          <p className="eyebrow">{statusLabel}</p>
          <h3>{trip.destination}</h3>
          <p className="muted">
            {dayjs(trip.startDate).format('MMM D, YYYY')} — {dayjs(trip.endDate).format('MMM D, YYYY')} ({durationDays} days)
          </p>
          {trip.description ? <p className="body">{trip.description}</p> : null}
        </div>
        <div className="card__actions">
          <button
            className="btn danger ghost"
            onClick={() => {
              const confirmed = window.confirm('Delete this trip and all its details?');
              if (confirmed) onDelete(trip.id);
            }}
          >
            Delete trip
          </button>
        </div>
      </div>

      <div className="layout layout--split">
        <div>
          <div className="card__section">
            <div className="section__header">
              <h4>Itinerary overview</h4>
              <p className="muted">Timeline highlights daily plans and travel days.</p>
            </div>
            <Timeline trip={trip} />
          </div>
        </div>
        <div>
          <div className="card__section">
            <div className="section__header">
              <h4>{editingId ? 'Edit detail' : 'Add detail'}</h4>
              <p className="muted">Accommodations, transport, or activities.</p>
            </div>
            <form className="form" onSubmit={handleDetailSubmit}>
              <div className="form__row form__row--grid">
                <label>
                  Type
                  <select
                    value={draft.type}
                    onChange={(e) => setDraft({ ...draft, type: e.target.value as TripDetailKind })}
                  >
                    <option value="activity">Activity</option>
                    <option value="transport">Transport</option>
                    <option value="accommodation">Accommodation</option>
                  </select>
                </label>
                <label>
                  Date
                  <input
                    type="date"
                    value={draft.date}
                    onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                  />
                </label>
                <label>
                  Time (optional)
                  <input
                    type="time"
                    value={draft.time || ''}
                    onChange={(e) => setDraft({ ...draft, time: e.target.value })}
                  />
                </label>
              </div>
              <div className="form__row">
                <label>
                  Title
                  <input
                    type="text"
                    placeholder="Name of place or activity"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  />
                </label>
              </div>
              <div className="form__row form__row--grid">
                <label>
                  Location (optional)
                  <input
                    type="text"
                    placeholder="Neighborhood, venue, or station"
                    value={draft.location || ''}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  />
                </label>
                <label>
                  Notes (optional)
                  <input
                    type="text"
                    placeholder="Check-in time, tickets, etc."
                    value={draft.notes || ''}
                    onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  />
                </label>
              </div>
              {error ? <p className="error">{error}</p> : null}
              <div className="form__actions">
                <button type="submit" className="btn primary">
                  {editingId ? 'Save changes' : 'Add to trip'}
                </button>
                {editingId ? (
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => {
                      setEditingId(null);
                      setDraft(defaultDetail(trip));
                      setError('');
                    }}
                  >
                    Cancel edit
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => setDraft(defaultDetail(trip))}
                  >
                    Reset
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card__section">
            <div className="section__header">
              <h4>Planned items</h4>
              <p className="muted">Click any row to edit; remove if plans change.</p>
            </div>
            {sortedDetails.length === 0 ? (
              <p className="muted">No items yet. Add the first one above.</p>
            ) : (
              <div className="list">
                {sortedDetails.map((detail) => (
                  <div className="list__row" key={detail.id}>
                    <div className="list__meta">
                      <span className={`pill__badge pill__badge--${detail.type}`}>{detail.type}</span>
                      <div>
                        <p className="list__title">{detail.title}</p>
                        <p className="list__subtitle">
                          {dayjs(detail.date).format('MMM D')} {detail.time ? `· ${detail.time}` : ''} {detail.location ? `· ${detail.location}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="list__actions">
                      <button className="btn ghost" onClick={() => handleEditDetail(detail)}>Edit</button>
                      <button className="btn danger ghost" onClick={() => handleDeleteDetail(detail.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
