/**
 * =============================================================================
 * TRAVEL PLANNER - UTILITY FUNCTIONS
 * =============================================================================
 * 
 * This file contains utility functions for date manipulation, formatting,
 * and other helper operations used throughout the application.
 * 
 * Key utilities:
 * - Date formatting and parsing
 * - Trip duration calculations
 * - Status determination (upcoming, ongoing, past)
 * - Itinerary generation from trip data
 * 
 * =============================================================================
 */

import { 
  format, 
  parseISO, 
  differenceInDays, 
  isAfter, 
  isBefore, 
  isWithinInterval,
  addDays,
  isSameDay
} from 'date-fns';
import { Trip, ItineraryDay, Activity, Accommodation, Transportation, TripFilters } from '../types';

/**
 * Format a date string for display
 * @param dateString - ISO date string (YYYY-MM-DD)
 * @param formatPattern - date-fns format pattern
 * @returns Formatted date string
 */
export const formatDate = (dateString: string, formatPattern: string = 'MMM d, yyyy'): string => {
  try {
    return format(parseISO(dateString), formatPattern);
  } catch {
    return dateString;
  }
};

/**
 * Format time for display (12-hour format)
 * @param time - Time in HH:MM format
 * @returns Formatted time string (e.g., "2:30 PM")
 */
export const formatTime = (time: string): string => {
  try {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  } catch {
    return time;
  }
};

/**
 * Calculate the duration of a trip in days
 * @param startDate - Trip start date
 * @param endDate - Trip end date
 * @returns Number of days (inclusive)
 */
export const calculateTripDuration = (startDate: string, endDate: string): number => {
  try {
    return differenceInDays(parseISO(endDate), parseISO(startDate)) + 1;
  } catch {
    return 0;
  }
};

/**
 * Determine the status of a trip based on dates
 * @param startDate - Trip start date
 * @param endDate - Trip end date
 * @returns Trip status ('upcoming' | 'ongoing' | 'past')
 */
export const getTripStatus = (startDate: string, endDate: string): 'upcoming' | 'ongoing' | 'past' => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  
  if (isAfter(start, today)) {
    return 'upcoming';
  } else if (isBefore(end, today)) {
    return 'past';
  } else {
    return 'ongoing';
  }
};

/**
 * Get a human-readable status label with days until/since
 * @param startDate - Trip start date
 * @param endDate - Trip end date
 * @returns Status label (e.g., "In 5 days", "Ongoing", "Ended 3 days ago")
 */
export const getTripStatusLabel = (startDate: string, endDate: string): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const status = getTripStatus(startDate, endDate);
  
  switch (status) {
    case 'upcoming': {
      const daysUntil = differenceInDays(start, today);
      if (daysUntil === 0) return 'Starts today!';
      if (daysUntil === 1) return 'Starts tomorrow';
      return `In ${daysUntil} days`;
    }
    case 'ongoing': {
      const daysRemaining = differenceInDays(end, today);
      if (daysRemaining === 0) return 'Last day!';
      return `${daysRemaining + 1} days left`;
    }
    case 'past': {
      const daysSince = differenceInDays(today, end);
      if (daysSince === 1) return 'Ended yesterday';
      return `Ended ${daysSince} days ago`;
    }
  }
};

/**
 * Generate itinerary days from trip data
 * Creates a day-by-day breakdown with activities, accommodations, and transportation
 * @param trip - The trip to generate itinerary for
 * @returns Array of ItineraryDay objects
 */
export const generateItinerary = (trip: Trip): ItineraryDay[] => {
  const duration = calculateTripDuration(trip.startDate, trip.endDate);
  const itinerary: ItineraryDay[] = [];
  
  for (let i = 0; i < duration; i++) {
    const currentDate = addDays(parseISO(trip.startDate), i);
    const dateString = format(currentDate, 'yyyy-MM-dd');
    
    // Find activities for this day
    const dayActivities = trip.activities
      .filter(activity => activity.date === dateString)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
    
    // Find accommodation for this night (check-in <= date < check-out)
    const accommodation = trip.accommodations.find(acc => {
      const checkIn = parseISO(acc.checkIn);
      const checkOut = parseISO(acc.checkOut);
      return (isSameDay(currentDate, checkIn) || isAfter(currentDate, checkIn)) &&
             isBefore(currentDate, checkOut);
    }) || null;
    
    // Find transportation for this day
    const dayTransportation = trip.transportation.filter(
      trans => trans.departureDate === dateString || trans.arrivalDate === dateString
    );
    
    // Mark as travel day if there's significant transportation
    const isTravelDay = dayTransportation.some(
      trans => trans.type === 'flight' || trans.type === 'train' || trans.type === 'ferry'
    );
    
    itinerary.push({
      date: dateString,
      dayNumber: i + 1,
      activities: dayActivities,
      accommodation,
      transportation: dayTransportation,
      isTravelDay,
    });
  }
  
  return itinerary;
};

/**
 * Filter and sort trips based on filter criteria
 * @param trips - Array of trips to filter
 * @param filters - Filter criteria
 * @returns Filtered and sorted array of trips
 */
export const filterAndSortTrips = (trips: Trip[], filters: TripFilters): Trip[] => {
  let filtered = [...trips];
  
  // Apply search filter
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(trip =>
      trip.title.toLowerCase().includes(query) ||
      trip.destination.toLowerCase().includes(query) ||
      trip.description.toLowerCase().includes(query)
    );
  }
  
  // Apply status filter
  if (filters.status !== 'all') {
    filtered = filtered.filter(trip => {
      const status = getTripStatus(trip.startDate, trip.endDate);
      return status === filters.status;
    });
  }
  
  // Apply sorting
  filtered.sort((a, b) => {
    let comparison = 0;
    
    switch (filters.sortBy) {
      case 'startDate':
        comparison = parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime();
        break;
      case 'endDate':
        comparison = parseISO(a.endDate).getTime() - parseISO(b.endDate).getTime();
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'createdAt':
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
    }
    
    return filters.sortOrder === 'desc' ? -comparison : comparison;
  });
  
  return filtered;
};

/**
 * Generate a random cover image URL for trips
 * Uses Unsplash source for travel-themed images
 * @param destination - Trip destination for relevant images
 * @returns Image URL
 */
export const generateCoverImage = (destination: string): string => {
  // Use a curated list of travel-themed placeholder images
  const travelImages = [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80',
    'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&q=80',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
    'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&q=80',
    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80',
  ];
  
  // Use destination string to pick a consistent image
  const index = destination.length % travelImages.length;
  return travelImages[index];
};

/**
 * Get the current date in ISO format
 * @returns Current date as YYYY-MM-DD
 */
export const getCurrentDate = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};

/**
 * Validate date range
 * @param startDate - Start date
 * @param endDate - End date
 * @returns True if valid (end >= start)
 */
export const isValidDateRange = (startDate: string, endDate: string): boolean => {
  try {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    return !isBefore(end, start);
  } catch {
    return false;
  }
};
