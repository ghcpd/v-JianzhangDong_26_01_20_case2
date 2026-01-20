import { Trip } from './types';

export const seedTrips: Trip[] = [
  {
    id: 'trip-berlin',
    destination: 'Berlin, Germany',
    startDate: '2026-04-10',
    endDate: '2026-04-15',
    description: 'Spring city break with museums and food tour.',
    details: [
      {
        id: 'd1',
        type: 'transport',
        title: 'Flight to Berlin (TXL)',
        date: '2026-04-10',
        time: '09:30',
        location: 'JFK → TXL',
        notes: 'Carry-on only; online check-in.'
      },
      {
        id: 'd2',
        type: 'accommodation',
        title: 'Hotel Mitte',
        date: '2026-04-10',
        location: 'Mitte district',
        notes: 'Early check-in requested.'
      },
      {
        id: 'd3',
        type: 'activity',
        title: 'Pergamon Museum',
        date: '2026-04-11',
        time: '11:00',
        location: 'Museum Island'
      },
      {
        id: 'd4',
        type: 'activity',
        title: 'Food tour in Kreuzberg',
        date: '2026-04-12',
        time: '18:00'
      }
    ]
  },
  {
    id: 'trip-kyoto',
    destination: 'Kyoto, Japan',
    startDate: '2025-11-02',
    endDate: '2025-11-09',
    description: 'Autumn leaves, temples, and rail day trips.',
    details: [
      {
        id: 'k1',
        type: 'transport',
        title: 'Shinkansen from Tokyo',
        date: '2025-11-02',
        time: '08:00',
        location: 'Tokyo Station → Kyoto'
      },
      {
        id: 'k2',
        type: 'accommodation',
        title: 'Machiya stay',
        date: '2025-11-02',
        location: 'Gion'
      },
      {
        id: 'k3',
        type: 'activity',
        title: 'Fushimi Inari sunrise hike',
        date: '2025-11-03',
        time: '06:30'
      },
      {
        id: 'k4',
        type: 'activity',
        title: 'Arashiyama bamboo grove',
        date: '2025-11-04',
        time: '09:00'
      }
    ]
  }
];
