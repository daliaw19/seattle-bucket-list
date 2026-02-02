'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

interface SearchFiltersProps {
  initialStatus?: string;
  initialSeason?: string;
  initialSearch?: string;
}

export default function SearchFilters({
  initialStatus,
  initialSeason,
  initialSearch,
}: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(initialSearch || '');

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    router.push(`/?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters('search', search);
  };

  const clearFilters = () => {
    setSearch('');
    router.push('/');
  };

  const hasFilters = initialStatus || initialSeason || initialSearch;

  return (
    <div className="card mb-8 animate-slide-up">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search adventures..."
              className="input pr-10"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-mountain-400 hover:text-mountain-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </form>

        {/* Status Filter */}
        <select
          value={initialStatus || 'all'}
          onChange={(e) => updateFilters('status', e.target.value)}
          className="input md:w-48"
        >
          <option value="all">All Status</option>
          <option value="planned">📋 Planned</option>
          <option value="in-progress">🎯 In Progress</option>
          <option value="completed">✅ Completed</option>
        </select>

        {/* Season Filter */}
        <select
          value={initialSeason || 'all'}
          onChange={(e) => updateFilters('season', e.target.value)}
          className="input md:w-48"
        >
          <option value="all">All Seasons</option>
          <option value="spring">🌸 Spring</option>
          <option value="summer">☀️ Summer</option>
          <option value="fall">🍂 Fall</option>
          <option value="winter">❄️ Winter</option>
          <option value="year-round">🌍 Year-Round</option>
        </select>

        {/* Clear Filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="btn btn-secondary md:w-auto whitespace-nowrap"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
