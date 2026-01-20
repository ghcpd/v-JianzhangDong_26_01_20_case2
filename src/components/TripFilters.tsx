/**
 * TripFilters Component
 * 
 * Provides filtering, sorting, and search functionality for the trip list.
 * Allows users to quickly find and organize their trips.
 * 
 * Design:
 * - Horizontal layout with clear sections
 * - Filter pills for quick visual feedback
 * - Search input with icon for clarity
 */

import React from 'react';
import { TripFilter, TripSort } from '../types';

interface TripFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: TripFilter;
  onFilterChange: (filter: TripFilter) => void;
  sort: TripSort;
  onSortChange: (sort: TripSort) => void;
}

const TripFilters: React.FC<TripFiltersProps> = ({
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
}) => {
  return (
    <div className="trip-filters">
      <div className="filter-section">
        <label className="filter-label">Filter:</label>
        <div className="filter-pills">
          <button
            className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            All Trips
          </button>
          <button
            className={`filter-pill ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => onFilterChange('upcoming')}
          >
            Upcoming
          </button>
          <button
            className={`filter-pill ${filter === 'past' ? 'active' : ''}`}
            onClick={() => onFilterChange('past')}
          >
            Past
          </button>
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label" htmlFor="sort-select">Sort By:</label>
        <select
          id="sort-select"
          className="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as TripSort)}
        >
          <option value="startDate-asc">Start Date (Earliest First)</option>
          <option value="startDate-desc">Start Date (Latest First)</option>
          <option value="createdAt-desc">Recently Added</option>
        </select>
      </div>

      <div className="filter-section search-section">
        <label className="filter-label" htmlFor="search-input">Search:</label>
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            id="search-input"
            type="text"
            className="search-input"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default TripFilters;
