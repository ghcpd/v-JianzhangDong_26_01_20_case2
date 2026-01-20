/**
 * Local Storage Utility Functions
 * 
 * This module provides functions to interact with browser's localStorage
 * for persisting trip data. All data is stored as JSON strings.
 */

import { Trip } from '../types';

const STORAGE_KEY = 'travel_planner_trips';

/**
 * Load all trips from localStorage
 * @returns Array of Trip objects
 */
export const loadTrips = (): Trip[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as Trip[];
  } catch (error) {
    console.error('Error loading trips from localStorage:', error);
    return [];
  }
};

/**
 * Save all trips to localStorage
 * @param trips - Array of Trip objects to save
 */
export const saveTrips = (trips: Trip[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  } catch (error) {
    console.error('Error saving trips to localStorage:', error);
  }
};

/**
 * Generate a unique ID for new entities
 * @returns A unique ID string based on timestamp and random number
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format date for display (e.g., "Jan 15, 2026")
 * @param dateString - ISO date string
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

/**
 * Format date range for display (e.g., "Jan 15 - Jan 20, 2026")
 * @param startDate - ISO start date string
 * @param endDate - ISO end date string
 * @returns Formatted date range string
 */
export const formatDateRange = (startDate: string, endDate: string): string => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  const startMonth = start.toLocaleDateString('en-US', { month: 'short' });
  const endMonth = end.toLocaleDateString('en-US', { month: 'short' });
  const startDay = start.getDate();
  const endDay = end.getDate();
  const year = start.getFullYear();
  
  if (startMonth === endMonth) {
    return `${startMonth} ${startDay} - ${endDay}, ${year}`;
  } else {
    return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
  }
};

/**
 * Calculate the number of days in a trip
 * @param startDate - ISO start date string
 * @param endDate - ISO end date string
 * @returns Number of days
 */
export const calculateDays = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays + 1; // Include both start and end days
};

/**
 * Check if a date is in the past
 * @param dateString - ISO date string
 * @returns true if date is in the past
 */
export const isPastDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Check if a date is upcoming (today or in the future)
 * @param dateString - ISO date string
 * @returns true if date is upcoming
 */
export const isUpcomingDate = (dateString: string): boolean => {
  return !isPastDate(dateString);
};
