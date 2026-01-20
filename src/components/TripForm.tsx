import { FormEvent, useState } from 'react';
import { Trip } from '../types';

interface TripFormProps {
  onCreate: (trip: Trip) => void;
}

// Compact trip creation form with a short helper text block to explain the fields.
export function TripForm({ onCreate }: TripFormProps) {
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const reset = () => {
    setDestination('');
    setStartDate('');
    setEndDate('');
    setDescription('');
    setError('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!destination.trim() || !startDate || !endDate) {
      setError('Destination, start date, and end date are required.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    const newTrip: Trip = {
      id: crypto.randomUUID(),
      destination: destination.trim(),
      startDate,
      endDate,
      description: description.trim(),
      details: []
    };

    onCreate(newTrip);
    reset();
  };

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Create a trip</p>
          <h2>Plan a new journey</h2>
          <p className="muted">Add destination, dates, and an optional note. You can enrich details later.</p>
        </div>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form__row">
          <label>
            Destination
            <input
              type="text"
              placeholder="e.g. Lisbon, Portugal"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </label>
        </div>
        <div className="form__row form__row--grid">
          <label>
            Start date
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>
          <label>
            End date
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </label>
        </div>
        <div className="form__row">
          <label>
            Description (optional)
            <textarea
              placeholder="Purpose, vibe, or constraints"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </label>
        </div>
        {error ? <p className="error">{error}</p> : null}
        <div className="form__actions">
          <button type="submit" className="btn primary">Create trip</button>
          <button type="button" className="btn ghost" onClick={reset}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
