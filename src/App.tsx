import { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Trip } from './types';
import { seedTrips } from './sampleData';
import { TripForm } from './components/TripForm';
import { TripFilters } from './components/TripFilters';
import { TripCard } from './components/TripCard';

export default function App() {
  const [trips, setTrips] = useState<Trip[]>(seedTrips);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [sort, setSort] = useState<'asc' | 'desc'>('asc');

  const isUpcoming = (trip: Trip) => dayjs(trip.endDate).isSame(dayjs(), 'day') || dayjs(trip.endDate).isAfter(dayjs(), 'day');

  const filteredTrips = useMemo(() => {
    let result = [...trips];

    if (search.trim()) {
      const term = search.toLowerCase();
      result = result.filter((trip) => trip.destination.toLowerCase().includes(term));
    }

    if (filter === 'upcoming') {
      result = result.filter(isUpcoming);
    } else if (filter === 'past') {
      result = result.filter((trip) => !isUpcoming(trip));
    }

    result.sort((a, b) => {
      const diff = dayjs(a.startDate).valueOf() - dayjs(b.startDate).valueOf();
      return sort === 'asc' ? diff : -diff;
    });

    return result;
  }, [filter, search, sort, trips]);

  const handleCreate = (trip: Trip) => setTrips((prev) => [...prev, trip]);

  const handleUpdate = (updated: Trip) =>
    setTrips((prev) => prev.map((trip) => (trip.id === updated.id ? updated : trip)));

  const handleDelete = (id: string) => setTrips((prev) => prev.filter((trip) => trip.id !== id));

  const upcomingCount = trips.filter(isUpcoming).length;

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Personal travel planning</p>
          <h1>Trip Organizer</h1>
          <p className="muted">
            Plan destinations, dates, stays, transport, and daily activities in one clean overview.
          </p>
          <div className="badges">
            <span className="stat">Total trips: {trips.length}</span>
            <span className="stat stat--accent">Upcoming: {upcomingCount}</span>
          </div>
        </div>
      </header>

      <main className="grid">
        <div className="stack">
          <TripForm onCreate={handleCreate} />
          <TripFilters
            search={search}
            filter={filter}
            sort={sort}
            onSearch={setSearch}
            onFilter={setFilter}
            onSort={setSort}
          />
        </div>
        <div className="stack">
          {filteredTrips.length === 0 ? (
            <div className="empty">
              <p className="eyebrow">No trips match</p>
              <p className="muted">Adjust filters or create a new trip to see it here.</p>
            </div>
          ) : (
            filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
