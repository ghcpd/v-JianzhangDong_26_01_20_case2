export type TripDetailKind = 'accommodation' | 'transport' | 'activity';

export interface TripDetail {
  id: string;
  type: TripDetailKind;
  title: string;
  date: string; // ISO date string aligned to the trip day
  time?: string; // Optional time of day
  location?: string;
  notes?: string;
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string; // ISO date string (yyyy-MM-dd)
  endDate: string; // ISO date string (yyyy-MM-dd)
  description?: string;
  details: TripDetail[];
}
