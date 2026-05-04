'use client';

import { FilterBarProps } from '../types/filterBar';

export default function FilterBar({ search, setSearch, city, setCity, cities }: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Пошук..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border rounded-xl px-4 py-2 w-full"
      />

      <select
        value={city}
        onChange={e => setCity(e.target.value)}
        className="border rounded-xl px-4 py-2 w-full md:w-100"
      >
        <option value="">Всі міста</option>
        {cities.map(c => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
