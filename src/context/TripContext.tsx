/**
 * =============================================================================
 * TRAVEL PLANNER - TRIP CONTEXT
 * =============================================================================
 * 
 * This file provides the React Context for managing trip state across the
 * application. It handles all CRUD operations for trips and their sub-entities
 * (accommodations, transportation, activities).
 * 
 * State Management Features:
 * - Add, update, and delete trips
 * - Manage trip details (accommodations, transportation, activities)
 * - Persist data to localStorage for session continuity
 * - Filter and sort trips
 * 
 * Design Pattern:
 * - Context + Reducer pattern for predictable state updates
 * - Actions are clearly defined for all operations
 * - State is immutable with spread operators
 * 
 * =============================================================================
 */

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Trip, Accommodation, Transportation, Activity, TripFilters } from '../types';
import { sampleTrips } from '../data/sampleData';

// =============================================================================
// STATE TYPE DEFINITIONS
// =============================================================================

/**
 * Global state shape for the trip context
 */
interface TripState {
  /** List of all trips */
  trips: Trip[];
  /** Currently selected trip (for detail view) */
  selectedTrip: Trip | null;
  /** Current filter settings */
  filters: TripFilters;
  /** Loading state for async operations */
  isLoading: boolean;
  /** Error message if any operation fails */
  error: string | null;
}

/**
 * Action types for the reducer
 */
