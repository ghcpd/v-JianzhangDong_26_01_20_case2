/**
 * =============================================================================
 * TRIP FILTERS COMPONENT
 * =============================================================================
 * 
 * Search, filter, and sort controls for the trip list.
 * Provides intuitive filtering options to find trips quickly.
 * 
 * Features:
 * - Keyword search (title, destination, description)
 * - Status filter (upcoming, ongoing, past)
 * - Sort by date options
 * - Reset filters button
 * 
 * =============================================================================
 */

import React from 'react';
import { TripFilters as TripFiltersType } from '../../../types';
import { Button, Select } from '../../common';
import './TripFilters.css';

interface TripFiltersProps {
  /** Current filter settings */
  filters: TripFiltersType;
  /** Callback when filters change */
  onFiltersChange: (filters: Partial<TripFiltersType>) => void;
  /** Callback to reset all filters */
  onReset: () => void;
}

/**
 * Status filter options
 */
const statusOptions = [
  { value: 'all', label: 'All Trips' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'past', label: 'Past' },
];

/**
 * Sort options
 */
const sortOptions = [
  { value: 'startDate-asc', label: 'Start Date (Earliest)' },
  { value: 'startDate-desc', label: 'Start Date (Latest)' },
  { value: 'endDate-asc', label: 'End Date (Earliest)' },
  { value: 'endDate-desc', label: 'End Date (Latest)' },
  { value: 'title-asc', label: 'Title (A-Z)' },
  { value: 'title-desc', label: 'Title (Z-A)' },
];

/**
 * TripFilters component for search and filter controls
 */
export const TripFilters: React.FC<TripFiltersProps> = ({
  filters,
  onFiltersChange,
  onReset,
}) => {
  /**
   * Handle search input change
   */
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ searchQuery: e.target.value });
  };

  /**
   * Handle status filter change
   */
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ status: e.target.value as TripFiltersType['status'] });
  };

  /**
   * Handle sort change (combined sortBy and sortOrder)
   */
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = e.target.value.split('-') as [TripFiltersType['sortBy'], TripFiltersType['sortOrder']];
    onFiltersChange({ sortBy, sortOrder });
  };

  const currentSortValue = `${filters.sortBy}-${filters.sortOrder}`;
  const hasActiveFilters = filters.searchQuery || filters.status !== 'all';

  return (
    <div className="trip-filters">
      {/* Search Input */}
      <div className="trip-filters__search">
        <span className="trip-filters__search-icon">🔍</span>
        <input
          type="text"
          className="trip-filters__search-input"
          placeholder="Search trips by destination, title..."
          value={filters.searchQuery}
          onChange={handleSearchChange}
          aria-label="Search trips"
        />
        {filters.searchQuery && (
          <button
            className="trip-filters__search-clear"
            onClick={() => onFiltersChange({ searchQuery: '' })}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Filter Controls */}
      <div className="trip-filters__controls">
        {/* Status Filter */}
        <Select
          options={statusOptions}
          value={filters.status}
          onChange={handleStatusChange}
          aria-label="Filter by status"
        />

        {/* Sort Options */}
        <Select
          options={sortOptions}
          value={currentSortValue}
          onChange={handleSortChange}
          aria-label="Sort trips"
        />

        {/* Reset Button */}
        {hasActiveFilters && (
          <Button variant="ghost" size="small" onClick={onReset}>
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};
