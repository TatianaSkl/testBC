'use client';

import { useState, useMemo } from 'react';
import DecisionCard from './components/DecisionCard';
import FilterBar from './components/FilterBar';
import Sidebar from './components/Sidebar';
import { decisions } from './data/mockData';

export default function Home() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [types, setTypes] = useState<string[]>([]);

  const cities = useMemo(() => {
    return Array.from(new Set(decisions.map(d => d.city)));
  }, []);

  const grouped = useMemo(() => {
    return decisions.reduce(
      (acc, item) => {
        acc[item.title] = (acc[item.title] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
  }, []);

  const toggleType = (title: string) => {
    setTypes(prev => (prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]));
  };

  const resetTypes = () => setTypes([]);

  const filtered = useMemo(() => {
    return decisions.filter(d => {
      const matchesSearch =
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.description.toLowerCase().includes(search.toLowerCase());
      const matchesCity = city ? d.city === city : true;
      const matchesType = types.length === 0 ? true : types.includes(d.title);
      return matchesSearch && matchesCity && matchesType;
    });
  }, [search, city, types]);

  return (
    <main className="min-h-screen p-6 ">
      <div className="mb-6">
        <h1 className="text-5xl font-semibold text-gray-900">Рішення місцевих рад</h1>
      </div>
      <FilterBar
        search={search}
        setSearch={setSearch}
        city={city}
        setCity={setCity}
        cities={cities}
      />
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
        <Sidebar
          grouped={grouped}
          selected={types}
          toggleType={toggleType}
          resetTypes={resetTypes}
          total={decisions.length}
        />
        <div>
          {filtered.map(decision => (
            <DecisionCard key={decision.id} decision={decision} />
          ))}

          {filtered.length === 0 && (
            <div className="p-6 text-sm text-gray-500">Нічого не знайдено.</div>
          )}
        </div>
      </div>
    </main>
  );
}