type TripAction =
  | { type: 'SET_TRIPS'; payload: Trip[] }
  | { type: 'ADD_TRIP'; payload: Trip }
  | { type: 'UPDATE_TRIP'; payload: Trip }
  | { type: 'DELETE_TRIP'; payload: string }
  | { type: 'SELECT_TRIP'; payload: Trip | null }
  | { type: 'SET_FILTERS'; payload: Partial<TripFilters> }
  | { type: 'ADD_ACCOMMODATION'; payload: { tripId: string; accommodation: Accommodation } }
  | { type: 'UPDATE_ACCOMMODATION'; payload: { tripId: string; accommodation: Accommodation } }
  | { type: 'DELETE_ACCOMMODATION'; payload: { tripId: string; accommodationId: string } }
  | { type: 'ADD_TRANSPORTATION'; payload: { tripId: string; transportation: Transportation } }
  | { type: 'UPDATE_TRANSPORTATION'; payload: { tripId: string; transportation: Transportation } }
  | { type: 'DELETE_TRANSPORTATION'; payload: { tripId: string; transportationId: string } }
  | { type: 'ADD_ACTIVITY'; payload: { tripId: string; activity: Activity } }
  | { type: 'UPDATE_ACTIVITY'; payload: { tripId: string; activity: Activity } }
  | { type: 'DELETE_ACTIVITY'; payload: { tripId: string; activityId: string } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

/**
 * Context value type including state and dispatch functions
 */
interface TripContextValue {
  state: TripState;
  // Trip operations
  addTrip: (trip: Omit<Trip, 'id' | 'createdAt' | 'updatedAt' | 'accommodations' | 'transportation' | 'activities'>) => void;
  updateTrip: (trip: Trip) => void;
  deleteTrip: (tripId: string) => void;
  selectTrip: (trip: Trip | null) => void;
  // Accommodation operations
  addAccommodation: (tripId: string, accommodation: Omit<Accommodation, 'id'>) => void;
  updateAccommodation: (tripId: string, accommodation: Accommodation) => void;
  deleteAccommodation: (tripId: string, accommodationId: string) => void;
  // Transportation operations
  addTransportation: (tripId: string, transportation: Omit<Transportation, 'id'>) => void;
  updateTransportation: (tripId: string, transportation: Transportation) => void;
  deleteTransportation: (tripId: string, transportationId: string) => void;
  // Activity operations
  addActivity: (tripId: string, activity: Omit<Activity, 'id'>) => void;
  updateActivity: (tripId: string, activity: Activity) => void;
  deleteActivity: (tripId: string, activityId: string) => void;
  // Filter operations
  setFilters: (filters: Partial<TripFilters>) => void;
  resetFilters: () => void;
}

// =============================================================================
// INITIAL STATE
// =============================================================================

/**
 * Default filter settings
 */
const defaultFilters: TripFilters = {
  searchQuery: '',
  status: 'all',
  sortBy: 'startDate',
  sortOrder: 'asc',
};

/**
 * Initial state for the trip context
 */
const initialState: TripState = {
  trips: [],
  selectedTrip: null,
  filters: defaultFilters,
  isLoading: false,
  error: null,
};

// =============================================================================
// REDUCER
// =============================================================================

/**
 * Trip reducer handles all state updates
 * Uses immutable patterns to ensure React re-renders properly
 */
const tripReducer = (state: TripState, action: TripAction): TripState => {
  switch (action.type) {
    case 'SET_TRIPS':
      return { ...state, trips: action.payload };

    case 'ADD_TRIP':
      return { ...state, trips: [...state.trips, action.payload] };

    case 'UPDATE_TRIP':
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === action.payload.id ? action.payload : trip
        ),
        selectedTrip: state.selectedTrip?.id === action.payload.id
          ? action.payload
          : state.selectedTrip,
      };

    case 'DELETE_TRIP':
      return {
        ...state,
        trips: state.trips.filter(trip => trip.id !== action.payload),
        selectedTrip: state.selectedTrip?.id === action.payload
          ? null
          : state.selectedTrip,
      };

    case 'SELECT_TRIP':
      return { ...state, selectedTrip: action.payload };

    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'ADD_ACCOMMODATION': {
      const { tripId, accommodation } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                accommodations: [...trip.accommodations, accommodation],
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'UPDATE_ACCOMMODATION': {
      const { tripId, accommodation } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                accommodations: trip.accommodations.map(acc =>
                  acc.id === accommodation.id ? accommodation : acc
                ),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'DELETE_ACCOMMODATION': {
      const { tripId, accommodationId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                accommodations: trip.accommodations.filter(acc => acc.id !== accommodationId),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'ADD_TRANSPORTATION': {
      const { tripId, transportation } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                transportation: [...trip.transportation, transportation],
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'UPDATE_TRANSPORTATION': {
      const { tripId, transportation } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                transportation: trip.transportation.map(trans =>
                  trans.id === transportation.id ? transportation : trans
                ),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'DELETE_TRANSPORTATION': {
      const { tripId, transportationId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                transportation: trip.transportation.filter(trans => trans.id !== transportationId),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'ADD_ACTIVITY': {
      const { tripId, activity } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                activities: [...trip.activities, activity],
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'UPDATE_ACTIVITY': {
      const { tripId, activity } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                activities: trip.activities.map(act =>
                  act.id === activity.id ? activity : act
                ),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'DELETE_ACTIVITY': {
      const { tripId, activityId } = action.payload;
      return {
        ...state,
        trips: state.trips.map(trip =>
          trip.id === tripId
            ? {
                ...trip,
                activities: trip.activities.filter(act => act.id !== activityId),
                updatedAt: new Date().toISOString(),
              }
            : trip
        ),
      };
    }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload };

    default:
      return state;
  }
};

// =============================================================================
// CONTEXT CREATION
// =============================================================================

const TripContext = createContext<TripContextValue | undefined>(undefined);

// =============================================================================
// PROVIDER COMPONENT
// =============================================================================

/**
 * Local storage key for persisting trips
 */
const STORAGE_KEY = 'travel-planner-trips';

/**
 * TripProvider component wraps the app and provides trip state to all children
 */
export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(tripReducer, initialState);

  // Load trips from localStorage on initial mount
  useEffect(() => {
    const savedTrips = localStorage.getItem(STORAGE_KEY);
    if (savedTrips) {
      try {
        const parsed = JSON.parse(savedTrips);
        dispatch({ type: 'SET_TRIPS', payload: parsed });
      } catch (e) {
        console.error('Failed to parse saved trips:', e);
        // Fall back to sample data
        dispatch({ type: 'SET_TRIPS', payload: sampleTrips });
      }
    } else {
      // Initialize with sample data for demo purposes
      dispatch({ type: 'SET_TRIPS', payload: sampleTrips });
    }
  }, []);

  // Save trips to localStorage whenever they change
  useEffect(() => {
    if (state.trips.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trips));
    }
  }, [state.trips]);

  // =============================================================================
  // ACTION CREATORS
  // =============================================================================

  /**
   * Add a new trip
   */
  const addTrip = (tripData: Omit<Trip, 'id' | 'createdAt' | 'updatedAt' | 'accommodations' | 'transportation' | 'activities'>) => {
    const newTrip: Trip = {
      ...tripData,
      id: uuidv4(),
      accommodations: [],
      transportation: [],
      activities: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_TRIP', payload: newTrip });
  };

  /**
   * Update an existing trip
   */
  const updateTrip = (trip: Trip) => {
    dispatch({
      type: 'UPDATE_TRIP',
      payload: { ...trip, updatedAt: new Date().toISOString() },
    });
  };

  /**
   * Delete a trip
   */
  const deleteTrip = (tripId: string) => {
    dispatch({ type: 'DELETE_TRIP', payload: tripId });
  };

  /**
   * Select a trip for detail view
   */
  const selectTrip = (trip: Trip | null) => {
    dispatch({ type: 'SELECT_TRIP', payload: trip });
  };

  /**
   * Add accommodation to a trip
   */
  const addAccommodation = (tripId: string, accommodationData: Omit<Accommodation, 'id'>) => {
    const accommodation: Accommodation = {
      ...accommodationData,
      id: uuidv4(),
    };
    dispatch({ type: 'ADD_ACCOMMODATION', payload: { tripId, accommodation } });
  };

  /**
   * Update accommodation in a trip
   */
  const updateAccommodation = (tripId: string, accommodation: Accommodation) => {
    dispatch({ type: 'UPDATE_ACCOMMODATION', payload: { tripId, accommodation } });
  };

  /**
   * Delete accommodation from a trip
   */
  const deleteAccommodation = (tripId: string, accommodationId: string) => {
    dispatch({ type: 'DELETE_ACCOMMODATION', payload: { tripId, accommodationId } });
  };

  /**
   * Add transportation to a trip
   */
  const addTransportation = (tripId: string, transportationData: Omit<Transportation, 'id'>) => {
    const transportation: Transportation = {
      ...transportationData,
      id: uuidv4(),
    };
    dispatch({ type: 'ADD_TRANSPORTATION', payload: { tripId, transportation } });
  };

  /**
   * Update transportation in a trip
   */
  const updateTransportation = (tripId: string, transportation: Transportation) => {
    dispatch({ type: 'UPDATE_TRANSPORTATION', payload: { tripId, transportation } });
  };

  /**
   * Delete transportation from a trip
   */
  const deleteTransportation = (tripId: string, transportationId: string) => {
    dispatch({ type: 'DELETE_TRANSPORTATION', payload: { tripId, transportationId } });
  };

  /**
   * Add activity to a trip
   */
  const addActivity = (tripId: string, activityData: Omit<Activity, 'id'>) => {
    const activity: Activity = {
      ...activityData,
      id: uuidv4(),
    };
    dispatch({ type: 'ADD_ACTIVITY', payload: { tripId, activity } });
  };

  /**
   * Update activity in a trip
   */
  const updateActivity = (tripId: string, activity: Activity) => {
    dispatch({ type: 'UPDATE_ACTIVITY', payload: { tripId, activity } });
  };

  /**
   * Delete activity from a trip
   */
  const deleteActivity = (tripId: string, activityId: string) => {
    dispatch({ type: 'DELETE_ACTIVITY', payload: { tripId, activityId } });
  };

  /**
   * Update filter settings
   */
  const setFilters = (filters: Partial<TripFilters>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  /**
   * Reset filters to default
   */
  const resetFilters = () => {
    dispatch({ type: 'SET_FILTERS', payload: defaultFilters });
  };

  // Context value
  const value: TripContextValue = {
    state,
    addTrip,
    updateTrip,
    deleteTrip,
    selectTrip,
    addAccommodation,
    updateAccommodation,
    deleteAccommodation,
    addTransportation,
    updateTransportation,
    deleteTransportation,
    addActivity,
    updateActivity,
    deleteActivity,
    setFilters,
    resetFilters,
  };

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
};

// =============================================================================
// CUSTOM HOOK
// =============================================================================

/**
 * Custom hook to use the trip context
 * @returns TripContextValue with state and actions
 * @throws Error if used outside of TripProvider
 */
export const useTrips = (): TripContextValue => {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
};
