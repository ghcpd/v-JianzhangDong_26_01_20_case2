/**
 * =============================================================================
 * TRAVEL PLANNER - TYPE DEFINITIONS
 * =============================================================================
 * 
 * This file contains all TypeScript interfaces and types used throughout the
 * Travel Planner application. These types ensure type safety and provide
 * clear documentation of data structures.
 * 
 * Data Model Overview:
 * - Trip: The main entity representing a travel journey
 * - Accommodation: Lodging details within a trip
 * - Transportation: Travel methods between destinations
 * - Activity: Planned activities/events during the trip
 * - ItineraryDay: Daily breakdown of trip activities
 * 
 * =============================================================================
 */

/**
 * Represents a planned activity during a trip
 * Activities are specific events or places to visit on particular days
 */
export interface Activity {
  /** Unique identifier for the activity */
  id: string;
  /** Name/title of the activity (e.g., "Visit Eiffel Tower") */
  name: string;
  /** Date when the activity is scheduled */
  date: string;
  /** Start time of the activity (HH:MM format) */
  startTime: string;
  /** End time of the activity (HH:MM format) */
  endTime: string;
  /** Location where the activity takes place */
  location: string;
  /** Additional notes or details about the activity */
  notes: string;
  /** Category of activity for visual grouping */
  category: 'sightseeing' | 'dining' | 'adventure' | 'relaxation' | 'culture' | 'shopping' | 'other';
}

/**
 * Represents accommodation/lodging during a trip
 * Tracks where travelers will stay during their journey
 */
export interface Accommodation {
  /** Unique identifier for the accommodation */
  id: string;
  /** Name of the hotel/hostel/rental (e.g., "Grand Plaza Hotel") */
  name: string;
  /** Type of accommodation */
  type: 'hotel' | 'hostel' | 'airbnb' | 'resort' | 'camping' | 'other';
  /** Full address of the accommodation */
  address: string;
  /** Check-in date */
  checkIn: string;
  /** Check-out date */
  checkOut: string;
  /** Confirmation/booking number */
  confirmationNumber: string;
  /** Additional notes (special requests, contact info, etc.) */
  notes: string;
}

/**
 * Represents transportation during a trip
 * Tracks travel methods between destinations
 */
export interface Transportation {
  /** Unique identifier for the transportation */
  id: string;
  /** Type of transportation */
  type: 'flight' | 'train' | 'bus' | 'car' | 'ferry' | 'other';
  /** Starting location/airport/station */
  from: string;
  /** Destination location/airport/station */
  to: string;
  /** Departure date and time */
  departureDate: string;
  /** Departure time (HH:MM format) */
  departureTime: string;
  /** Arrival date and time */
  arrivalDate: string;
  /** Arrival time (HH:MM format) */
  arrivalTime: string;
  /** Booking/confirmation reference */
  bookingReference: string;
  /** Additional notes (seat numbers, terminal info, etc.) */
  notes: string;
}

/**
 * Represents a complete trip with all associated details
 * This is the main entity in the application
 */
export interface Trip {
  /** Unique identifier for the trip */
  id: string;
  /** Trip name/title (e.g., "Summer Europe Adventure") */
  title: string;
  /** Primary destination of the trip */
  destination: string;
  /** Trip start date (ISO format: YYYY-MM-DD) */
  startDate: string;
  /** Trip end date (ISO format: YYYY-MM-DD) */
  endDate: string;
  /** Optional description/notes about the trip */
  description: string;
  /** Cover image URL for visual appeal */
  coverImage: string;
  /** List of accommodations during the trip */
  accommodations: Accommodation[];
  /** List of transportation bookings */
  transportation: Transportation[];
  /** List of planned activities */
  activities: Activity[];
  /** Trip creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/**
 * Represents a single day's itinerary
 * Used for the timeline/daily breakdown view
 */
export interface ItineraryDay {
  /** Date of this itinerary day */
  date: string;
  /** Day number in the trip (1, 2, 3, ...) */
  dayNumber: number;
  /** Activities scheduled for this day */
  activities: Activity[];
  /** Accommodation for this night (if applicable) */
  accommodation: Accommodation | null;
  /** Transportation on this day (if applicable) */
  transportation: Transportation[];
  /** Whether this is a travel day (significant transportation) */
  isTravelDay: boolean;
}

/**
 * Filter options for the trip list
 */
export interface TripFilters {
  /** Search keyword for destination/title */
  searchQuery: string;
  /** Filter by trip status (upcoming, ongoing, past, or all) */
  status: 'all' | 'upcoming' | 'ongoing' | 'past';
  /** Sort order for the trip list */
  sortBy: 'startDate' | 'endDate' | 'title' | 'createdAt';
  /** Sort direction */
  sortOrder: 'asc' | 'desc';
}

/**
 * Form data for creating/editing a trip
 */
export interface TripFormData {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  description: string;
  coverImage: string;
}

/**
 * Activity category colors for visual distinction
 */
export const ACTIVITY_CATEGORY_COLORS: Record<Activity['category'], string> = {
  sightseeing: '#4A90A4',    // Ocean blue
  dining: '#E67E22',         // Warm orange
  adventure: '#27AE60',      // Forest green
  relaxation: '#9B59B6',     // Soft purple
  culture: '#C0392B',        // Deep red
  shopping: '#F39C12',       // Golden yellow
  other: '#7F8C8D',          // Neutral gray
};

/**
 * Transportation type icons (emoji representations)
 */
export const TRANSPORTATION_ICONS: Record<Transportation['type'], string> = {
  flight: '✈️',
  train: '🚂',
  bus: '🚌',
  car: '🚗',
  ferry: '⛴️',
  other: '🚐',
};

/**
 * Accommodation type icons (emoji representations)
 */
export const ACCOMMODATION_ICONS: Record<Accommodation['type'], string> = {
  hotel: '🏨',
  hostel: '🏠',
  airbnb: '🏡',
  resort: '🏖️',
  camping: '⛺',
  other: '🏘️',
};
