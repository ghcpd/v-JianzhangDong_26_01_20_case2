interface TripFiltersProps {
  search: string;
  filter: 'all' | 'upcoming' | 'past';
  sort: 'asc' | 'desc';
  onSearch: (value: string) => void;
  onFilter: (value: 'all' | 'upcoming' | 'past') => void;
  onSort: (value: 'asc' | 'desc') => void;
}

export function TripFilters({ search, filter, sort, onSearch, onFilter, onSort }: TripFiltersProps) {
  return (
    <div className="panel compact">
      <div className="panel__header">
        <p className="eyebrow">Browse trips</p>
        <h3>Filters & sorting</h3>
      </div>
      <div className="filters">
        <label className="filters__search">
          <span>Search by destination</span>
          <input
            type="search"
            placeholder="Try Berlin, Kyoto, ..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>
        <div className="filters__row">
          <label>
            Status
            <select value={filter} onChange={(e) => onFilter(e.target.value as TripFiltersProps['filter'])}>
              <option value="all">All trips</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past</option>
            </select>
          </label>
          <label>
            Sort by start date
            <select value={sort} onChange={(e) => onSort(e.target.value as TripFiltersProps['sort'])}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
