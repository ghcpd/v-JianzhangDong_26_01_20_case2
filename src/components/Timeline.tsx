import dayjs from 'dayjs';
import { Trip, TripDetail } from '../types';

interface TimelineProps {
  trip: Trip;
}

function groupDetailsByDay(trip: Trip): { date: string; items: TripDetail[] }[] {
  const start = dayjs(trip.startDate);
  const end = dayjs(trip.endDate);
  const days: { date: string; items: TripDetail[] }[] = [];

  for (let d = start; d.isBefore(end) || d.isSame(end, 'day'); d = d.add(1, 'day')) {
    const dateStr = d.format('YYYY-MM-DD');
    const items = trip.details
      .filter((detail) => detail.date === dateStr)
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    days.push({ date: dateStr, items });
  }

  return days;
}

export function Timeline({ trip }: TimelineProps) {
  const grouped = groupDetailsByDay(trip);

  return (
    <div className="timeline">
      {grouped.map((day) => (
        <div className="timeline__day" key={day.date}>
          <div className="timeline__date">
            <div className="dot" />
            <div>
              <p className="eyebrow">{dayjs(day.date).format('ddd')}</p>
              <p className="timeline__date-text">{dayjs(day.date).format('MMM D, YYYY')}</p>
            </div>
          </div>
          <div className="timeline__items">
            {day.items.length === 0 ? (
              <p className="muted">No plans yet</p>
            ) : (
              day.items.map((item) => (
                <div className="pill" key={item.id}>
                  <span className={`pill__badge pill__badge--${item.type}`}>
                    {item.type === 'activity' ? 'Activity' : item.type === 'transport' ? 'Transport' : 'Stay'}
                  </span>
                  <div className="pill__body">
                    <p className="pill__title">{item.title}</p>
                    <p className="pill__meta">{item.time || 'All day'}{item.location ? ` · ${item.location}` : ''}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
