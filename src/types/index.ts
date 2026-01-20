/**
 * Type Definitions for Travel Planner Application
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * It provides strong typing for trip data, activities, accommodations, and transportation.
 */

/**
 * Represents a single activity within a trip
 */
export interface Activity {
  id: string;
  name: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time?: string; // Optional time (HH:MM)
  description?: string;
  location?: string;
}

/**
 * Represents accommodation details for a trip
 */
export interface Accommodation {
  id: string;
  name: string;
  checkIn: string; // ISO date string
  checkOut: string; // ISO date string
  address?: string;
  type?: 'hotel' | 'hostel' | 'airbnb' | 'resort' | 'other';
  notes?: string;
}

/**
 * Represents transportation details for a trip
 */
export interface Transportation {
  id: string;
  type: 'flight' | 'train' | 'bus' | 'car' | 'boat' | 'other';
  from: string;
  to: string;
  departureDate: string; // ISO date string
  departureTime?: string;
  arrivalDate?: string;
  arrivalTime?: string;
  confirmationNumber?: string;
  notes?: string;
}

/**
 * Main Trip interface representing a complete trip plan
 */
export interface Trip {
  id: string;
  destination: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  description?: string;
  activities: Activity[];
  accommodations: Accommodation[];
  transportation: Transportation[];
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

/**
 * Filter options for trip list
 */
export type TripFilter = 'all' | 'upcoming' | 'past';

/**
 * Sort options for trip list
 */
export type TripSort = 'startDate-asc' | 'startDate-desc' | 'createdAt-desc';

/**
 * View mode for the application
 */
export type ViewMode = 'list' | 'details' | 'itinerary';
